class Lessons{constructor(){this.items=[];}
 add(tag,text){const l={tag,text,at:Date.now()};this.items.push(l);return l;}
 find(tag){return this.items.filter(l=>l.tag===tag||l.text.includes(tag));}}
module.exports={Lessons};
