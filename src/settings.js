const defaults={freeWillLimit:null,idleWakeHours:4.5,approvalMode:true};
function merge(saved={}){return{...defaults,...saved};}
module.exports={defaults,merge};
