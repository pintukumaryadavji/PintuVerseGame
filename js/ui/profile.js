/* PintuVerse - UI: profile and player statistics */
function useCount(v,ms=1000){const[n,setN]=useState(0);useEffect(()=>{if(!v||matchMedia('(prefers-reduced-motion:reduce)').matches){setN(v||0);return}let r,t0;const f=t=>{t0=t0??t;const q=Math.min(1,(t-t0)/ms);setN(Math.round(v*(1-Math.pow(1-q,3))));if(q<1)r=requestAnimationFrame(f)};r=requestAnimationFrame(f);return()=>cancelAnimationFrame(r)},[v]);return n}
function Stat({ic,k,v,suf}){const n=useCount(v);return html`<div class="pfx-st"><em>${ic}</em><span>${k}</span><b>${n.toLocaleString()}${suf||''}</b></div>`}
function Embers(){const cv=useRef(null);useEffect(()=>{const c=cv.current;if(!c||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const x=c.getContext('2d');let W,H,id=0,on=true;const R=()=>{const d=Math.min(2,devicePixelRatio||1);W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0)};R();const mk=i=>({x:Math.random()*W,y:i?Math.random()*H:H+4,r:.6+Math.random()*1.8,vy:.25+Math.random()*.7,vx:(Math.random()-.5)*.3,p:Math.random()*6,a:.35+Math.random()*.6});const P=Array.from({length:Math.max(16,Math.round(W/24))},()=>mk(1));const T=()=>{id=0;if(!on)return;x.clearRect(0,0,W,H);x.globalCompositeOperation='lighter';for(const q of P){q.y-=q.vy;q.p+=.04;q.x+=q.vx+Math.sin(q.p)*.25;if(q.y<-4)Object.assign(q,mk(0));x.beginPath();x.fillStyle='rgba(255,'+(110+q.r*32|0)+',40,'+(q.a*Math.min(1,q.y/H+.25)).toFixed(2)+')';x.shadowColor='rgba(255,120,30,.9)';x.shadowBlur=6;x.arc(q.x,q.y,q.r,0,6.283);x.fill()}id=requestAnimationFrame(T)};const io=new IntersectionObserver(e=>{on=e[0].isIntersecting;if(on&&!id)id=requestAnimationFrame(T)});io.observe(c);id=requestAnimationFrame(T);addEventListener('resize',R);return()=>{cancelAnimationFrame(id);io.disconnect();removeEventListener('resize',R)}},[]);return html`<canvas ref=${cv} class="pfx-emb" aria-hidden="true"/>`}
function Radar({me,rows=[]}){
 const gs=GAMES.filter(g=>(me.best?.[g.id]||0)>0).sort((a,b)=>me.best[b.id]-me.best[a.id]).slice(0,6);
 if(gs.length<3)return html`<p class="mute" style=${{marginTop:10}}>Play at least 3 different games to unlock your skill radar.</p>`;
 const cx=190,cy=135,R=84,n=gs.length,ang=i=>-Math.PI/2+i*2*Math.PI/n,pt=(i,k)=>[cx+Math.cos(ang(i))*R*k,cy+Math.sin(ang(i))*R*k],f=a=>a.map(v=>v.toFixed(1)).join(',');
 const vals=gs.map(g=>{const top=Math.max(me.best[g.id],...rows.map(r=>r.best?.[g.id]||0));return Math.max(.1,me.best[g.id]/top)});
 const poly=k=>gs.map((_,i)=>f(pt(i,k))).join(' '),dp=vals.map((v,i)=>f(pt(i,v))).join(' ');
 return html`<svg class="pfx-radar" viewBox="0 0 380 270" role="img" aria-label="Skill radar">
  <defs><linearGradient id="rdg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#facc15"/><stop offset="1" stopColor="#ec4899"/></linearGradient></defs>
  ${[.33,.66,1].map(k=>html`<polygon key=${k} points=${poly(k)} fill="none" stroke="rgba(255,255,255,.16)"/>`)}
  ${gs.map((g,i)=>{const[a,b]=pt(i,1);return html`<line key=${g.id} x1=${cx} y1=${cy} x2=${a} y2=${b} stroke="rgba(255,255,255,.12)"/>`})}
  <g class="poly"><polygon points=${dp} fill="url(#rdg)" fillOpacity=".38" stroke="url(#rdg)" strokeWidth="2.5" strokeLinejoin="round"/>${vals.map((v,i)=>{const[a,b]=pt(i,v);return html`<circle key=${i} cx=${a} cy=${b} r="4" fill="#fff"/>`})}</g>
  ${gs.map((g,i)=>{const[a,b]=pt(i,1.2),c=Math.cos(ang(i));return html`<text key=${g.id} x=${a} y=${b} textAnchor=${c>.3?'start':c<-.3?'end':'middle'} dominantBaseline="middle" fontSize="11.5" fill="currentColor" opacity=".9">${g.name.length>13?g.name.slice(0,12)+'…':g.name}</text>`})}</svg>`}
async function shareCard(me,dn,L,rk,xp,lo,hi){
 const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),FN='system-ui,sans-serif';
 const rr=(a,b,w,h,r)=>{x.beginPath();x.roundRect?x.roundRect(a,b,w,h,r):x.rect(a,b,w,h)};
 let g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#1a0a10');g.addColorStop(.55,'#2b0d12');g.addColorStop(1,'#07040a');x.fillStyle=g;x.fillRect(0,0,W,H);
 g=x.createRadialGradient(W*.82,H*.1,10,W*.82,H*.1,760);g.addColorStop(0,'rgba(255,110,30,.6)');g.addColorStop(1,'rgba(255,110,30,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
 for(let i=0;i<80;i++){x.fillStyle='rgba(255,'+(120+Math.random()*80|0)+',40,'+(Math.random()*.6).toFixed(2)+')';x.beginPath();x.arc(Math.random()*W,Math.random()*H,Math.random()*3+.6,0,7);x.fill()}
 rr(40,40,W-80,H-80,48);x.strokeStyle='rgba(255,170,80,.35)';x.lineWidth=3;x.stroke();
 const cx=W/2,cy=330,r=170;
 x.save();x.beginPath();x.arc(cx,cy,r,0,7);x.clip();
 if((me.av||0)===0){const im=new Image();im.src=IMG_BOY;await im.decode();x.drawImage(im,cx-r,cy-r,r*2,r*2)}else{x.fillStyle='#1b1030';x.fillRect(cx-r,cy-r,r*2,r*2);x.font='190px '+FN;x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.fillText(AV[me.av],cx,cy+10)}
 x.restore();x.lineWidth=9;x.strokeStyle='#fff';x.beginPath();x.arc(cx,cy,r,0,7);x.stroke();
 x.textAlign='center';x.textBaseline='alphabetic';x.fillStyle='#fff';
 let fs=84;x.font='900 '+fs+'px '+FN;while(x.measureText(dn).width>W-160&&fs>36){fs-=4;x.font='900 '+fs+'px '+FN}
 x.fillText(dn,cx,610);
 x.font='500 34px '+FN;x.fillStyle='rgba(255,255,255,.7)';x.fillText('@'+me.name+'  ·  Level '+L,cx,664);
 const lab=rk.toUpperCase();x.font='800 32px '+FN;const tw=x.measureText(lab).width+64;
 g=x.createLinearGradient(cx-tw/2,0,cx+tw/2,0);g.addColorStop(0,'#facc15');g.addColorStop(1,'#ec4899');rr(cx-tw/2,696,tw,60,30);x.fillStyle=g;x.fill();x.fillStyle='#1a1200';x.fillText(lab,cx,738);
 const bx=140,bw=W-280,q=Math.max(0,Math.min(1,(xp-lo)/(hi-lo)));
 rr(bx,810,bw,22,11);x.fillStyle='rgba(255,255,255,.15)';x.fill();
 if(q>0){g=x.createLinearGradient(bx,0,bx+bw,0);g.addColorStop(0,'#facc15');g.addColorStop(1,'#ec4899');rr(bx,810,Math.max(22,bw*q),22,11);x.fillStyle=g;x.fill()}
 x.font='500 28px '+FN;x.fillStyle='rgba(255,255,255,.7)';x.fillText((xp-lo)+' / '+(hi-lo)+' XP to next level',cx,872);
 [['Points',me.total||0],['Coins',me.coins||0],['Games played',me.plays||0],['Streak',(me.streak||0)+' days']].forEach(([k,v],i)=>{const tx=100+(i%2)*470,ty=930+Math.floor(i/2)*160;rr(tx,ty,410,140,28);x.fillStyle='rgba(255,255,255,.08)';x.fill();x.strokeStyle='rgba(255,170,80,.3)';x.lineWidth=2;x.stroke();x.textAlign='left';x.fillStyle='rgba(255,255,255,.65)';x.font='500 28px '+FN;x.fillText(k,tx+30,ty+48);x.fillStyle='#fff';x.font='900 56px '+FN;x.fillText(String(v),tx+30,ty+112)});
 x.textAlign='center';x.font='800 30px '+FN;x.fillStyle='rgba(255,255,255,.55)';x.fillText('PINTUVERSE · GAME HUB',cx,1290);
 const b=await new Promise(r=>c.toBlob(r,'image/png')),fl=new File([b],'pintuverse-profile.png',{type:'image/png'});
 if(navigator.canShare&&navigator.canShare({files:[fl]})){try{await navigator.share({files:[fl],title:'My PintuVerse profile'})}catch(e){}}
 else{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='pintuverse-profile.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}}
function ProfileHero({me,dn,full,owner,pos=-1,tot=0,onOpen,onEdit}){
 const xp=me.xp??me.total??0,L=lvlOf(xp),lo=60*(L-1)*(L-1),hi=60*L*L,pct=Math.max(0,Math.min(100,Math.round((xp-lo)/(hi-lo)*100))),rk=rank(L),rf=useRef(null),[bz,setBz]=useState(false),[w,setW]=useState(0);
 useEffect(()=>{const t=setTimeout(()=>setW(pct),120);return()=>clearTimeout(t)},[pct]);
 const st=[['🏆','Points',me.total||0,''],['🪙','Coins',me.coins||0,''],['🎮','Games played',me.plays||0,''],['🔥','Streak',me.streak||0,' days'],['⚔️','Challenges won',me.chWins||0,'']],list=full?st:st.slice(0,3);
 const mv=e=>{if(e.pointerType==='touch'||!rf.current)return;const el=rf.current,r=el.getBoundingClientRect(),a=(e.clientX-r.left)/r.width,b=(e.clientY-r.top)/r.height;el.style.setProperty('--rx',((.5-b)*5).toFixed(2)+'deg');el.style.setProperty('--ry',((a-.5)*7).toFixed(2)+'deg');el.style.setProperty('--gx',(a*100)+'%');el.style.setProperty('--gy',(b*100)+'%')};
 const lv=()=>{const el=rf.current;if(el){el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg')}};
 const share=async()=>{setBz(true);try{await shareCard(me,dn,L,rk,xp,lo,hi)}catch(e){}setBz(false)};
 return html`<div ref=${rf} class=${'pfx'+(full?' full':'')} onPointerMove=${mv} onPointerLeave=${lv}>
  <div class="pfx-cover"><${Embers}/></div>
  <div class="pfx-body">
   <div class="pfx-ring"><${Av} u=${me} size=${104}/><span class="pfx-lv" title=${'Level '+L}>${L}</span></div>
   <div class="pfx-info">
    <div class="pfx-nr"><div class="pfx-name">${dn}</div>${owner&&html`<span class="pfx-own">✔ Founder</span>`}</div>
    <div class="pfx-sub"><span>@${me.name}</span><span class="pfx-rank">${rk}</span><span>Level ${L}</span>${full&&pos>=0&&html`<span class="pfx-pos">🏅 #${pos+1} of ${tot}</span>`}</div>
    <div class="pfx-xp" role="progressbar" aria-valuenow=${pct} aria-valuemin="0" aria-valuemax="100"><i style=${{width:w+'%'}}></i></div>
    <div class="pfx-xpl"><span>${xp-lo} / ${hi-lo} XP</span><span>${hi-xp} XP to Level ${L+1}</span></div>
   </div>
   <div class="pfx-act">${full?[html`<button key="e" class="pri" onClick=${onEdit}>Edit profile</button>`,html`<button key="s" class="pfx-ghost" onClick=${share} disabled=${bz}>${bz?'Creating…':'⤴ Share card'}</button>`]:html`<button class="pri" onClick=${onOpen}>View profile</button>`}</div>
  </div>
  <div class="pfx-stats">${list.map(([ic,k,v,suf])=>html`<${Stat} key=${k} ic=${ic} k=${k} v=${v} suf=${suf}/>`)}</div></div>`}
function ProfileMini({me,dn,owner,onOpen}){return html`<${ProfileHero} me=${me} dn=${dn} owner=${owner} onOpen=${onOpen}/>`}
