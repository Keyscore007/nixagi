const crypto=require('crypto');
module.exports=async(req,res)=>{
 const expected=process.env.FOUNDER_KEY,given=req.headers['x-founder-key']||'';
 if(!expected||given.length!==expected.length||!crypto.timingSafeEqual(Buffer.from(given),Buffer.from(expected)))
  return res.status(401).json({error:'unauthorized'});
 // Persistent state in Supabase settings table
 const url=process.env.SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY;
 if(!url||!key)return res.status(503).json({error:'storage not configured'});
 const on=!!(req.body&&req.body.on);
 const r=await fetch(url+'/rest/v1/settings',{method:'POST',headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json',Prefer:'resolution=merge-duplicates'},body:JSON.stringify({id:1,owner_email:'founder',kill_switch:on})});
 return res.status(r.ok?200:502).json({ok:r.ok,killSwitch:on?'on':'off'});
};
