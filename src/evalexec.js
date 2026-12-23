// Evals that execute code and check correct answers (sandbox: node vm, no require)
const vm=require('vm');
const CASES=[
 {name:'sum',code:'function sum(a,b){return a+b}',check:'sum(2,3)===5'},
 {name:'reverse',code:'function rev(s){return s.split("").reverse().join("")}',check:'rev("abc")==="cba"'},
 {name:'fib',code:'function fib(n){return n<2?n:fib(n-1)+fib(n-2)}',check:'fib(10)===55'},
];
function runEval(c){try{const ctx={};vm.createContext(ctx);vm.runInContext(c.code+';globalThis.__ok=('+c.check+')',ctx,{timeout:1000});return ctx.__ok===true}catch(e){return false}}
function runAll(){const r=CASES.map(c=>({name:c.name,pass:runEval(c)}));return{results:r,passed:r.filter(x=>x.pass).length,total:r.length}}
module.exports={CASES,runEval,runAll};
