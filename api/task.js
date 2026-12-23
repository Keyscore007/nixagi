module.exports=async(req,res)=>{
 if(req.method!=='POST')return res.status(405).json({error:'POST only'});
 const task=(req.body&&req.body.task||'').slice(0,4000);
 if(!task)return res.status(400).json({error:'task required'});
 const key=process.env.OPENROUTER_API_KEY;
 if(!key)return res.status(503).json({error:'brain key not set in Vercel env yet'});
 const r=await fetch('https://openrouter.ai/api/v1/chat/completions',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+key},body:JSON.stringify({model:'nvidia/nemotron-3-ultra-550b-a55b:free',messages:[{role:'system',content:'You are nixagi, self-improving coding agent. Answer helpfully, code with tests when asked.'},{role:'user',content:task}]})});
 const j=await r.json().catch(()=>({}));
 if(!r.ok)return res.status(502).json({error:'brain error '+r.status});
 res.json({ok:true,output:j.choices[0].message.content});
};
