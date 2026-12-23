module.exports=(req,res)=>res.status(403).json({error:'Public site is read-only. Tasks run via Founder GitHub Actions only.'});
