// Evals that execute code and check correct answers (sandbox: node vm, no require)
const vm=require('vm');
const CASES=[
{name:'sum',code:'function f(a,b){return a+b}',check:'f(2,3)===5'},
{name:'reverse',code:"function f(s){return s.split('').reverse().join('')}",check:"f('abc')==='cba'"},
{name:'fib',code:'function f(n){return n<2?n:f(n-1)+f(n-2)}',check:'f(10)===55'},
{name:'factorial',code:'function f(n){return n<=1?1:n*f(n-1)}',check:'f(5)===120'},
{name:'palindrome',code:"function f(s){return s===s.split('').reverse().join('')}",check:"f('madam')===true"},
{name:'max',code:'function f(a){return Math.max(...a)}',check:'f([1,9,3])===9'},
{name:'min',code:'function f(a){return Math.min(...a)}',check:'f([4,2,8])===2'},
{name:'unique',code:'function f(a){return [...new Set(a)]}',check:'f([1,1,2]).length===2'},
{name:'flatten',code:'function f(a){return a.flat(Infinity)}',check:"f([1,[2,[3]]]).join()=='1,2,3'"},
{name:'sort',code:'function f(a){return [...a].sort((x,y)=>x-y)}',check:"f([3,1,2]).join()=='1,2,3'"},
{name:'binary',code:'function f(a,t){let l=0,r=a.length-1;while(l<=r){let m=(l+r)>>1;if(a[m]===t)return m;a[m]<t?l=m+1:r=m-1}return -1}',check:'f([1,3,5],3)===1'},
{name:'gcd',code:'function f(a,b){return b?f(b,a%b):a}',check:'f(12,18)===6'},
{name:'prime',code:'function f(n){for(let i=2;i*i<=n;i++)if(n%i===0)return false;return n>1}',check:'f(7)===true'},
{name:'count',code:'function f(s){return s.length}',check:"f('nix')===3"},
{name:'capitalize',code:'function f(s){return s[0].toUpperCase()+s.slice(1)}',check:"f('nix')==='Nix'"},
{name:'sumarray',code:'function f(a){return a.reduce((x,y)=>x+y,0)}',check:'f([1,2,3])===6'},
{name:'even',code:'function f(a){return a.filter(x=>x%2===0)}',check:"f([1,2,3,4]).join()=='2,4'"},
{name:'clamp',code:'function f(x,a,b){return Math.min(b,Math.max(a,x))}',check:'f(15,0,10)===10'},
{name:'debounce',code:'function f(fn){let t;return()=>{clearTimeout(t);t=setTimeout(fn,10)}}',check:"typeof f(()=>{})==='function'"},
{name:'memoize',code:'function f(fn){const c={};return x=>c[x]??(c[x]=fn(x))}',check:'f(x=>x*2)(4)===8'}
];
function runEval(c){try{const ctx={};vm.createContext(ctx);vm.runInContext(c.code+';globalThis.__ok=('+c.check+')',ctx,{timeout:1000});return ctx.__ok===true}catch(e){return false}}
function runAll(){const r=CASES.map(c=>({name:c.name,pass:runEval(c)}));return{results:r,passed:r.filter(x=>x.pass).length,total:r.length}}
module.exports={CASES,runEval,runAll};
