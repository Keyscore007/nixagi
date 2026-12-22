class Archive{constructor(){this.versions=[];}save(v,score){this.versions.push({v,score,at:Date.now()});}best(){return [...this.versions].sort((a,b)=>b.score-a.score)[0]||null;}}
module.exports={Archive};
