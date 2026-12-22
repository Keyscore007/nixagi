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
test('all agents registered',async()=>{const {AGENTS}=await import('../src/agents.js');assert.ok(AGENTS.length>=18);assert.ok(AGENTS.find(a=>a.id==='freewill'));});
const {TASKS,score,levelPct}=require('../src/evals');
test('evals 20 + level',()=>{assert.equal(TASKS.length,20);assert.equal(score([{pass:1},{pass:0}]).pct,50);assert.ok(levelPct(45)===50);});
const {Lessons}=require('../src/memory');const sf=require('../src/skillfinder');
test('lessons+skillfinder',()=>{const l=new Lessons();l.add('rust','use cargo test');assert.equal(l.find('rust').length,1);
assert.equal(sf.top([{job:'code',score:90,cost:1},{job:'code',score:50,cost:1}],'code').score,90);
assert.equal(sf.safe({licenseOk:1,sandboxPass:1,free:1}),true);});
const si=require('../src/selfimprove');const {FreeWill}=require('../src/freewill');
test('selfimprove+freewill',()=>{assert.equal(si.decide(50,60,true).action,'merge');assert.equal(si.decide(50,60,false).action,'rollback');
assert.equal(si.canEdit('docs/SAFETY_LOCKS.md'),false);const f=new FreeWill(1);assert.equal(f.log('game').ok,true);assert.equal(f.log('more').ok,false);});
const {Quota}=require('../src/quota');
test('quota',()=>{const q=new Quota({groq:1});assert.equal(q.use('groq'),true);assert.equal(q.use('groq'),false);});
const {runEvals}=require('../src/evalrunner');
test('evalrunner real',async()=>{const r=await runEvals(async()=>'long enough output');assert.equal(r.total,20);assert.equal(r.pass,20);});
