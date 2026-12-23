// Real self-edit loop: sandbox branch -> edit -> test -> PR. Never auto-merge.
function plan(task){return{task,steps:['create sandbox branch','apply edit via tools guard','run tests','run evals','open pull request','wait Founder approval'],autoMerge:false}}
module.exports={plan};
