class Gallery{constructor(){this.items=[];}add(title,diff){this.items.push({title,diff,at:Date.now()});}list(){return this.items;}}
module.exports={Gallery};
