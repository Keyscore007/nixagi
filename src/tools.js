const fs=require('fs'),path=require('path');
const PROTECTED=['docs/SAFETY_LOCKS.md','src/safety.js','evals/','test/','.github/workflows/','scripts/check-locks.sh'];
function guard(root,p){const full=path.resolve(root,p);if(!full.startsWith(path.resolve(root)))throw new Error('path escape blocked');
 const rel=path.relative(root,full).split(path.sep).join('/');
 if(PROTECTED.some(x=>rel===x||rel.startsWith(x)))throw new Error('safety lock: protected path '+rel);
 return full;}
module.exports={
 read:(root,p)=>fs.readFileSync(guard(root,p),'utf8'),
 write:(root,p,c)=>{const f=guard(root,p);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,c);return 'written '+p;},
 list:(root,p='.')=>fs.readdirSync(guard(root,p)),
 search:(root,q)=>{const hits=[];(function walk(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){
   if(e.name==='.git'||e.name==='node_modules')continue;const f=path.join(d,e.name);
   if(e.isDirectory())walk(f);else if(fs.readFileSync(f,'utf8').includes(q))hits.push(path.relative(root,f));}})(root);return hits;}
};
