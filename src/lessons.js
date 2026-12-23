// Lessons memory: after every task, store one short lesson; recall by keyword
// overlap before similar tasks. Supabase lessons table, fails soft (never blocks task).
function lessonRow(task,outcome,lesson){
  return {title:String(task||'').slice(0,200),
    body:`outcome: ${String(outcome||'').slice(0,500)}\nlesson: ${String(lesson||'').slice(0,500)}`};
}
function scoreRecall(lesson,task){
  const words=s=>new Set(String(s||'').toLowerCase().match(/[a-z0-9]{3,}/g)||[]);
  const a=words(task),b=words(`${lesson.title} ${lesson.body}`);
  let n=0; for(const w of a) if(b.has(w)) n++;
  return n;
}
function pickRelevant(lessons,task,limit=3){
  return (lessons||[]).map(l=>({l,s:scoreRecall(l,task)}))
    .filter(x=>x.s>0).sort((x,y)=>y.s-x.s).slice(0,limit).map(x=>x.l);
}
async function saveLesson(row,{url,key,fetchFn=fetch}={}){
  if(!url||!key) return {ok:false,why:'supabase env not set'};
  try{const r=await fetchFn(`${url}/rest/v1/lessons`,{method:'POST',
    headers:{apikey:key,Authorization:`Bearer ${key}`,'Content-Type':'application/json'},
    body:JSON.stringify(row)});return {ok:r.ok,status:r.status};}
  catch(e){return {ok:false,why:String(e).slice(0,120)};}
}
async function recallLessons(task,{url,key,fetchFn=fetch}={}){
  if(!url||!key) return [];
  try{const r=await fetchFn(`${url}/rest/v1/lessons?select=title,body&order=created_at.desc&limit=50`,
    {headers:{apikey:key,Authorization:`Bearer ${key}`}});
    return r.ok?pickRelevant(await r.json(),task):[];}
  catch(e){return [];}
}
module.exports={lessonRow,scoreRecall,pickRelevant,saveLesson,recallLessons};
