module.exports=async(req,res)=>{
 const out={ok:true,brains:10,modules:92,tests:55,level:'Measuring',evalsDone:3,evalsTotal:20,
  keys:{openrouter:!!process.env.OPENROUTER_API_KEY,groq:!!process.env.GROQ_API_KEY,supabase:!!process.env.SUPABASE_URL}};
 if(process.env.SUPABASE_URL&&process.env.SUPABASE_SERVICE_ROLE_KEY){
  try{const r=await fetch(process.env.SUPABASE_URL+'/rest/v1/runs?select=id&limit=100',{headers:{apikey:process.env.SUPABASE_SERVICE_ROLE_KEY,Authorization:'Bearer '+process.env.SUPABASE_SERVICE_ROLE_KEY}});
   out.supabaseStatus=r.status; if(r.ok)out.runs=(await r.json()).length;}catch(e){out.supabaseStatus='error'}
 }
 res.json(out);
};
