// CI entry: recorded eval run -> Supabase. Model: powerful free only.
const {runRecordedEvals,recordToSupabase}=require('../src/evalrecord');
const MODEL=process.env.EVAL_MODEL||'nvidia/nemotron-3-ultra-550b-a55b:free';
async function callModel(prompt){
  const r=await fetch('https://openrouter.ai/api/v1/chat/completions',{
    method:'POST',headers:{Authorization:`Bearer ${process.env.OPENROUTER_API_KEY}`,
      'Content-Type':'application/json'},
    body:JSON.stringify({model:MODEL,messages:[{role:'user',content:prompt}],temperature:0})});
  if(!r.ok) throw new Error(`openrouter ${r.status}`);
  const j=await r.json();return j.choices[0].message.content;
}
(async()=>{
  const run=await runRecordedEvals(callModel,{model:MODEL});
  console.log(`eval ${run.score}/${run.total} level=${run.level_percent}% weakest=${run.weakest.join(',')||'none'}`);
  const rec=await recordToSupabase(run,{url:process.env.SUPABASE_URL,key:process.env.SUPABASE_SERVICE_ROLE_KEY});
  console.log('supabase record',JSON.stringify(rec));
  if(!rec.ok) process.exit(1);
})();
