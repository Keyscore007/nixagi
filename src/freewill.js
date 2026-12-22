class FreeWill{constructor(limit=20){this.limit=limit;this.used=0;this.journal=[];}
 canRun(){return this.used<this.limit;}
 log(what,cost=1){if(!this.canRun())return{ok:false,why:'usage limit'};this.used+=cost;this.journal.push({what,cost,at:Date.now()});return{ok:true,left:this.limit-this.used};}}
module.exports={FreeWill};
// Wake rule: idle 4-5h (user not using) -> wake from sleep, any time, not only night.
function shouldWake(lastUsedAt,now=Date.now(),idleHours=4.5){return now-lastUsedAt>=idleHours*3600*1000;}
module.exports.shouldWake=shouldWake;
