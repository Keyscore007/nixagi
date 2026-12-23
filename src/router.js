// powerful free powerful+free only. No downgrade: queue when chain exhausted.
const CHAIN = [
  {provider:'openrouter', model:'nvidia/nemotron-3-ultra-550b-a55b:free', env:'OPENROUTER_API_KEY'},
  {provider:'groq', model:'openai/gpt-oss-120b', env:'GROQ_API_KEY'},
  {provider:'openrouter', model:'recursive/flint-v1.1:free', env:'OPENROUTER_API_KEY'},
  {provider:'nvidia', model:'nvidia/nemotron-3-ultra-550b-a55b', env:'NVIDIA_API_KEY'},
  {provider:'zai', model:'glm-4.7-flash', env:'ZAI_API_KEY'},
  {provider:'mistral', model:'mistral-large-latest', env:'MISTRAL_API_KEY'},
  {provider:'gemini', model:'gemini-2.5-flash', env:'GEMINI_API_KEY'},
];
class Router {
  constructor({chain=CHAIN, quota={}, callModel}={}){this.chain=chain;this.quota=quota;this.callModel=callModel;}
  available(){return this.chain.filter(m=>process.env[m.env] && (this.quota[m.provider]??1)>0);}
  async run(job){
    const candidates=this.available().filter(m=>m.model!==job.excludeModel);
    if(!candidates.length) return {status:'queued',reason:'no powerful free model available; waiting, no downgrade'};
    let lastErr;
    for(const m of candidates){
      try{ const out=await this.callModel(m,job); return {status:'done',provider:m.provider,model:m.model,out}; }
      catch(e){ lastErr=e; if(!/429|rate|quota|503|timeout|fetch failed|abort/i.test(String(e.message||e))) throw e; }
    }
    return {status:'queued',reason:'all powerful free limited; waiting',error:String(lastErr&&lastErr.message||lastErr)};
  }
}
module.exports={Router,CHAIN};
