function pipeline(kind){return[kind+'-prompt','generate','review','approval','deliver'];}
module.exports={pipeline};
