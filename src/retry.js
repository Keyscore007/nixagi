async function retry(fn,times,delay=100){for(let i=0;;i++){try{return await fn();}catch(e){if(i>=times)throw e;await new Promise(r=>setTimeout(r,delay*2**i));}}}
module.exports={retry};
