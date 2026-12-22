/* PintuVerse - Intro: start and close flow */
(()=>{const s=document.getElementById('fsx'),d=document.documentElement,canFs=!!(d.requestFullscreen||d.webkitRequestFullscreen||d.msRequestFullscreen),isFs=()=>document.fullscreenElement||document.webkitFullscreenElement||matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches;
let fails=0,opened=false;
const want=()=>{if(!canFs||isFs()||fails>=4)return;try{window.__fs().then(()=>{if(!isFs())fails++}).catch(()=>{fails++})}catch(e){fails++}};
['fullscreenchange','webkitfullscreenchange'].forEach(ev=>document.addEventListener(ev,()=>{fails=0}));
if(!canFs)document.getElementById('fsh').style.display='block';
const close=()=>{if(opened)return;opened=true;s.classList.add('out');setTimeout(()=>s.remove(),520);['pointerup','keydown'].forEach(ev=>addEventListener(ev,e=>{if(ev==='keydown'&&e.key==='Escape')return;want()},true))};
const start=()=>{want();close()};
s.addEventListener('click',start);
addEventListener('keydown',e=>{if(!opened&&(e.key==='Enter'||e.key===' ')){e.preventDefault();start()}});
setTimeout(()=>{s.classList.add('ready');if(isFs())setTimeout(close,350)},2400);
})();
