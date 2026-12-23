const fs=require('fs'),path=require('path');
module.exports=async(req,res)=>{
 let modules='Not measured',tests='Not measured';
 try{modules=fs.readdirSync(path.join(process.cwd(),'src')).filter(f=>f.endsWith('.js')).length}catch(e){}
 try{tests=(fs.readFileSync(path.join(process.cwd(),'test/mvp.test.js'),'utf8').match(/test\(/g)||[]).length}catch(e){}
 res.json({ok:true,readOnly:true,modules,tests,level:'Not measured',brains:'Not measured',updatedAt:new Date().toISOString(),
  definitions:{Ready:'key configured and health check succeeded recently',PASS:'eval or health check passed in recorded run'}});
};
