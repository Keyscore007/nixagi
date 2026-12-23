// Control-job worker: model calls here; untrusted code tests run in CI sandbox job.
const {Router}=require('./router');
async function fetchTimeout(url,opts,ms=60000){const c=new AbortController();const id=setTimeout(()=>c.abort(),ms);
 try{return await fetch(url,{...opts,signal:c.signal});}finally{clearTimeout(id);}}
async function callModel(m,job){ console.log('trying',m.provider,m.model);
  const OA={openrouter:'https://openrouter.ai/api/v1/chat/completions',groq:'https://api.groq.com/openai/v1/chat/completions',nvidia:'https://integrate.api.nvidia.com/v1/chat/completions',mistral:'https://api.mistral.ai/v1/chat/completions',sambanova:'https://api.sambanova.ai/v1/chat/completions',zai:'https://api.z.ai/api/paas/v4/chat/completions',cohere:'https://api.cohere.com/v2/chat'};
  if(OA[m.provider]){
    const url=OA[m.provider];
    const r=await fetchTimeout(url,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+process.env[m.env]},
      body:JSON.stringify({model:m.model,messages:[{role:'user',content:job.prompt||job.task||''}]})});
    if(!r.ok)throw new Error(r.status+' '+(await r.text()).slice(0,200));
    const j=await r.json(); if(m.provider==='cohere'){const c=j.message&&j.message.content; return Array.isArray(c)?c.map(x=>x.text||'').join(''):String(c||j.text||'');} return j.choices[0].message.content;
  }
  const r=await fetchTimeout('https://generativelanguage.googleapis.com/v1beta/models/'+m.model+':generateContent?key='+process.env[m.env],
    {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({contents:[{parts:[{text:job.prompt||job.task||''}]}]})});
  if(!r.ok)throw new Error(r.status+' '+(await r.text()).slice(0,200));
  const j=await r.json();return j.candidates[0].content.parts.map(p=>p.text).join('');
}
(async()=>{const task=process.argv.slice(2).join(' ')||'Say hello from nixagi';
  const r=await new Router({callModel}).run({task,prompt:(/game|html|website|app/i.test(task)?'Return ONLY complete finished playable single HTML file, no markdown, no plan: ':'')+task});
  console.log(JSON.stringify(r,null,2)); const out=String(r.out||r.output||r.result||''); const m=out.match(/<!DOCTYPE html>[\s\S]*<\/html>/i)||out.match(/<html[\s\S]*<\/html>/i); if(m){require('fs').mkdirSync('public/games',{recursive:true});require('fs').writeFileSync('public/games/snake.html',m[0]);console.log('finished file public/games/snake.html',m[0].length)}
  if(process.env.SUPABASE_URL&&process.env.SUPABASE_SERVICE_ROLE_KEY){
    try{const res=await fetch(process.env.SUPABASE_URL+'/rest/v1/runs',{method:'POST',headers:{apikey:process.env.SUPABASE_SERVICE_ROLE_KEY,Authorization:'Bearer '+process.env.SUPABASE_SERVICE_ROLE_KEY,'Content-Type':'application/json',Prefer:'return=representation'},body:JSON.stringify({step:task.slice(0,200),status:'done',log:JSON.stringify(r).slice(0,2000)})});
    console.log('supabase save',res.status);}catch(e){console.log('supabase save failed',e.message)}
  }})();
