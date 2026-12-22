class Failures{constructor(){this.items=[];}log(task,error){this.items.push({task,error,lesson:'avoid: '+error});}lessons(){return this.items.map(i=>i.lesson);}}
module.exports={Failures};
