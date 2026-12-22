const locks=['secrets','permissions','sandbox','evals','data-deletion','live-deploy','spending','posting'];
function allowed(action){return !locks.includes(action);}
module.exports={locks,allowed};
