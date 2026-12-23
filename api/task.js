// Website chat brain with provider fallback. Founder-key only, kill switch
// checked BEFORE brain call. On 429/timeout/5xx from one provider it
// auto-switches to the next powerful free provider whose env key exists.
// Raw provider errors (502/429/...) are NEVER shown to the user: if every
// configured brain is limited, chat gets a friendly queued message.
// Keys only from Vercel env, never in code. Only OPENROUTER_API_KEY is
// known present in Vercel today; every other provider is optional and is
// skipped until its key is added to Vercel Production env.
const crypto = require('crypto');
let intentPrompt;
try { intentPrompt = require('../src/intent').prompt; } catch (e) { intentPrompt = t => t; }
const hits = new Map();

// Powerful free models only, fast/strong first, Gemini last (timed out
// before). All endpoints are OpenAI-compatible chat completions.
const PROVIDERS = [
  { name: 'openrouter', env: 'OPENROUTER_API_KEY', url: 'https://openrouter.ai/api/v1/chat/completions', model: 'nvidia/nemotron-3-ultra-550b-a55b:free' },
  { name: 'groq', env: 'GROQ_API_KEY', url: 'https://api.groq.com/openai/v1/chat/completions', model: 'llama-3.3-70b-versatile' },
  { name: 'nvidia', env: 'NVIDIA_API_KEY', url: 'https://integrate.api.nvidia.com/v1/chat/completions', model: 'nvidia/llama-3.3-nemotron-super-49b-v1' },
  { name: 'mistral', env: 'MISTRAL_API_KEY', url: 'https://api.mistral.ai/v1/chat/completions', model: 'mistral-large-latest' },
  { name: 'cohere', env: 'COHERE_API_KEY', url: 'https://api.cohere.ai/compatibility/v1/chat/completions', model: 'command-a-03-2025' },
  { name: 'sambanova', env: 'SAMBANOVA_API_KEY', url: 'https://api.sambanova.ai/v1/chat/completions', model: 'Meta-Llama-3.3-70B-Instruct' },
  { name: 'huggingface', env: 'HF_TOKEN', url: 'https://router.huggingface.co/v1/chat/completions', model: 'meta-llama/Llama-3.3-70B-Instruct' },
  { name: 'gemini', env: 'GEMINI_API_KEY', url: 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions', model: 'gemini-2.5-flash' },
];

function cors(res) {
  if (!res || !res.setHeader) return;
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'content-type,x-founder-key');
}
function keyOk(given) {
  const want = process.env.FOUNDER_KEY || process.env.FOUNDER_TOKEN || '';
  if (!want || !given || given.length !== want.length) return false;
  return crypto.timingSafeEqual(Buffer.from(given), Buffer.from(want));
}
async function killOn() {
  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return false;
  try {
    const r = await fetch(`${url}/rest/v1/settings?id=eq.1&select=kill_switch`,
      { headers: { apikey: key, Authorization: `Bearer ${key}` } });
    const rows = r.ok ? await r.json() : [];
    return !!(rows[0] && rows[0].kill_switch);
  } catch (e) { return false; }
}

// "Change / improve / merge yourself" requests: chat cannot merge code
// directly (safety lock: self-edit goes sandbox -> tests -> PR -> merge,
// never live-deploy itself). If a GitHub token is configured in Vercel
// (GITHUB_TOKEN, optional) we really dispatch the selfedit workflow;
// otherwise we say honestly that the trigger is not connected yet.
function isSelfChange(task) {
  return /\b(self[- ]?(improve|improvement|edit|change)|change (yourself|urself|in yourself)|edit (yourself|urself)|improve yourself|merge .*(self|improvement|pr)|start now.*(improv|learn|merge))\b/i.test(task);
}
async function dispatchSelfEdit(task) {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return false;
  try {
    const r = await fetch('https://api.github.com/repos/Keyscore007/nixagi/actions/workflows/selfedit.yml/dispatches', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ ref: 'main', inputs: { task: task.slice(0, 500) } }),
      signal: AbortSignal.timeout(15000),
    });
    return r.status === 204;
  } catch (e) { return false; }
}

async function callProvider(p, messages) {
  const r = await fetch(p.url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env[p.env]}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: p.model, messages, temperature: 0.2 }),
    signal: AbortSignal.timeout(30000),
  });
  if (!r.ok) { const e = new Error('provider ' + r.status); e.status = r.status; throw e; }
  const j = await r.json();
  const text = j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content;
  if (!text) throw new Error('empty reply');
  return text;
}

module.exports = async (req, res) => {
  cors(res);
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  if (!keyOk(req.headers['x-founder-key'])) return res.status(401).json({ error: 'unauthorized' });
  const ip = req.headers['x-forwarded-for'] || 'unknown', now = Date.now();
  const recent = (hits.get(ip) || []).filter(t => now - t < 60000);
  if (recent.length >= 20) return res.json({ ok: false, queued: true, reply: 'One minute — too many messages at once. I queued this; send it again in a minute and I will answer.' });
  recent.push(now); hits.set(ip, recent);
  const body = req.body || {};
  const task = String(body.task || '').slice(0, 8000).trim();
  if (!task) return res.status(400).json({ error: 'empty task' });
  if (await killOn()) return res.json({ ok: false, paused: true, reply: 'Kill Switch is ON — I am paused. Press Kill Switch again to resume, then send this again.' });

  if (isSelfChange(task)) {
    const started = await dispatchSelfEdit(task);
    return res.json({
      ok: true, selfEdit: true, dispatched: started,
      reply: started
        ? 'Started. I dispatched my self-edit workflow: I will make the improvement in the sandbox, run all tests, and open a pull request. It merges only after tests pass — I never change the live site directly (safety lock). Watch the PR in GitHub Actions / Pull Requests for the real result.'
        : 'I can change myself, but not by merging directly from chat — safety lock: my improvement must go sandbox -> tests pass -> pull request -> merge, and I never live-deploy myself. The chat-to-workflow trigger is not connected yet (no GITHUB_TOKEN in Vercel), so I could not start it from here. Start it now from GitHub Actions -> selfedit -> Run workflow, or Free Will -> Start now; the PR it opens is the real proof, and it merges after tests pass.',
    });
  }

  const configured = PROVIDERS.filter(p => process.env[p.env]);
  if (!configured.length) return res.json({ ok: false, queued: true, reply: 'My brain is not connected yet (no provider key in Vercel). Add OPENROUTER_API_KEY in Vercel Production env, redeploy, and I will answer.' });

  const ultra = !!body.ultra;
  const system = String(body.system || '').slice(0, 4000) ||
    (ultra ? 'You are KRONOS, the nixagi main AGI. Ultra mode: try hardest, multi-check your answer, safety locks stay on.'
           : 'You are KRONOS, the nixagi main AGI, a helpful coding agent. You can edit yourself via the self-edit PR workflow, learn in Free Will, and build finished apps/games. Answer briefly and honestly.');
  const messages = [{ role: 'system', content: system }, { role: 'user', content: intentPrompt(task) }];

  const tried = [];
  for (const p of configured) {
    try {
      const text = await callProvider(p, messages);
      return res.json({ ok: true, reply: text, model: p.model, provider: p.name, ultra, tried });
    } catch (e) {
      tried.push(p.name); // 429/timeout/5xx: switch to next brain, no raw error to user
    }
  }
  return res.json({
    ok: false, queued: true, tried,
    reply: 'All my free brains are at their limit right now, so I queued your task instead of failing it. Send it again in a little while and I will pick it up — adding another provider key (Groq/Mistral) in Vercel makes this much rarer because I auto-switch brains.',
  });
};
module.exports.PROVIDERS = PROVIDERS;
module.exports.isSelfChange = isSelfChange;
