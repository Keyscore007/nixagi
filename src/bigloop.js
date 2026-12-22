async function run(task,call,edit,test){const plan=await call('plan '+task);await edit(task);const ok=await test();return{plan,merged:ok,rollback:!ok};}
module.exports={run};
