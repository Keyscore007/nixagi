// Replacement api/status.js: real modules/tests + recorded eval level from
// Supabase eval_results (latest row). No recorded run -> "Not measured".
// CORS added so preview origin can read it (fixes preview Status unreachable).
const fs=require('fs'),path=require('path');
module.exports=async(req,res)=>{
  res.setHeader('Access-Control-Allow-Origin','*');
  res.setHeader('Access-Control-Allow-Methods','GET,OPTIONS');
  if(req.method==='OPTIONS') return res.status(204).end();
  let modules='Not measured',tests='Not measured';
  try{modules=fs.readdirSync(path.join(process.cwd(),'src')).filter(f=>f.endsWith('.js')).length}catch(e){}
  try{tests=(fs.readFileSync(path.join(process.cwd(),'test/mvp.test.js'),'utf8').match(/test\(/g)||[]).length}catch(e){}
  let level='Not measured',evalsDone=null,evalsTotal=null;
  const url=process.env.SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY;
  if(url&&key){
    try{
      const r=await fetch(`${url}/rest/v1/eval_results?select=score,level_percent,created_at&order=created_at.desc&limit=1`,
        {headers:{apikey:key,Authorization:`Bearer ${key}`}});
      if(r.ok){const [row]=await r.json();
        if(row&&typeof row.score==='number'){evalsDone=row.score;evalsTotal=25;
          level=row.level_percent!=null?`${row.level_percent}%`:'Not measured';}}
    }catch(e){}
  }
  res.json({ok:true,readOnly:true,modules,tests,level,evalsDone,evalsTotal,
    brains:'Not measured',updatedAt:new Date().toISOString(),
    definitions:{Ready:'key configured and health check succeeded recently',
      PASS:'eval or health check passed in recorded run'}});
};
