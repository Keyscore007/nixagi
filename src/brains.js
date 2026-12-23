// Multi-brain routing: powerful free only, fast first, timeout-and-switch,
// never downgrade to weak models. Big tasks: coder+reviewer+tester.
const {modelAllowed}=require('./freewillcheck');
const CHAIN=[
  {provider:'openrouter',model:'nvidia/nemotron-3-ultra-550b-a55b:free'},
  {provider:'groq',model:'llama-3.3-70b-versatile'},
  {provider:'nvidia',model:'nvidia/llama-3.3-nemotron-super-49b-v1'},
  {provider:'mistral',model:'mistral-large-latest'},
  {provider:'gemini',model:'gemini-2.5-flash'}, // last fallback only
];
function chain(){return CHAIN.filter(b=>modelAllowed(b.model)||b.provider==='gemini');}
function brainsFor(task,{ultra=false}={}){
  const big=ultra||String(task||'').length>280||/\b(app|game|website|build|project|refactor|debug)\b/i.test(task||'');
  const c=chain();
  return big?c.slice(0,3).map((b,i)=>({...b,role:['coder','reviewer','tester'][i]}))
            :[{...c[0],role:'coder'}];
}
// callBrain(brain,prompt)->text, injectable. Tries in order, per-brain timeout.
async function callWithFallback(prompt,{callBrain,timeoutMs=45000,ultra=false,task=''}={}){
  const errors=[];
  for(const brain of brainsFor(task,{ultra})){
    try{
      const text=await Promise.race([callBrain(brain,prompt),
        new Promise((_,rej)=>{const t=setTimeout(()=>rej(new Error('timeout')),timeoutMs);t.unref&&t.unref();})]);
      if(text) return {ok:true,text,brain,errors};
      errors.push(`${brain.provider}: empty`);
    }catch(e){errors.push(`${brain.provider}: ${String(e.message||e).slice(0,80)}`);}
  }
  return {ok:false,why:'all powerful-free brains failed/limited; queue, do not downgrade',errors};
}
module.exports={CHAIN,chain,brainsFor,callWithFallback};
