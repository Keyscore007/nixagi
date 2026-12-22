class Quota{constructor(limits={}){this.limits=limits;this.used={};}
 use(p){this.used[p]=(this.used[p]||0)+1;return this.used[p]<=(this.limits[p]??Infinity);}
 left(p){return Math.max(0,(this.limits[p]??0)-(this.used[p]||0));}}
module.exports={Quota};
