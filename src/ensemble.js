function plan(task){const big=task.length>120||/build|app|website|refactor/i.test(task);return big?{mode:'multi-brain',roles:['coder','reviewer','tester']}:{mode:'single',roles:['coder']};}
module.exports={plan};
