// Website chat brain. Founder-key only (timing-safe), kill switch checked
// BEFORE brain call, rate limited, CORS for preview, intent routing so
// app/game requests return finished HTML for Output tab. No fake replies:
// brain failure returns real error. Keys only from Vercel env, never in code.
const crypto=require('crypto');
let intentPrompt;
try{intentPrompt=require('../src/intent').prompt;}catch(e){intentPrompt=t=>t;}
const hits=new Map();
function cors(res){if(!res||!res.setHeader)return;res.setHeader('Access-Control-Allow-Origin','*');
  res.setHeader('Access-Control-Allow-Methods','POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers','content-type,x-founder-key');}
function keyOk(given){
  const want=process.env.FOUNDER_KEY||'';
  if(!want||!given||given.length!==want.length) return false;
  return crypto.timingSafeEqual(Buffer.from(given),Buffer.from(want));
}
async function killOn(){
  const url=process.env.SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY;
  if(!url||!key) return false; // env gap reported in status; chat still founder-gated
  try{const r=await fetch(`${url}/rest/v1/settings?id=eq.1&select=kill_switch`,
    {headers:{apikey:key,Authorization:`Bearer ${key}`}});
    const rows=r.ok?await r.json():[];return !!(rows[0]&&rows[0].kill_switch);}
  catch(e){return false;}
}
module.exports=async(req,res)=>{
  cors(res);
  if(req.method==='OPTIONS') return res.status(204).end();
  if(req.method!=='POST') return res.status(405).json({error:'POST only'});
  if(!keyOk(req.headers['x-founder-key'])) return res.status(401).json({error:'unauthorized'});
  const ip=req.headers['x-forwarded-for']||'unknown',now=Date.now();
  const recent=(hits.get(ip)||[]).filter(t=>now-t<60000);
  if(recent.length>=20) return res.status(429).json({error:'rate limited, wait a minute'});
  recent.push(now);hits.set(ip,recent);
  const task=String((req.body&&req.body.task)||'').slice(0,8000).trim();
  if(!task) return res.status(400).json({error:'empty task'});
  if(await killOn()) return res.status(423).json({error:'kill switch ON, task blocked'});
  if(!process.env.OPENROUTER_API_KEY) return res.status(503).json({error:'brain not configured'});
  const ultra=!!(req.body&&req.body.ultra);
  try{
    const r=await fetch('https://openrouter.ai/api/v1/chat/completions',{
      method:'POST',headers:{Authorization:`Bearer ${process.env.OPENROUTER_API_KEY}`,'Content-Type':'application/json'},
      body:JSON.stringify({model:'nvidia/nemotron-3-ultra-550b-a55b:free',
        messages:[{role:'system',content:ultra?'Ultra mode: try hardest, multi-check your answer, safety locks stay on.':'You are nixagi, helpful coding AGI.'},
          {role:'user',content:intentPrompt(task)}],temperature:0.2}),
      signal:AbortSignal.timeout(55000)});
    if(!r.ok) return res.status(502).json({error:`brain error ${r.status}`});
    const j=await r.json();
    const text=j.choices&&j.choices[0]&&j.choices[0].message.content;
    if(!text) return res.status(502).json({error:'brain empty reply'});
    return res.json({ok:true,reply:text,model:'nvidia/nemotron-3-ultra-550b-a55b:free',ultra});
  }catch(e){return res.status(502).json({error:`brain timeout/error: ${String(e).slice(0,100)}`});}
};
