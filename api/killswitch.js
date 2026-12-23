// Persistent kill switch: GET state (public read), POST {on:true|false}
// Founder-key only. Stored Supabase settings id=1. Fully reversible,
// never damages workflows/backend, deletes nothing.
const crypto=require('crypto');
function cors(res){res.setHeader('Access-Control-Allow-Origin','*');
  res.setHeader('Access-Control-Allow-Methods','GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers','content-type,x-founder-key');}
function keyOk(given){const want=process.env.FOUNDER_KEY||'';
  return !!want&&!!given&&given.length===want.length&&
    crypto.timingSafeEqual(Buffer.from(given),Buffer.from(want));}
function sb(){const url=process.env.SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY;
  return url&&key?{url,h:{apikey:key,Authorization:`Bearer ${key}`,'Content-Type':'application/json'}}:null;}
module.exports=async(req,res)=>{
  cors(res);
  if(req.method==='OPTIONS') return res.status(204).end();
  const s=sb();
  if(!s) return res.status(503).json({error:'supabase env not set in Vercel',killSwitch:'Not measured'});
  if(req.method==='GET'){
    const r=await fetch(`${s.url}/rest/v1/settings?id=eq.1&select=kill_switch`,{headers:s.h});
    const rows=r.ok?await r.json():[];
    return res.json({ok:r.ok,killSwitch:rows[0]?!!rows[0].kill_switch:null});
  }
  if(req.method!=='POST') return res.status(405).json({error:'GET or POST'});
  if(!keyOk(req.headers['x-founder-key'])) return res.status(401).json({error:'unauthorized'});
  const on=!!(req.body&&req.body.on);
  const r=await fetch(`${s.url}/rest/v1/settings?id=eq.1`,{method:'PATCH',
    headers:{...s.h,Prefer:'return=representation'},
    body:JSON.stringify({kill_switch:on,updated_at:new Date().toISOString()})});
  if(!r.ok) return res.status(502).json({error:`supabase ${r.status}`});
  const rows=await r.json();
  return res.json({ok:true,killSwitch:rows[0]?!!rows[0].kill_switch:on,
    note:on?'paused, press again to resume':'resumed'});
};
