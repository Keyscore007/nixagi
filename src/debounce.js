function debounce(fn,ms){let t;const w=(...a)=>{clearTimeout(t);t=setTimeout(()=>fn(...a),ms);};w.cancel=()=>clearTimeout(t);return w;}
module.exports={debounce};
