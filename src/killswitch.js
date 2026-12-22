let stopped=false;
module.exports={stop(){stopped=true;},resume(){stopped=false;},isStopped(){return stopped;},guard(fn){if(stopped)throw new Error('kill switch on');return fn();}};
