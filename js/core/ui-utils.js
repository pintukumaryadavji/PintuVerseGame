/* PintuVerse - Core: shared UI utilities */
const sfxClick=e=>{if(e.target.closest&&e.target.closest('button'))SFX.click()};
const fmt=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const enterFS=()=>{try{const e=document.documentElement,f=e.requestFullscreen||e.webkitRequestFullscreen;if(f&&!document.fullscreenElement&&!document.webkitFullscreenElement){const r=f.call(e);r&&r.catch&&r.catch(()=>{})}}catch(_){}},exitFS=()=>{try{if(document.fullscreenElement||document.webkitFullscreenElement){const r=(document.exitFullscreen||document.webkitExitFullscreen).call(document);r&&r.catch&&r.catch(()=>{})}}catch(_){}};
