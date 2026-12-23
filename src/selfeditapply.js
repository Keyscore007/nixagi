// Self-edit apply step: model proposes ONE real code change as JSON
// {path, find, replace} or {path, content}. Path guard blocks safety surface.
// Never auto-merge, never live-deploy: workflow opens PR only.
const fs=require('fs'),path=require('path');
const PROTECTED=[/^\.github\//,/^api\//,/^supabase\//,/^scripts\/check-locks/,
  /(^|\/)(safety|killswitch|evals?|evalexec|hardeval|evalrecord|approvals?)\.js$/,
  /secret|credential|\.env/i,/^test\//];
function guardPath(p){
  const rel=String(p||'').replace(/\\/g,'/').replace(/^\.\//,'');
  if(!rel||rel.includes('..')||path.isAbsolute(rel)) return {ok:false,why:'bad path'};
  if(PROTECTED.some(r=>r.test(rel))) return {ok:false,why:`protected path: ${rel}`};
  if(!/^(src|docs|public)\//.test(rel)) return {ok:false,why:`outside allowed dirs: ${rel}`};
  return {ok:true,rel};
}
function applyEdit(root,edit){
  const g=guardPath(edit&&edit.path);
  if(!g.ok) return g;
  const file=path.join(root,g.rel);
  if(typeof edit.content==='string'){
    fs.mkdirSync(path.dirname(file),{recursive:true});
    fs.writeFileSync(file,edit.content);
    return {ok:true,rel:g.rel,mode:'write'};
  }
  if(typeof edit.find==='string'&&typeof edit.replace==='string'){
    if(!fs.existsSync(file)) return {ok:false,why:`missing file: ${g.rel}`};
    const s=fs.readFileSync(file,'utf8');
    if(!s.includes(edit.find)) return {ok:false,why:'find text not present (no blind edit)'};
    if(s.split(edit.find).length>2) return {ok:false,why:'find text not unique'};
    fs.writeFileSync(file,s.replace(edit.find,edit.replace));
    return {ok:true,rel:g.rel,mode:'patch'};
  }
  return {ok:false,why:'edit needs content or find+replace'};
}
function parseProposal(text){
  const m=String(text||'').match(/\{[\s\S]*\}/);
  if(!m) return null;
  try{const o=JSON.parse(m[0]);return o&&o.path?o:null;}catch(e){return null;}
}
module.exports={guardPath,applyEdit,parseProposal,PROTECTED};
