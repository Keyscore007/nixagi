// Plan -> code -> test -> review -> lesson loop (training core).
// callModel(prompt,role)->text injectable; runTests(code)->{pass,output} injectable.
// Reviewer must reply starting APPROVE to pass; otherwise one fix round, then stop honest.
const {intent,prompt}=require('./intent');
async function runLoop(task,{callModel,runTests,lessons=[]}={}){
  const kind=intent(task);
  const lessonText=lessons.length?`\nPast lessons:\n${lessons.map(l=>`- ${l.body}`).join('\n')}`:'';
  const plan=await callModel(`Plan in max 5 bullets, no code:\n${task}${lessonText}`,'planner');
  let code=await callModel(`${prompt(task)}\nPlan:\n${plan}`,'coder');
  let test=runTests?await runTests(code):{pass:null,output:'no test runner'};
  let review=await callModel(`Review strictly. First word APPROVE or REJECT, then reasons.\nTask:${task}\nCode:\n${code}\nTests:${JSON.stringify(test)}`,'reviewer');
  let rounds=1;
  if(!/^APPROVE\b/.test(String(review).trim())&&rounds<2){
    rounds++;
    code=await callModel(`Fix per review, return full corrected result only.\nReview:${review}\nPrevious:\n${code}`,'coder');
    test=runTests?await runTests(code):test;
    review=await callModel(`Review strictly. First word APPROVE or REJECT.\nTask:${task}\nCode:\n${code}\nTests:${JSON.stringify(test)}`,'reviewer');
  }
  const approved=/^APPROVE\b/.test(String(review).trim());
  return {kind,plan,code,test,review,approved,rounds,
    lesson:approved?`Approved approach for: ${task}`:`Rejected twice, weakest point in review for: ${task}`};
}
module.exports={runLoop};
// Compatibility adapter for older tests/callers.
async function runTask({task,plan,edit,test,review}={}){
  await plan(); await edit();
  let attempts=0, result=await test();
  while(!result.pass && attempts<3){attempts++; await edit(); result=await test();}
  const r=await review();
  return {status:result.pass&&r.approved?'done':'failed',state:{attempts}};
}
module.exports.runTask=runTask;
