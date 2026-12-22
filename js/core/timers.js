/* PintuVerse - Core: pause-aware timers */
const PVT=(()=>{const si=window.setInterval.bind(window),ci=window.clearInterval.bind(window),M=new Map();let n=1e6,paused=false;
 window.setInterval=(fn,ms,...a)=>{const v=n++;M.set(v,{fn,ms,a,r:paused?0:si(fn,ms,...a)});return v};
 window.clearInterval=v=>{const e=M.get(v);if(e){e.r&&ci(e.r);M.delete(v)}else ci(v)};
 return{get paused(){return paused},pause(){paused=true;M.forEach(e=>{if(e.r){ci(e.r);e.r=0}})},resume(){paused=false;M.forEach(e=>{if(!e.r)e.r=si(e.fn,e.ms,...e.a)})}}})();
