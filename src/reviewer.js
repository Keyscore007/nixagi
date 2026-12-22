// Reviewer must be a different model than coder (enforced by caller/router).
function makeReviewer(router,coderModel){
  return async(diff)=>{
    const r=await router.run({type:'review',diff,excludeModel:coderModel,
      prompt:'Review diff. Reply APPROVE or REQUEST CHANGES with reasons.'});
    if(r.status==='queued') return {approved:false,queued:true,reason:r.reason};
    return {approved:/APPROVE/.test(String(r.out)),raw:r.out,model:r.model};
  };
}
module.exports={makeReviewer};
