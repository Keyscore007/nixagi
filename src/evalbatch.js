const isPalindrome=s=>{const t=String(s).toLowerCase().replace(/[^a-z0-9]/g,"");return t===[...t].reverse().join("")};
const factorial=n=>{let r=1;for(let i=2;i<=n;i++)r*=i;return r};
const fibonacci=n=>{let a=0,b=1;for(let i=0;i<n;i++)[a,b]=[b,a+b];return a};
const flatten=a=>a.reduce((o,i)=>o.concat(Array.isArray(i)?flatten(i):i),[]);
const unique=a=>[...new Set(a)];
const groupBy=(a,k)=>a.reduce((g,i)=>{const key=typeof k==="function"?k(i):i[k];(g[key]??=[]).push(i);return g},{});
const deepClone=v=>v===null||typeof v!=="object"?v:Array.isArray(v)?v.map(deepClone):Object.fromEntries(Object.entries(v).map(([k,x])=>[k,deepClone(x)]));
module.exports={isPalindrome,factorial,fibonacci,flatten,unique,groupBy,deepClone};
