/* PintuVerse - Core: fullscreen state helpers */
const FS={on:false},WON={v:false};
const enterFs=()=>{try{window.__fs().then(()=>{FS.on=true}).catch(()=>{})}catch(e){}};
const exitFs=()=>{};
const toggleFs=()=>{try{if(document.fullscreenElement){FS.on=false;document.exitFullscreen()}else{const p=document.documentElement.requestFullscreen({navigationUI:'hide'});p&&p.catch&&p.catch(()=>{})}}catch(e){}};
