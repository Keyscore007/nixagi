class Journal{constructor(){this.e=[];}write(what){this.e.push({what,at:new Date().toISOString()});}today(){return this.e;}}
module.exports={Journal};
