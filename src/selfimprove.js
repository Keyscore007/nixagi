function decide(before,after,testsPass){if(!testsPass)return{action:'rollback',why:'tests fail'};
 if(after>before)return{action:'merge',why:'score up'};return{action:'rollback',why:'no improvement'};}
const LOCKED=['docs/SAFETY_LOCKS.md','evals/','.github/workflows/'];
function canEdit(p){return !LOCKED.some(l=>p.startsWith(l));}
module.exports={decide,canEdit};
