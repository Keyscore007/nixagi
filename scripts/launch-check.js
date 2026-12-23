// Launch check (local/CI): required files present, no secret-looking strings
// in code, safety guards intact. Prints PASS/FAIL per item, exit 1 on fail.
const fs=require('fs'),path=require('path');
const root=process.cwd();
const required=['src/evalrecord.js','src/selfeditapply.js','src/freewillcheck.js',
  'src/quota.js','src/brains.js','src/lessons.js','src/loop.js','src/intent.js',
  'api/status.js','api/task.js','api/killswitch.js','api/health.js',
  'scripts/eval-record-run.js','scripts/selfedit-run.js','scripts/freewill-gate.js'];
let fails=0;
for(const f of required){
  const ok=fs.existsSync(path.join(root,f));
  console.log(`${ok?'PASS':'FAIL'} exists ${f}`); if(!ok)fails++;
}
const secretRe=/(sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16})/;
for(const dir of ['src','api','scripts']){
  const full=path.join(root,dir); if(!fs.existsSync(full)) continue;
  for(const f of fs.readdirSync(full).filter(x=>x.endsWith('.js'))){
    const hit=secretRe.test(fs.readFileSync(path.join(full,f),'utf8'));
    console.log(`${hit?'FAIL':'PASS'} no-secret ${dir}/${f}`); if(hit)fails++;
  }
}
try{const {guardPath}=require(path.join(root,'src/selfeditapply'));
  const ok=!guardPath('.github/workflows/ci.yml').ok&&!guardPath('api/task.js').ok&&guardPath('src/loop.js').ok;
  console.log(`${ok?'PASS':'FAIL'} selfedit guard`); if(!ok)fails++;
}catch(e){console.log('FAIL selfedit guard',e.message);fails++;}
console.log(fails?`LAUNCH CHECK FAIL (${fails})`:'LAUNCH CHECK PASS (local only, live proof still needed)');
process.exit(fails?1:0);
