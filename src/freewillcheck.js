// Free Will gate checks (pure, testable): idle wake, kill switch, usage cap,
// powerful-free model only (no weaker downgrade, e.g. nano models rejected).
function shouldWake(lastUsedAt,now=Date.now(),idleHours=4.5){
  if(!lastUsedAt) return false; // unknown last use -> do not wake blindly
  return now-lastUsedAt>=idleHours*3600*1000;
}
const WEAK=/nano|mini|small|tiny|flash-lite|8b|7b|3b|1b/i;
function modelAllowed(model){return !!model&&!WEAK.test(model);}
function gate({lastUsedAt,now=Date.now(),killSwitch=false,usedToday=0,capPerDay=null,model}={}){
  if(killSwitch) return {run:false,why:'kill switch ON'};
  if(!shouldWake(lastUsedAt,now)) return {run:false,why:'user active / idle <4.5h'};
  if(capPerDay==null) return {run:false,why:'usage cap not set by Founder'};
  if(usedToday>=capPerDay) return {run:false,why:'daily usage cap reached'};
  if(!modelAllowed(model)) return {run:false,why:`weak model rejected: ${model||'none'}`};
  return {run:true,why:'idle, cap ok, powerful-free model'};
}
function journalRow(title,body,kind='practice'){
  return {title:String(title).slice(0,200),body:String(body||''),kind,gallery_status:'playground'};
}
module.exports={shouldWake,modelAllowed,gate,journalRow};
