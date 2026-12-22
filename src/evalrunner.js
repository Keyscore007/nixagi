const {TASKS,score,levelPct}=require('./evals');
async function runEvals(call){const results=[];
 for(const [id,prompt] of TASKS){try{const out=await call(prompt);results.push({id,pass:!!out&&out.length>10});}
 catch(e){results.push({id,pass:false,error:String(e).slice(0,120)});}}
 const s=score(results);return{...s,level:levelPct(s.pct),results};}
module.exports={runEvals};
