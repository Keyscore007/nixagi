function check(plan){const issues=[];
 if(plan.touchesLocked)issues.push('locked path');
 if(!plan.tests)issues.push('no tests');
 if(plan.spend>0)issues.push('spending needs Founder');
 return{ok:issues.length===0,issues};}
module.exports={check};
