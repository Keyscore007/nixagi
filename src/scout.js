function eligible(m){return m.free&&!m.card&&m.tools&&m.context>=128000&&m.evalScore>=70;}
function rank(models){return models.filter(eligible).sort((a,b)=>b.evalScore-a.evalScore);}
module.exports={eligible,rank};
