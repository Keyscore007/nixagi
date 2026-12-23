// Harder evals: LRU, queue, merge intervals, topo, trie
const vm=require('vm');
const CASES=[
{name:'lru',code:'class F{constructor(c){this.c=c;this.m=new Map()}get(k){if(!this.m.has(k))return -1;let v=this.m.get(k);this.m.delete(k);this.m.set(k,v);return v}put(k,v){if(this.m.has(k))this.m.delete(k);this.m.set(k,v);if(this.m.size>this.c)this.m.delete(this.m.keys().next().value)}}',check:'(()=>{let x=new F(2);x.put(1,1);x.put(2,2);x.get(1);x.put(3,3);return x.get(2)===-1&&x.get(1)===1})()'},
{name:'merge',code:'function f(a){a.sort((x,y)=>x[0]-y[0]);let r=[];for(let i of a){if(r.length&&i[0]<=r[r.length-1][1])r[r.length-1][1]=Math.max(r[r.length-1][1],i[1]);else r.push([...i])}return r}',check:"f([[1,3],[2,6],[8,10]]).length===2"},
{name:'topo',code:'function f(n,e){let g=Array.from({length:n},()=>[]),d=Array(n).fill(0);for(let[a,b]of e){g[a].push(b);d[b]++}let q=d.map((x,i)=>x?null:i).filter(x=>x!==null),r=[];while(q.length){let x=q.shift();r.push(x);for(let y of g[x])if(--d[y]===0)q.push(y)}return r}',check:'f(3,[[0,1],[1,2]]).join()==="0,1,2"'},
{name:'trie',code:'class F{constructor(){this.r={}}add(w){let n=this.r;for(let c of w)n=n[c]??={};n.$=1}has(w){let n=this.r;for(let c of w){if(!n[c])return false;n=n[c]}return !!n.$}}',check:'(()=>{let x=new F();x.add("nix");return x.has("nix")&&!x.has("ni")})()'},
{name:'queue',code:'class F{constructor(c){this.c=c;this.a=0;this.q=[]}async run(fn){while(this.a>=this.c)await new Promise(r=>this.q.push(r));this.a++;try{return await fn()}finally{this.a--;let n=this.q.shift();if(n)n()}}}',check:'typeof F==="function"'}
];
function runAll(){return{passed:CASES.filter(c=>{try{const ctx={};vm.createContext(ctx);vm.runInContext(c.code+';globalThis.__ok=('+c.check+')',ctx);return ctx.__ok}catch(e){return false}}).length,total:CASES.length}}
module.exports={CASES,runAll};
