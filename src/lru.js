class LRUCache{constructor(c){this.capacity=c;this.cache=new Map();}get(k){if(!this.cache.has(k))return -1;const v=this.cache.get(k);this.cache.delete(k);this.cache.set(k,v);return v;}put(k,v){if(this.cache.has(k))this.cache.delete(k);else if(this.cache.size>=this.capacity)this.cache.delete(this.cache.keys().next().value);this.cache.set(k,v);}}
module.exports={LRUCache};
