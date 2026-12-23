const crypto=require('crypto');
const hits=new Map();
module.exports=async(req,res)=>{
 if(req.method!=='POST')return res.status(405).json({error:'POST only'});
 const ip=req.headers['x-forwarded-for']||'unknown'; const now=Date.now();
 const arr=(hits.get(ip)||[]).filter(t=>now-t<60000); if(arr.length>=10)return res.status(429).json({error:'rate limit'});
 arr.push(now); hits.set(ip,arr);
 const expected=process.env.FOUNDER_KEY, given=req.headers['x-founder-key']||'';
 if(!expected)return res.status(503).json({error:'FOUNDER_KEY not configured'});
 if(given.length!==expected.length||!crypto.timingSafeEqual(Buffer.from(given),Buffer.from(expected)))
  return res.status(401).json({error:'unauthorized'});
 const task=req.body&&req.body.task;
 if(typeof task!=='string'||!task.trim()||task.length>4000)return res.status(400).json({error:'invalid task'});
 if(process.env.SUPABASE_URL&&process.env.SUPABASE_SERVICE_ROLE_KEY){
  try{const s=await fetch(process.env.SUPABASE_URL+'/rest/v1/settings?id=eq.1&select=kill_switch',{headers:{apikey:process.env.SUPABASE_SERVICE_ROLE_KEY,Authorization:'Bearer '+process.env.SUPABASE_SERVICE_ROLE_KEY}});
  const rows=await s.json().catch(()=>[]); if(rows[0]&&rows[0].kill_switch)return res.status(423).json({error:'kill switch on'});}catch(e){}
 }
 const key=process.env.OPENROUTER_API_KEY; if(!key)return res.status(503).json({error:'brain not configured'});
 try{
  const c=new AbortController(); const id=setTimeout(()=>c.abort(),30000);
  const r=await fetch('https://openrouter.ai/api/v1/chat/completions',{method:'POST',signal:c.signal,
   headers:{'Content-Type':'application/json',Authorization:'Bearer '+key},
   body:JSON.stringify({model:'nvidia/nemotron-3-ultra-550b-a55b:free',messages:[{role:'user',content:task}]})});
  clearTimeout(id);
  if(!r.ok)return res.status(502).json({error:'brain error'});
  const j=await r.json(); return res.json({ok:true,output:j.choices[0].message.content});
 }catch(e){return res.status(504).json({error:'brain timeout or failure'});}
};
