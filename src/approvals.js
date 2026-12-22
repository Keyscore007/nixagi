class Approvals{constructor(){this.q=[];}request(what){const id=this.q.length+1;this.q.push({id,what,status:'pending'});return id;}decide(id,ok){const a=this.q.find(x=>x.id===id);if(a)a.status=ok?'approved':'rejected';return a;}}
module.exports={Approvals};
