function rank(skills){return [...skills].sort((a,b)=>(b.score/b.cost)-(a.score/a.cost));}
function top(skills,job){return rank(skills.filter(s=>s.job===job))[0]||null;}
function safe(s){return s.licenseOk&&s.sandboxPass&&s.free;}
module.exports={rank,top,safe};
