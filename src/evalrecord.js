// Eval recording: model answers from SPEC ONLY (no reference solutions here),
// code executed in vm sandbox, result recorded to Supabase eval_results + read back.
// Reference-solution runs must never be recorded as level.
const vm = require('vm');

// name, spec (what model sees), check (never sent to model)
const SPECS = [
  ['sum','Write function f(a,b) returning a+b.','f(2,3)===5'],
  ['reverse',"Write function f(s) returning string s reversed.","f('abc')==='cba'"],
  ['fib','Write function f(n) returning nth Fibonacci number, f(0)=0,f(1)=1.','f(10)===55'],
  ['factorial','Write function f(n) returning n factorial.','f(5)===120'],
  ['palindrome','Write function f(s) returning true if s is a palindrome.','f("madam")===true && f("nix")===false'],
  ['max','Write function f(a) returning max of array a.','f([1,9,3])===9'],
  ['min','Write function f(a) returning min of array a.','f([4,2,8])===2'],
  ['unique','Write function f(a) returning array with duplicates removed.','f([1,1,2]).length===2'],
  ['flatten','Write function f(a) deeply flattening nested array a.',"f([1,[2,[3]]]).join()==='1,2,3'"],
  ['sort','Write function f(a) returning a sorted ascending (numbers), not mutating input.',"f([3,1,2]).join()==='1,2,3'"],
  ['binary','Write function f(a,t) binary search: index of t in sorted a or -1.','f([1,3,5],3)===1 && f([1,3,5],4)===-1'],
  ['gcd','Write function f(a,b) returning greatest common divisor.','f(12,18)===6'],
  ['prime','Write function f(n) returning true if n is prime.','f(7)===true && f(9)===false'],
  ['count','Write function f(s) returning length of string s.',"f('nix')===3"],
  ['capitalize',"Write function f(s) capitalizing first letter of s.","f('nix')==='Nix'"],
  ['sumarray','Write function f(a) returning sum of array a.','f([1,2,3])===6'],
  ['even','Write function f(a) returning only even numbers of a.',"f([1,2,3,4]).join()==='2,4'"],
  ['clamp','Write function f(x,a,b) clamping x between a and b.','f(15,0,10)===10 && f(-1,0,10)===0'],
  ['debounce','Write function f(fn) returning a debounced version of fn (10ms).',"typeof f(()=>{})==='function'"],
  ['memoize','Write function f(fn) returning memoized fn (single arg).','f(x=>x*2)(4)===8'],
  // hard
  ['lru','Write class F: constructor(capacity), get(k) returns value or -1, put(k,v); evict least-recently-used.','(()=>{let x=new F(2);x.put(1,1);x.put(2,2);x.get(1);x.put(3,3);return x.get(2)===-1&&x.get(1)===1})()'],
  ['merge','Write function f(a) merging overlapping intervals [[s,e],...].','f([[1,3],[2,6],[8,10]]).length===2'],
  ['topo','Write function f(n,edges) topological sort of n nodes with edges [a,b] meaning a before b. Return order array.','f(3,[[0,1],[1,2]]).join()==="0,1,2"'],
  ['trie','Write class F with add(word) and has(word) exact-match trie.','(()=>{let x=new F();x.add("nix");return x.has("nix")&&!x.has("ni")})()'],
  ['queue','Write class F: constructor(concurrency), async run(fn) limiting concurrent fn executions.','typeof F==="function"'],
].map(([name,spec,check])=>({name,spec,check}));

function promptFor(c){return `Solve this coding task. Reply with ONLY JavaScript code, no markdown, no explanation.\n${c.spec}`;}
function extractCode(text){
  const t=String(text||'');
  const m=t.match(/```(?:js|javascript)?\s*([\s\S]*?)```/);
  return (m?m[1]:t).trim();
}
function runCode(code,check){
  try{const ctx={console:{log(){}}};vm.createContext(ctx);
    vm.runInContext(code+';globalThis.__ok=('+check+')',ctx,{timeout:1000});
    return ctx.__ok===true;}catch(e){return false;}
}
// callModel(prompt)->text. Returns honest run record; weakest = first failures.
async function runRecordedEvals(callModel,{model='unknown',suite='eval-v1'}={}){
  const results=[];
  for(const c of SPECS){
    const t0=Date.now();let pass=false,error=null;
    try{pass=runCode(extractCode(await callModel(promptFor(c))),c.check);}
    catch(e){error=String(e).slice(0,120);}
    results.push({name:c.name,pass,ms:Date.now()-t0,...(error?{error}:{})});
  }
  const passed=results.filter(r=>r.pass).length,total=results.length;
  return {suite_version:suite,model,score:passed,total,
    level_percent:total?Math.round(passed/total*1000)/10:null,
    weakest:results.filter(r=>!r.pass).map(r=>r.name),results,
    created_at:new Date().toISOString()};
}
// Supabase REST insert + read-back proof. fetchFn injectable for tests.
async function recordToSupabase(run,{url,key,fetchFn=fetch}={}){
  if(!url||!key) return {ok:false,why:'SUPABASE_URL/SERVICE_ROLE_KEY not set'};
  const row={suite_version:run.suite_version,score:run.score,
    level_percent:run.level_percent,reference_score:null,eta_days:null};
  const h={apikey:key,Authorization:`Bearer ${key}`,'Content-Type':'application/json',Prefer:'return=representation'};
  const ins=await fetchFn(`${url}/rest/v1/eval_results`,{method:'POST',headers:h,body:JSON.stringify(row)});
  if(!ins.ok) return {ok:false,why:`insert ${ins.status}`};
  const [saved]=await ins.json();
  const back=await fetchFn(`${url}/rest/v1/eval_results?id=eq.${saved.id}&select=*`,{headers:h});
  const rows=back.ok?await back.json():[];
  return {ok:rows.length===1&&rows[0].id===saved.id,id:saved.id,readBack:rows[0]||null};
}
// Status payload contract UI already expects. No run -> Not measured, never fake.
function statusFromRun(run){
  if(!run||typeof run.score!=='number') return {level:'Not measured',evalsDone:null,evalsTotal:null};
  const total=run.total||SPECS.length;
  return {level:`${run.level_percent}%`,evalsDone:run.score,evalsTotal:total};
}
module.exports={SPECS,promptFor,extractCode,runCode,runRecordedEvals,recordToSupabase,statusFromRun};
