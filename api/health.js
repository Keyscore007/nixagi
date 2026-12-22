module.exports=(req,res)=>{res.status(200).json({ok:true,app:'nixagi',sprint:1,
  keys:{gemini:!!process.env.GEMINI_API_KEY,groq:!!process.env.GROQ_API_KEY,
  openrouter:!!process.env.OPENROUTER_API_KEY,supabase:!!process.env.SUPABASE_URL}});};
