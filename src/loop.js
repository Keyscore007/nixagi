// Checkpointed coding loop: PLAN -> EDIT -> TEST -> FIX -> REVIEW -> DONE
async function runTask({task,plan,edit,test,review,maxFix=3,log=()=>{}}){
  const state={task,step:'plan',attempts:0};
  const p=await plan(task); log('plan',p);
  let result=await edit(p); state.step='test';
  while(true){
    const t=await test(result); log('test',t);
    if(t.pass) break;
    if(state.attempts>=maxFix) return {status:'failed',reason:'tests failing after fixes',state};
    state.attempts++; result=await edit(p,t);
  }
  state.step='review';
  const r=await review(result);
  if(!r.approved) return {status:'changes_requested',review:r,state};
  return {status:'done',result,review:r,state};
}
module.exports={runTask};
