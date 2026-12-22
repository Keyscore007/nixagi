const test=require('node:test'),assert=require('node:assert'),fs=require('fs'),os=require('os'),path=require('path');
const {Router}=require('../src/router'),tools=require('../src/tools'),{runTask}=require('../src/loop');
test('router queues instead of downgrading',async()=>{
  delete process.env.OPENROUTER_API_KEY;delete process.env.GEMINI_API_KEY;delete process.env.GROQ_API_KEY;
  const r=await new Router({callModel:async()=>'x'}).run({});assert.equal(r.status,'queued');});
test('router switches on 429',async()=>{process.env.OPENROUTER_API_KEY='x';process.env.GEMINI_API_KEY='y';
  let n=0;const r=await new Router({callModel:async()=>{if(++n===1)throw new Error('429 rate');return 'ok';}}).run({});
  assert.equal(r.out,'ok');});
test('tools block protected paths',()=>{const d=fs.mkdtempSync(path.join(os.tmpdir(),'nix-'));
  assert.throws(()=>tools.write(d,'docs/SAFETY_LOCKS.md','x'),/safety lock/);
  tools.write(d,'src/a.js','hello');assert.equal(tools.read(d,'src/a.js'),'hello');});
test('loop fixes then reviews',async()=>{let tries=0;
  const r=await runTask({task:'t',plan:async()=>'p',edit:async()=>'e',
   test:async()=>({pass:++tries>1}),review:async()=>({approved:true})});
  assert.equal(r.status,'done');assert.equal(r.state.attempts,1);});
