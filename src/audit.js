class Audit{constructor(){this.log=[];}add(action,detail){this.log.push({at:new Date().toISOString(),action,detail});return this.log.length;}}
module.exports={Audit};
