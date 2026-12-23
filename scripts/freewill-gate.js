// CI entry: read settings (kill_switch, cap, last task) from Supabase, gate,
// write run=true/false to GITHUB_OUTPUT. Fails closed (run=false) on any gap.
const fs=require('fs');const {gate}=require('../src/freewillcheck');
const {usedToday}=require('../src/quota');
const MODEL=process.env.FREEWILL_MODEL||'nvidia/nemotron-3-ultra-550b-a55b:free';
(async()=>{
  let out={run:false,why:'gate error'};
  try{
    const url=process.env.SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY;
    const h={apikey:key,Authorization:`Bearer ${key}`};
    const s=await (await fetch(`${url}/rest/v1/settings?id=eq.1&select=*`,{headers:h})).json();
    const t=await (await fetch(`${url}/rest/v1/tasks?select=created_at&order=created_at.desc&limit=1`,{headers:h})).json();
    const used=await usedToday({url,key});
    out=used==null?{run:false,why:'quota count unknown, fail closed'}
      :gate({lastUsedAt:t[0]?Date.parse(t[0].created_at):null,
        killSwitch:!!(s[0]&&s[0].kill_switch),
        capPerDay:s[0]?s[0].freewill_requests_per_day:null,usedToday:used,model:MODEL});
  }catch(e){out={run:false,why:String(e).slice(0,120)};}
  console.log('freewill gate',JSON.stringify(out));
  if(process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT,`run=${out.run}\n`);
})();
