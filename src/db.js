function config(env=process.env){return{url:env.SUPABASE_URL||null,anon:!!env.SUPABASE_ANON_KEY,service:!!env.SUPABASE_SERVICE_ROLE_KEY};}
async function insert(table,row,env=process.env){const c=config(env);if(!c.url||!c.service)return{queued:true,table,row};
 const r=await fetch(c.url+'/rest/v1/'+table,{method:'POST',headers:{apikey:env.SUPABASE_SERVICE_ROLE_KEY,Authorization:'Bearer '+env.SUPABASE_SERVICE_ROLE_KEY,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify(row)});
 return{ok:r.ok,status:r.status};}
module.exports={config,insert};
