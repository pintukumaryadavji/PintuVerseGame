/* PintuVerse - UI: game shell, picker and result screens */
function XmasPlay({paused,lite}){
 const bkA=useRef(),bkB=useRef(),fx=useRef(),box=useRef(),[w,setW]=useState(innerWidth),[h,setH]=useState(innerHeight),[by,setBy]=useState(0),[off,setOff]=useState(XM_OFF.v),[intro,setIntro]=useState(!lite),[gf,setGf]=useState([]),[sl,setSl]=useState(0),[sh,setSh]=useState(0),[ban,setBan]=useState(null),[got,setGot]=useState(0),[cnt,setCnt]=useState(0),[fl,setFl]=useState([]),[st,setSt]=useState(0),pr=useRef({storm:0,paused:false,id:0,n:0,burst:null,off:XM_OFF.v});
 pr.current.paused=paused;pr.current.storm=st;pr.current.off=off;
 useEffect(()=>{if(!lite){XM_BONUS.v=0;XM_BONUS.last=0}},[]);
 useEffect(()=>{const f=()=>{setW(innerWidth);setH(innerHeight);const b=document.querySelector('.fs .fsbar');setBy(b?Math.max(0,Math.round(b.getBoundingClientRect().bottom)):0)};f();addEventListener('resize',f);const i=setInterval(f,1500);return()=>{removeEventListener('resize',f);clearInterval(i)}},[]);
 /* lens bokeh (drawn once, twinkles through CSS) */
 useEffect(()=>{const cs=[bkA.current,bkB.current];if(cs.some(c=>!c))return;const X=cs.map(c=>{c.width=w;c.height=h;const q=c.getContext('2d');q.clearRect(0,0,w,h);q.globalCompositeOperation='lighter';return q});
  let sd=5;const rnd=()=>(sd=sd*16807%2147483647)/2147483647,PAL=['255,200,100','255,214,140','255,244,214','255,200,100','255,170,90','255,244,214','255,214,140'];
  const nb=Math.min(30,Math.round(w*h/22000));
  for(let i=0;i<nb;i++){const e=rnd(),r=14+rnd()*34,c2=X[i%2],col=PAL[rnd()*7|0],a=.07+rnd()*.07;let bx,by2;if(e<.4){bx=rnd()*w*.14;by2=rnd()*h}else if(e<.8){bx=w-rnd()*w*.14;by2=rnd()*h}else{bx=rnd()*w;by2=rnd()*h*.1}
   const g=c2.createRadialGradient(bx,by2,0,bx,by2,r);g.addColorStop(0,`rgba(${col},${a*.55})`);g.addColorStop(.72,`rgba(${col},${a*.8})`);g.addColorStop(.93,`rgba(${col},${a*1.9})`);g.addColorStop(1,`rgba(${col},0)`);c2.fillStyle=g;c2.beginPath();c2.arc(bx,by2,r,0,6.283);c2.fill()}},[w,h]);
 /* snow + fireworks (sprite based) */
 useEffect(()=>{const c=fx.current;if(!c)return;const x=c.getContext('2d'),spr=document.createElement('canvas');spr.width=spr.height=32;{const sc=spr.getContext('2d'),g=sc.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.45,'rgba(238,246,255,.55)');g.addColorStop(1,'rgba(235,243,255,0)');sc.fillStyle=g;sc.fillRect(0,0,32,32)}
  let W=1,H=1,id,last=performance.now(),wind=0,sp=[];
  const R=()=>{const d=Math.min(1.5,devicePixelRatio||1);W=c.clientWidth||innerWidth;H=c.clientHeight||innerHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0)};R();
  const ro=window.ResizeObserver?new ResizeObserver(R):null;ro&&ro.observe(c);addEventListener('resize',R);
  const rm=matchMedia('(prefers-reduced-motion:reduce)').matches,N=rm?0:Math.min(lite?60:100,Math.round(innerWidth/12)),E=rm||lite?0:60,mk=(i,e)=>{const z=Math.random();return{x:Math.random()*W,y:i?Math.random()*H:-12,z,r:.5+z*z*4,v:18+z*70,p:Math.random()*6.28,s:.4+Math.random(),e}},P=Array.from({length:N+E},(_,i)=>mk(1,i>=N));
  const CS=['255,226,140','255,120,130','255,255,255'],FW=[['255,90,100','255,210,120','255,255,255'],['110,255,170','255,255,160','120,200,255'],['255,150,210','255,220,120','190,150,255']];
  pr.current.burst=(bx,by2,n=26,fw)=>{const pal=fw?FW[Math.random()*3|0]:CS;for(let i=0;i<n;i++){const a=Math.random()*6.283,v=fw?90+Math.random()*230:60+Math.random()*220;sp.push({x:bx,y:by2,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(fw?0:60),l:1,dc:fw?.62:1.1,s:1+Math.random()*(fw?2:2.5),c:pal[i%3]})}};
  const f=t=>{id=requestAnimationFrame(f);if(document.hidden){last=t;return}const dt=Math.min(.05,(t-last)/1000);last=t;const S=pr.current.storm,run=!pr.current.paused,k=S?2.2:1;wind+=((S?100:Math.sin(t/4000)*28)-wind)*dt;x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);
   if(!pr.current.off){for(const p of P){if(p.e&&!S)continue;if(run){p.y+=p.v*k*dt;p.p+=dt*p.s;p.x+=(Math.sin(p.p)*14+wind*(.4+p.z))*dt}if(p.y>H+12)Object.assign(p,mk(0,p.e));if(p.x>W+12)p.x=-12;if(p.x<-12)p.x=W+12;const rr=p.r*(p.z>.75?2.6:1.6);x.globalAlpha=(.28+p.z*.55)*(p.z>.75?.5:1);x.drawImage(spr,p.x-rr,p.y-rr,rr*2,rr*2)}x.globalAlpha=1}
   if(sp.length){x.globalCompositeOperation='lighter';sp=sp.filter(q=>q.l>0);for(const q of sp){q.l-=dt*q.dc;q.vy+=(q.dc<1?150:260)*dt;q.vx*=.992;q.x+=q.vx*dt;q.y+=q.vy*dt;const g=x.createRadialGradient(q.x,q.y,0,q.x,q.y,q.s*3);g.addColorStop(0,`rgba(${q.c},${Math.max(0,q.l)})`);g.addColorStop(1,'rgba(255,190,80,0)');x.fillStyle=g;x.beginPath();x.arc(q.x,q.y,q.s*3,0,6.283);x.fill()}}};
  id=requestAnimationFrame(f);return()=>{cancelAnimationFrame(id);ro&&ro.disconnect();removeEventListener('resize',R)}},[]);
 /* events */
 useEffect(()=>{if(lite)return;let al=1;const tm=[],T=(fn,ms)=>{tm.push(setTimeout(()=>{if(al)fn()},ms))};
  const drop=()=>{const id=++pr.current.id;setGf(a=>a.length>5?a:[...a,{id,x:8+Math.random()*78,d:7+Math.random()*3,k:Math.random()*5|0,v:'RNP'[Math.random()*3|0]}]);T(()=>setGf(a=>a.filter(g=>g.id!==id)),11000)};
  const bn=(i,t,s)=>{setBan({i,t,s,k:Math.random()});T(()=>setBan(null),4200)};
  const storm=()=>{bn('🎆','Sparkle Storm!','New Year sparkles are raining. Tap them for coins!');setSt(1);for(let i=0;i<5;i++)T(drop,1200+i*2400);T(()=>setSt(0),13000)};
  const sleigh=()=>{bn('🚀','New Year Rocket!','Tap the rocket for +50 coins');setSl(Math.random()+.1);T(()=>setSl(0),10500)};
  const sweet=()=>{bn('✨','Sparkle Drop','Catch the sparkle before it falls');drop()};
  const star=()=>{bn('⭐','Shooting star!','Tap it fast for +30 coins');setSh(Math.random()+.1);T(()=>setSh(0),1900)};
  const run=()=>{const r=Math.random();r<.4?sweet():r<.62?storm():r<.82?sleigh():star()};
  const loop=()=>T(()=>{if(!pr.current.paused&&!pr.current.off)run();loop()},20000+Math.random()*12000);
    T(()=>setIntro(false),3600);T(()=>{if(!pr.current.paused&&!pr.current.off)sweet()},8000);loop();return()=>{al=0;tm.forEach(clearTimeout)}},[]);
 const pay=(amt,e)=>{const r=box.current.getBoundingClientRect(),X=e.clientX-r.left,Y=e.clientY-r.top;XM_BONUS.v+=amt;setGot(g=>g+amt);xmDing();pr.current.burst&&pr.current.burst(X,Y);const id=++pr.current.id;setFl(a=>[...a,{id,amt,x:X,y:Y}]);setTimeout(()=>setFl(a=>a.filter(f=>f.id!==id)),1500);
  const n=++pr.current.n;setCnt(n);if(n%5===0)setTimeout(()=>{XM_BONUS.v+=100;setGot(g=>g+100);xmDing();const B=pr.current.burst;if(B)[[.3,.3],[.7,.25],[.5,.45]].forEach(([a,b2],i)=>setTimeout(()=>B(r.width*a,r.height*b2,70,1),i*260));setBan({i:'🎉',t:'Midnight Mega Bonus!',s:'+100 coins for 5 sparkle pickups',k:Math.random()});setTimeout(()=>setBan(null),4200)},350)};
 const tap=(e,fn)=>{e.stopPropagation();e.preventDefault();fn()};
  return html`<div class=${'xmp'+(off?' off':'')+(lite?' lite':'')} ref=${box} style=${{'--by':by+'px'}} aria-hidden="true">
  <div dangerouslySetInnerHTML=${{__html:XM_DEFS}} style=${{position:'absolute',width:0,height:0}}></div>
  <div class="xmp-vig"></div><canvas class="xmp-bk a" ref=${bkA}></canvas><canvas class="xmp-bk b" ref=${bkB}></canvas><canvas class="xmp-fx" ref=${fx}></canvas>
  <${XLights} w=${w}/>
  ${lite||off?null:gf.map(g=>html`<div key=${g.id} class="xmp-gift" style=${{left:g.x+'%','--d':g.d+'s'}} onPointerDown=${e=>tap(e,()=>{setGf(a=>a.filter(q=>q.id!==g.id));pay([20,25,30,40,60][Math.random()*5|0],e)})} dangerouslySetInnerHTML=${{__html:xmCandy(g.k,g.v)}}></div>`)}
  ${!lite&&!off&&sl?html`<div key=${sl} class="xmp-sl" onPointerDown=${e=>tap(e,()=>{setSl(0);pay(50,e)})} dangerouslySetInnerHTML=${{__html:XM_SLEIGH}}></div>`:null}
  ${!lite&&!off&&sh?html`<div key=${sh} class="xmp-sh" onPointerDown=${e=>tap(e,()=>{setSh(0);pay(30,e)})}><i></i></div>`:null}
  ${fl.map(f=>html`<div key=${f.id} class="xmp-fl" style=${{left:f.x,top:f.y}}>+${f.amt}</div>`)}
  ${!lite&&!off&&intro&&!paused?html`<div class="xmp-intro"><div class="xi1">Happy New Year</div><div class="xi2">New Year Event is ON · catch sparkles for bonus coins</div></div>`:null}
  ${ban&&!off?html`<div key=${ban.k} class="xmp-ban"><b>${ban.i} ${ban.t}</b><span>${ban.s}</span></div>`:null}
  ${lite?null:html`<div class="xmp-hud"><button type="button" class="xmp-tg" title="New Year theme on/off" onPointerDown=${e=>tap(e,()=>{XM_OFF.v=!off;setOff(!off)})}>${off?'🎆 Off':'🎆 On'}</button>${off?null:html`<span>✨ <b>+${got}</b></span><span class="xmp-dots">${[0,1,2,3,4].map(i=>html`<i key=${i} class=${i<cnt%5?'on':''}></i>`)}</span>`}</div>`}</div>`}
function GameShell({g,lv,chm,me,howOn,Play,onEnd,onExit:onExit0,onRestart}){
 const onExit=()=>{exitFS();onExit0()},[paused,setPaused]=useState(false),[how,setHow]=useState(howOn&&g.id!=='rival'),HT=Math.min(15,Math.max(5,Math.ceil((HOW[g.id]||'').length/60))),[hl,setHl]=useState(HT),[snd,setSnd]=useState(SFX.on),[score,setScore]=useState(null),[tl,setTl]=useState(null),[el,setEl]=useState(0),[k,setK]=useState(1);
 const stage=useRef(),inner=useRef(),cv=React.useMemo(()=>({sc:setScore,tm:setTl,name:me.dn||me.name||'Player'}),[]);
 useEffect(()=>{(paused||how)?PVT.pause():PVT.resume()},[paused,how]);
 useEffect(()=>()=>PVT.resume(),[]);
 useEffect(()=>{const t=setInterval(()=>setEl(x=>x+1),1000);return()=>clearInterval(t)},[]);
 useEffect(()=>{let sec=0;const t=setInterval(()=>{if(!document.hidden&&!document.querySelector('.fsov'))PH.tick(me.name,g.id,++sec)},1000);return()=>clearInterval(t)},[]);
 useEffect(()=>{if(!how)return;const t=setTimeout(()=>{if(hl>1)setHl(hl-1);else setHow(false)},1000);return()=>clearTimeout(t)},[how,hl]);
 useEffect(()=>{const fit=()=>{const s=stage.current,i=inner.current;if(!s||!i)return;setK(Math.max(.4,Math.min(s.clientWidth/i.offsetWidth,s.clientHeight/i.offsetHeight,4)))};fit();const ro=new ResizeObserver(fit);ro.observe(stage.current);ro.observe(inner.current);return()=>ro.disconnect()},[]);
 useEffect(()=>{enterFS();let was=!!(document.fullscreenElement||document.webkitFullscreenElement);const fc=()=>{const on=!!(document.fullscreenElement||document.webkitFullscreenElement);if(on)was=true;else if(was){was=false;onExit0()}},ek=e=>{if(e.key==='Escape'&&!(document.fullscreenElement||document.webkitFullscreenElement))onExit0()};document.addEventListener('fullscreenchange',fc);document.addEventListener('webkitfullscreenchange',fc);window.addEventListener('keydown',ek);document.documentElement.classList.add('fsopen');return()=>{document.removeEventListener('fullscreenchange',fc);document.removeEventListener('webkitfullscreenchange',fc);window.removeEventListener('keydown',ek);document.documentElement.classList.remove('fsopen')}},[]);
 useEffect(()=>{const key=e=>{if((e.key==='p'||e.key==='P')&&!/INPUT|TEXTAREA/.test(e.target.tagName))setPaused(p=>!p)};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[]);
 return html`<${GC.Provider} value=${cv}><div class=${'fs'+(g.id==='ludo'?' wood':'')+((g.id==='memory'||g.id==='moto')?' cricket':'')+((g.id==='rival'||g.id==='snake'||g.id==='flappy'||g.id==='fruit'||g.id==='breakout'||g.id==='ttt')?' racer':'')+(g.id==='ttt'?' ttfull':'')} onClickCapture=${sfxClick}>
  <div class="fsbar"><div class="fsname"><b>${g.name}</b><span>${LV[lv].l}${chm?' · Challenge':''}</span></div>
   <div class="fsstat"><span class="st">Score <b>${score??'–'}</b></span><span class="st">${tl!=null?'Time':'Elapsed'} <b>${tl!=null?tl+'s':fmt(el)}</b></span><span class="st"><i class="coin"></i> <b>${me.coins||0}</b></span></div>
   <div class="fsbtn"><button aria-label="Pause" onClick=${()=>setPaused(true)}>⏸</button><button aria-label="Sound" onClick=${()=>{SFX.set(!snd);setSnd(!snd)}}>${snd?'🔊':'🔇'}</button><button aria-label="Restart" onClick=${onRestart}>↻</button><button class="fsx" aria-label="Exit" onClick=${onExit}>✕</button></div></div>
  <div class="fsstage" ref=${stage}><div class=${'fsin'+((g.id==='memory'||g.id==='moto'||g.id==='rival'||g.id==='snake'||g.id==='flappy'||g.id==='fruit'||g.id==='breakout'||g.id==='chess'||g.id==='guess'||g.id==='math'||g.id==='ttt')?' full':'')} ref=${inner} style=${(g.id==='memory'||g.id==='moto'||g.id==='rival'||g.id==='snake'||g.id==='flappy'||g.id==='fruit'||g.id==='breakout'||g.id==='ttt')?{}:{transform:`translate(-50%,-50%) scale(${k})`}}><${Play} lv=${lv} onEnd=${onEnd}/></div></div>
  
  ${how&&html`<div class="fsov"><div class="fsbox"><h2>How to Play</h2><p>${HOW[g.id]||'Follow the on-screen instructions.'}</p><div class="hbar"><i style=${{width:(hl/HT*100)+'%'}}></i></div><button class="pri" onClick=${()=>setHow(false)}>Start now (${hl})</button></div></div>`}
  ${paused&&html`<div class="fsov"><div class="fsbox"><h2>Paused</h2><div class="stack"><button class="pri" onClick=${()=>setPaused(false)}>Resume</button><button onClick=${onRestart}>Restart</button><button onClick=${onExit}>Exit</button></div></div></div>`}
 </div><//>`}
function Pick({g,duel,onStart,onClose}){return html`<div class="fs fsover" onClickCapture=${sfxClick}><${XmasPlay} lite=${1}/><button class="fsx abs" aria-label="Close" onClick=${onClose}>✕</button><div class="fsbox wide"><div class="art" style=${{marginBottom:12}} dangerouslySetInnerHTML=${{__html:ART[g.id]}}></div><h2>${g.name}</h2><div class="mute">Choose a level · harder level = bigger points multiplier</div>${duel&&duel.g===g.id&&html`<p><b>Duel:</b> beat ${duel.n}'s best of ${duel.t} pts for 50 bonus coins!</p>`}<div class="lv">${Object.entries(LV).filter(([k])=>k!=='legend'||g.id==='memory').map(([k,v])=>html`<button key=${k} onClick=${()=>{enterFS();onStart(k)}}><b>${v.l}</b><span class="mute">Points ×${v.m}</span></button>`)}</div></div></div>`}
function Over({res,me,onAgain,onLevel,onHome:oh0}){
 const onHome=()=>{exitFS();oh0()},wr=useRef(WON.v),win=res.newBest||res.chWin||res.duelWin||wr.current,earned=res.earn+(res.bonus||0)+(res.chWin?100:0)+(res.duelWin?50:0),best=Math.max(me.best?.[res.game]||0,res.pts);
 useEffect(()=>{WON.v=false;win?SFX.win():SFX.over()},[]);
 return html`<div class="fs fsover" onClickCapture=${sfxClick}><${XmasPlay} lite=${1}/>${win&&html`<${Confetti}/>`}<button class="fsx abs" aria-label="Exit" onClick=${onHome}>✕</button>
 <div class="fsbox"><h2>${res.newBest?'New Best Score!':win?'You Win!':'Game Over'}</h2><div class="gscore">${res.pts}</div><div class="mute">${gname(res.game)} · ${LV[res.lv].l}</div>
 <div style=${{margin:'14px 0'}}><div class="orow"><span>Score</span><b>${res.pts}</b></div><div class="orow"><span>Best Score</span><b>${best}</b></div><div class="orow"><span>Coins Earned</span><b style=${{color:'#facc15'}}>+${earned}</b></div>${XM_BONUS.last>0&&html`<div class="orow"><span>🎆 New Year bonus (included)</span><b style=${{color:'#facc15'}}>+${XM_BONUS.last}</b></div>`}</div>
 <div class="hsl"><h4>🏆 Highest score · all games</h4><div class="hsg">${GAMES.map(x=>({x,v:x.id===res.game?best:(me.best?.[x.id]||0)})).sort((p,q)=>(q.x.id===res.game)-(p.x.id===res.game)||q.v-p.v).map(({x,v})=>{return html`<div key=${x.id} class=${'hsr'+(x.id===res.game?' cur':'')}><span>${x.ic} ${x.name}</span><b>${v||'–'}</b></div>`})}</div></div>
 ${res.chWin&&html`<p><b>Daily challenge complete! +100 coins</b></p>`}${res.duelWin&&html`<p><b>You beat ${res.duel.n}! +50 coins</b></p>`}${res.lvUp&&html`<p><b>Level Up! You are now Level ${res.lvUp}</b></p>`}
 <div class="stack"><button class="pri" onClick=${onAgain}>Play Again</button><button onClick=${onLevel}>Change level</button><button onClick=${onHome}>Home</button></div></div></div>`}
