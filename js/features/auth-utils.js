/* PintuVerse - Feature: login PIN, captcha and account helpers */
const PIN_K=n=>'pv_pin_'+n.toLowerCase();
function pinHash(n,pw){let a=0xdeadbeef,b=0x41c6ce57;const t='pv|'+n.toLowerCase()+'|'+pw+'|v1';for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^(a>>>16),2246822507)^Math.imul(b^(b>>>13),3266489909);b=Math.imul(b^(b>>>16),2246822507)^Math.imul(a^(a>>>13),3266489909);return(4294967296*(2097151&b)+(a>>>0)).toString(16)}
const CAP_CH='ABCDEFGHJKMNPQRSTUVWXYZ23456789',mkCap=()=>Array.from({length:5},()=>CAP_CH[Math.random()*CAP_CH.length|0]).join('');
function findAcct(n){const k=n.toLowerCase();try{const o=JSON.parse(localStorage.getItem('pv_u_'+k)||'null');if(o)return o.name||n;const l=JSON.parse(localStorage.getItem('pv_me')||'null');if(l&&(l.name||'').toLowerCase()===k)return l.name}catch(e){}return null}
function drawCap(c,code){const d=Math.min(2,devicePixelRatio||1),W=150,H=52;c.width=W*d;c.height=H*d;const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);
 const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#2a1a6e');g.addColorStop(1,'#4a1456');x.fillStyle=g;x.fillRect(0,0,W,H);
 for(let i=0;i<7;i++){x.strokeStyle='hsla('+(Math.random()*360|0)+',80%,70%,.55)';x.lineWidth=1+Math.random()*1.5;x.beginPath();x.moveTo(Math.random()*W,Math.random()*H);x.bezierCurveTo(Math.random()*W,Math.random()*H,Math.random()*W,Math.random()*H,Math.random()*W,Math.random()*H);x.stroke()}
 for(let i=0;i<40;i++){x.fillStyle='rgba(255,255,255,'+(Math.random()*.5).toFixed(2)+')';x.fillRect(Math.random()*W,Math.random()*H,2,2)}
 x.textBaseline='middle';x.textAlign='center';
 [...code].forEach((ch,i)=>{x.save();x.translate(20+i*27+(Math.random()*6-3),H/2+(Math.random()*8-4));x.rotate((Math.random()-.5)*.6);x.font='900 '+(28+(Math.random()*6|0))+'px "Arial Black",system-ui,sans-serif';x.fillStyle='hsl('+(Math.random()*360|0)+',85%,78%)';x.strokeStyle='rgba(0,0,0,.5)';x.lineWidth=2;x.strokeText(ch,0,0);x.fillText(ch,0,0);x.restore()});
 for(let i=0;i<3;i++){x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=1.2;x.beginPath();x.moveTo(0,Math.random()*H);x.lineTo(W,Math.random()*H);x.stroke()}}
