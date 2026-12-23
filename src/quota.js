// Quota counting for Free Will cap: counts today's quota_usage rows.
// Table assumed: quota_usage(id, provider, requests int, day date, created_at).
// Fails closed: unknown count -> null, gate must not run on null.
async function usedToday({url,key,fetchFn=fetch,now=new Date()}={}){
  if(!url||!key) return null;
  const day=now.toISOString().slice(0,10);
  try{
    const r=await fetchFn(`${url}/rest/v1/quota_usage?select=requests,created_at&created_at=gte.${day}T00:00:00Z`,
      {headers:{apikey:key,Authorization:`Bearer ${key}`}});
    if(!r.ok) return null;
    const rows=await r.json();
    if(!Array.isArray(rows)) return null;
    return rows.reduce((n,row)=>n+(Number(row.requests)||1),0);
  }catch(e){return null;}
}
async function recordUse({url,key,fetchFn=fetch,provider='freewill',requests=1}={}){
  if(!url||!key) return {ok:false,why:'supabase env not set'};
  try{
    const r=await fetchFn(`${url}/rest/v1/quota_usage`,{method:'POST',
      headers:{apikey:key,Authorization:`Bearer ${key}`,'Content-Type':'application/json',Prefer:'return=representation'},
      body:JSON.stringify({provider,requests})});
    return {ok:r.ok,status:r.status};
  }catch(e){return {ok:false,why:String(e).slice(0,120)};}
}
module.exports={usedToday,recordUse};
class Quota{constructor(limits={}){this.limits={...limits};this.used={};}
 use(name){const limit=this.limits[name]??Infinity;const used=this.used[name]||0;
  if(used>=limit)return false;this.used[name]=used+1;return true;}}
module.exports.Quota=Quota;
