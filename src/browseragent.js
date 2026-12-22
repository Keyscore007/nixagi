function plan(url,action){return{url,action,cloud:true,needsApproval:/post|buy|delete|send/i.test(action)};}
module.exports={plan};
