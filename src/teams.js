const {AGENTS}=require('./agents');
// User talks ONLY to main AGI. Sub-agents spawn only when main decides task is big/parallel.
function plan(task){const t=task.toLowerCase();const big=t.length>120||/build|website|app|video|reel|research|full|complete/.test(t);
 if(!big)return{mode:'solo',agents:['nixagi-main']};
 if(/video|reel/.test(t))return{mode:'multi',agents:['content','animation','voice','social']};
 if(/shop|product/.test(t))return{mode:'multi',agents:['ecommerce','content','social']};
 return{mode:'multi',agents:['planner','coder','reviewer','tester']};}
function teamFor(task){return plan(task).agents;}
module.exports={plan,teamFor,AGENTS};
