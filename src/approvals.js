class Approvals{constructor(){this.q=[];}request(what){const id=this.q.length+1;this.q.push({id,what,status:'pending'});return id;}decide(id,ok){const a=this.q.find(x=>x.id===id);if(a)a.status=ok?'approved':'rejected';return a;}}
module.exports={Approvals};
class ApprovalGate{constructor(){this.approvals=new Approvals();}
 request(what){return this.approvals.request(what);}
 decide(id,ok){return this.approvals.decide(id,ok);}
 guard(what,approved=false){if(!approved)throw new Error('approval required: '+what);return true;}}
module.exports.ApprovalGate=ApprovalGate;
