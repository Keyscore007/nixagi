const test = require('node:test'); const assert = require('node:assert');
process.env.FOUNDER_KEY = 'testkey';
process.env.OPENROUTER_API_KEY = 'or'; process.env.GROQ_API_KEY = 'gq';
delete process.env.SUPABASE_URL; delete process.env.GITHUB_TOKEN;
const handler = require('../api/task');
function mockRes() { return { headers: {}, setHeader(k, v) { this.headers[k] = v; }, status(c) { this.code = c; return this; }, json(o) { this.body = o; return this; }, end() { return this; } }; }
function req(task) { return { method: 'POST', headers: { 'x-founder-key': 'testkey', 'x-forwarded-for': Math.random() + '' }, body: { task } }; }
const okJson = text => ({ ok: true, status: 200, json: async () => ({ choices: [{ message: { content: text } }] }) });

test('429 on OpenRouter -> falls back to Groq success', async () => {
  const urls = [];
  global.fetch = async url => { urls.push(url); return url.includes('openrouter') ? { ok: false, status: 429, json: async () => ({}) } : okJson('hello from groq'); };
  const res = mockRes(); await handler(req('hi'), res);
  assert.equal(res.body.ok, true); assert.equal(res.body.reply, 'hello from groq');
  assert.equal(res.body.provider, 'groq'); assert.deepEqual(res.body.tried, ['openrouter']);
  assert.equal(urls.length, 2);
});
test('all providers 429 -> friendly queued, no raw 502/429', async () => {
  global.fetch = async () => ({ ok: false, status: 429, json: async () => ({}) });
  const res = mockRes(); await handler(req('hi'), res);
  assert.equal(res.body.ok, false); assert.equal(res.body.queued, true);
  assert.ok(!/502|429|brain error/.test(res.body.reply));
});
test('timeout on first -> fallback success', async () => {
  global.fetch = async url => { if (url.includes('openrouter')) throw new Error('timeout'); return okJson('ok2'); };
  const res = mockRes(); await handler(req('hi'), res);
  assert.equal(res.body.reply, 'ok2');
});
test('self-change request -> honest PR workflow, no fake merge', async () => {
  global.fetch = async () => { throw new Error('should not call brain'); };
  const res = mockRes(); await handler(req('Start now, do not wait for my approval: Merge a real self improvement'), res);
  assert.equal(res.body.selfEdit, true); assert.equal(res.body.dispatched, false);
  assert.ok(/pull request/i.test(res.body.reply) && /not connected/i.test(res.body.reply));
});
test('unauthorized still 401', async () => {
  const res = mockRes(); await handler({ method: 'POST', headers: {}, body: { task: 'hi' } }, res);
  assert.equal(res.code, 401);
});
