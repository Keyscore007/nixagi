// CI entry: model proposes one JSON edit, guard applies. Fails closed.
const {applyEdit,parseProposal}=require('../src/selfeditapply');
const MODEL=process.env.SELFEDIT_MODEL||'nvidia/nemotron-3-ultra-550b-a55b:free';
(async()=>{
  const task=process.env.TASK_INPUT||'';
  const prompt=`Task: ${task}\nReply ONLY JSON {"path":"src/<file>.js","find":"<exact existing text>","replace":"<new text>"} `
    +`or {"path":"src/<newfile>.js","content":"<full file>"}. Small real code change only. `
    +`Never touch workflows, api, supabase, tests, safety, evals, secrets.`;
  const r=await fetch('https://openrouter.ai/api/v1/chat/completions',{
    method:'POST',headers:{Authorization:`Bearer ${process.env.OPENROUTER_API_KEY}`,
      'Content-Type':'application/json'},
    body:JSON.stringify({model:MODEL,messages:[{role:'user',content:prompt}],temperature:0})});
  if(!r.ok){console.error('openrouter',r.status);process.exit(1);}
  const j=await r.json();
  const edit=parseProposal(j.choices[0].message.content);
  const res=applyEdit(process.cwd(),edit);
  console.log('selfedit apply',JSON.stringify(res));
  if(!res.ok) process.exit(1);
})();
