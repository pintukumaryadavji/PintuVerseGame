/* PintuVerse - Game: Sky Flap */
function Flappy({lv,onEnd}){
 const wrap=useRef(),cv=useRef(),C=React.useContext(GC);
 useEffect(()=>{
  const el=wrap.current,c=cv.current,x=c.getContext('2d',{alpha:false});
  const D={easy:{g:305,v:285,sp:480},medium:{g:255,v:355,sp:440},hard:{g:215,v:435,sp:405}}[lv]||{g:255,v:355,sp:440};
  const H=720,GR=96,GY=H-GR,PW=104,CAPH=46,BR=22,GRAV=2300,FLAP=-745,VMAX=980,TAU=6.2832;
  let W=900,S=1,raf=0,last=0,tm=0,done=false,shake=0,flash=0,pop=0,endT=0,skK=1,thA=0,thB=0,lt=3,lvBn=0,lf=0,bolt=0;
  let BEST=0,BP=0,BL=1;const BK='pv_flappy_'+(lv||'medium');try{const j=JSON.parse(localStorage.getItem(BK)||'{}');BEST=j.s||0;BP=j.p||0;BL=j.l||1}catch(e){}
  const P={y:H*.45,v:0,rot:0,wing:0,mode:'ready',sc:0,pipes:[],dist:0,gx:0,pt:[],cl:[],trail:0,lastGt:260,lvl:1,lp:0,pp:0,pn:0,streak:0,mult:1,coins:0,sh:0,inv:0,ft:[],nb:0,fb:false};
  let sky,skyN,skyD,vig,L1,L2,L3,pb,pc,gnd,cloudS=[];
  const mk=(w,h)=>{const o=document.createElement('canvas');o.width=Math.max(1,Math.ceil(w));o.height=Math.max(1,Math.ceil(h));return o};
  const rr=(g,x0,y0,w,h,r)=>{g.beginPath();g.moveTo(x0+r,y0);g.arcTo(x0+w,y0,x0+w,y0+h,r);g.arcTo(x0+w,y0+h,x0,y0+h,r);g.arcTo(x0,y0+h,x0,y0,r);g.arcTo(x0,y0,x0+w,y0,r);g.closePath()};
  const PIPEC=[[0,'#0b5a2c'],[.12,'#1f9d4c'],[.3,'#58ea8a'],[.42,'#b9ffd0'],[.55,'#3fd070'],[.85,'#17863f'],[1,'#0a4f26']];
  let cap=2,vg=null,slow=0,nF=0,buzz=false;
  const build=()=>{
   const r=el.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,cap),cw=Math.max(240,r.width),ch=Math.max(240,r.height);
   c.width=Math.round(cw*dpr);c.height=Math.round(ch*dpr);S=c.height/H;W=c.width/S;
   vg=x.createRadialGradient(c.width/2,c.height*.45,c.height*.25,c.width/2,c.height/2,Math.hypot(c.width,c.height)*.6);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(8,4,30,.42)');
   x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
   let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
   let g,gr;
   sky=mk(c.width,c.height);g=sky.getContext('2d');g.scale(S,S);
   gr=g.createLinearGradient(0,0,0,GY);gr.addColorStop(0,'#1b1458');gr.addColorStop(.35,'#6a2f93');gr.addColorStop(.7,'#ee6a7a');gr.addColorStop(1,'#ffc46b');g.fillStyle=gr;g.fillRect(0,0,W,H);
   for(let i=0;i<70;i++){g.fillStyle='rgba(255,255,255,'+(.15+rnd()*.5)+')';g.beginPath();g.arc(rnd()*W,rnd()*GY*.42,.6+rnd()*1.3,0,TAU);g.fill()}
   const sx=W*.74,sy=GY-120;
   gr=g.createRadialGradient(sx,sy,10,sx,sy,260);gr.addColorStop(0,'rgba(255,240,190,.95)');gr.addColorStop(.18,'rgba(255,200,110,.55)');gr.addColorStop(1,'rgba(255,150,90,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);
   gr=g.createRadialGradient(sx-8,sy-8,4,sx,sy,56);gr.addColorStop(0,'#fffbe0');gr.addColorStop(1,'#ffb347');g.fillStyle=gr;g.beginPath();g.arc(sx,sy,54,0,TAU);g.fill();
   skyN=mk(c.width,c.height);g=skyN.getContext('2d');g.scale(S,S);
   gr=g.createLinearGradient(0,0,0,GY);gr.addColorStop(0,'#030720');gr.addColorStop(.6,'#0f1d63');gr.addColorStop(1,'#2a3c93');g.fillStyle=gr;g.fillRect(0,0,W,H);
   for(let i=0;i<160;i++){g.fillStyle='rgba(255,255,255,'+(.35+rnd()*.65)+')';g.beginPath();g.arc(rnd()*W,rnd()*GY*.8,.6+rnd()*1.6,0,TAU);g.fill()}
   const mx=W*.2,my=130;
   gr=g.createRadialGradient(mx,my,20,mx,my,170);gr.addColorStop(0,'rgba(190,210,255,.5)');gr.addColorStop(1,'rgba(190,210,255,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);
   g.fillStyle='#eef3ff';g.beginPath();g.arc(mx,my,46,0,TAU);g.fill();
   g.fillStyle='rgba(150,170,210,.45)';[[-14,-10,10],[12,8,13],[-6,20,7]].forEach(q=>{g.beginPath();g.arc(mx+q[0],my+q[1],q[2],0,TAU);g.fill()});
   skyD=mk(c.width,c.height);g=skyD.getContext('2d');g.scale(S,S);
   gr=g.createLinearGradient(0,0,0,GY);gr.addColorStop(0,'#1a62d8');gr.addColorStop(.55,'#4fb0ff');gr.addColorStop(1,'#d9f2ff');g.fillStyle=gr;g.fillRect(0,0,W,H);
   {const dx=W*.8,dy=120;gr=g.createRadialGradient(dx,dy,10,dx,dy,300);gr.addColorStop(0,'rgba(255,255,230,.95)');gr.addColorStop(.2,'rgba(255,245,190,.5)');gr.addColorStop(1,'rgba(255,240,180,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);g.fillStyle='#fffbe0';g.beginPath();g.arc(dx,dy,40,0,TAU);g.fill()}
   vig=mk(c.width,c.height);g=vig.getContext('2d');g.scale(S,S);
   gr=g.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,Math.max(W,H)*.72);gr.addColorStop(0,'rgba(0,0,30,0)');gr.addColorStop(1,'rgba(0,0,30,.45)');g.fillStyle=gr;g.fillRect(0,0,W,H);
   const ridge=(T,h,base,amp,fr,c1,c2,trees)=>{
    const o=mk(T*S,h*S),q=o.getContext('2d');q.scale(S,S);
    const yy=px=>{let y=base;for(let i=0;i<fr.length;i++)y+=amp[i]*Math.sin(px/T*TAU*fr[i]+i*1.9);return y};
    const gg=q.createLinearGradient(0,0,0,h);gg.addColorStop(0,c1);gg.addColorStop(1,c2);q.fillStyle=gg;q.beginPath();q.moveTo(0,h);
    for(let px=0;px<=T;px+=4)q.lineTo(px,yy(px));
    q.lineTo(T,h);q.closePath();q.fill();
    if(trees){q.fillStyle=c2;const n=Math.round(T/46);
     for(let i=0;i<n;i++){const px=i*T/n+(i*37%19),th=34+(i*53%31);
      [0,-T].forEach(o2=>{const bx=px+o2,by=yy(px%T)+4;q.beginPath();
       for(let k=0;k<3;k++){const w=15-k*3.5,y0=by-th*(k*.32),y1=by-th*(k*.32+.5);q.moveTo(bx-w,y0);q.lineTo(bx,y1);q.lineTo(bx+w,y0)}
       q.fill()})}}
    return o};
   L1=ridge(1500,400,190,[70,34,15],[2,5,11],'#6d3a9c','#2c1f63');
   L2=ridge(1300,290,170,[38,20,9],[3,7,15],'#46297f','#1d1650');
   L3=ridge(1100,210,130,[18,9],[4,9],'#2a2068','#0d0b30',true);
   pb=mk(PW*S,4);g=pb.getContext('2d');g.scale(S,S);gr=g.createLinearGradient(0,0,PW,0);PIPEC.forEach(s=>gr.addColorStop(s[0],s[1]));g.fillStyle=gr;g.fillRect(0,0,PW,4);
   pc=mk((PW+16)*S,CAPH*S);g=pc.getContext('2d');g.scale(S,S);gr=g.createLinearGradient(0,0,PW+16,0);PIPEC.forEach(s=>gr.addColorStop(s[0],s[1]));
   rr(g,1.5,1.5,PW+13,CAPH-3,9);g.fillStyle=gr;g.fill();g.lineWidth=3;g.strokeStyle='#073d1d';g.stroke();
   gr=g.createLinearGradient(0,0,0,CAPH);gr.addColorStop(0,'rgba(255,255,255,.28)');gr.addColorStop(.5,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(0,0,0,.28)');
   rr(g,1.5,1.5,PW+13,CAPH-3,9);g.fillStyle=gr;g.fill();
   const TW=72;gnd=mk(TW*S,GR*S);g=gnd.getContext('2d');g.scale(S,S);
   gr=g.createLinearGradient(0,0,0,GR);gr.addColorStop(0,'#7be04f');gr.addColorStop(.17,'#3ea83c');gr.addColorStop(.18,'#d99a4a');gr.addColorStop(1,'#7b4a22');g.fillStyle=gr;g.fillRect(0,0,TW,GR);
   g.fillStyle='rgba(255,255,255,.16)';for(let i=-1;i<3;i++){g.beginPath();g.moveTo(i*TW/2+6,0);g.lineTo(i*TW/2+30,0);g.lineTo(i*TW/2+14,17);g.lineTo(i*TW/2-10,17);g.fill()}
   g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,17,TW,3);g.fillStyle='#a8f070';g.fillRect(0,0,TW,3);
   g.fillStyle='rgba(60,30,10,.35)';for(let i=0;i<6;i++){g.beginPath();g.arc(i*12+4,30+(i*17%50),2.2,0,TAU);g.fill()}
   cloudS=[0,1,2].map(k=>{const o=mk(260*S,110*S),q=o.getContext('2d');q.scale(S,S);
    [[60,70,38],[105,52,46],[155,60,42],[200,72,34],[130,78,40]].forEach((b,i)=>{const rx=b[0]+(k-1)*8,ry=b[1]+(i%2?-4:3)*(k-1),R=b[2],gg=q.createRadialGradient(rx,ry,R*.2,rx,ry,R);gg.addColorStop(0,'rgba(255,225,235,.95)');gg.addColorStop(1,'rgba(255,200,220,0)');q.fillStyle=gg;q.beginPath();q.arc(rx,ry,R,0,TAU);q.fill()});
    return o});
   if(!P.cl.length)for(let i=0;i<7;i++)P.cl.push({x:Math.random()*W,y:40+Math.random()*(GY*.5),s:.6+Math.random()*.9,v:6+Math.random()*14,k:i%3});
  };
  const emit=(n,px,py,o)=>{for(let i=0;i<n&&P.pt.length<300;i++){const a=(o.a0||0)+Math.random()*(o.a1===undefined?TAU:o.a1),v=(o.v0||40)+Math.random()*(o.v||100),l=(o.l||.5)*(.6+Math.random()*.6);
   P.pt.push({x:px,y:py,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l,m:l,r:(o.r||3)*(.6+Math.random()*.8),c:o.c[i%o.c.length],g:o.g||0})}};
  const circRect=(cx,cy,r,rx,ry,rw,rh)=>{const nx=Math.max(rx,Math.min(cx,rx+rw)),ny=Math.max(ry,Math.min(cy,ry+rh)),dx=cx-nx,dy=cy-ny;return dx*dx+dy*dy<r*r};
  const bxf=()=>Math.min(W*.27,330);
  const die=()=>{if(P.mode==='dead')return;P.mode='dead';P.v=-330;shake=16;flash=1;P.fb=P.sc>BEST;try{if(P.sc>BEST||P.pp>BP||P.lvl>BL)localStorage.setItem(BK,JSON.stringify({s:Math.max(BEST,P.sc),p:Math.max(BP,P.pp),l:Math.max(BL,P.lvl)}))}catch(e){}
   emit(46,bxf(),P.y,{v0:120,v:520,l:.9,r:4.5,c:['#ffd23f','#ff7a29','#fff','#ff3b4e'],g:900});
   SFX.kill();try{navigator.vibrate&&navigator.vibrate(70)}catch(e){}
   endT=setTimeout(()=>{if(!done){done=true;onEnd(P.sc)}},1150)};
  let ac=null;const bp=(f,d,t,v)=>{if(!SFX.on)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();const o=ac.createOscillator(),g=ac.createGain(),T=ac.currentTime;o.type=t||'sine';o.frequency.setValueAtTime(f,T);o.frequency.exponentialRampToValueAtTime(f*1.5,T+d);g.gain.setValueAtTime(v||.06,T);g.gain.exponentialRampToValueAtTime(.0001,T+d);o.connect(g);g.connect(ac.destination);o.start(T);o.stop(T+d)}catch(e){}};
  const TN=['CLEAR SKY','SUNSET','NIGHT','AURORA','STORM'],TT=[[60,150,200,.3],[0,0,0,0],[4,8,40,.38],[4,8,40,.38],[20,28,45,.5]],NW=[0,0,1,1,1];
  const goal=()=>7+P.lvl,lg=()=>Math.max(Math.max(150,D.g*.7),D.g-9*(P.lvl-1)),bestNow=()=>Math.max(BEST,P.sc);
  const ftx=(tx,px,py,c,s)=>{P.ft.push({x:px,y:py,t:1.2,tx,c,s:s||26})};
  const conf=(px,py,n)=>emit(n,px,py,{v0:80,v:380,l:1,r:4,c:['#ffd23f','#ff5a7a','#7dffb0','#7de8ff','#fff'],g:500});
  const spawn=()=>{const gp=lg(),lo=84,hi=GY-gp-84,md=D.sp*.5*(1+.05*(P.lvl-1)),mvA=P.lvl>=3?Math.min(62,16*(P.lvl-2)):0;let gt=lo+Math.random()*(hi-lo);gt=Math.max(lo,Math.min(hi,Math.max(P.lastGt-md,Math.min(P.lastGt+md,gt))));gt=Math.max(lo+mvA,Math.min(hi-mvA,gt));P.lastGt=gt;P.pn++;
   P.pipes.push({x:W+PW,gt,g0:gt,gap:gp,d:0,n:P.pn,cl:99,mv:mvA?{a:mvA,f:1.1+.12*P.lvl,ph:Math.random()*6}:null,coin:Math.random()<.55?{co:.28+Math.random()*.44,got:0}:null})};
  const chk=()=>{if(!P.nb&&BEST>0&&P.sc>BEST){P.nb=1;ftx('NEW BEST!',W/2,H*.4,'#ffd23f',46);conf(W/2,H*.4,40);SFX.win()}};
  const levelUp=()=>{P.lvl++;P.lp=0;const b=50*(P.lvl-1);P.sc+=b;thB=thA;thA=(P.lvl-1)%5;skK=0;lvBn=2.4;lf=1;C.sc&&C.sc(P.sc);ftx('LEVEL BONUS +'+b,W/2,H*.56,'#ffd23f',30);conf(W/2,H*.4,40);SFX.win();chk()};
  const grab=(cx,cy)=>{const v=25*P.mult;P.sc+=v;C.sc&&C.sc(P.sc);P.coins++;emit(12,cx,cy,{v0:60,v:180,l:.5,r:3.5,c:['#ffe66d','#fff','#ffb347'],g:200});bp(880+P.coins*90,.1,'sine',.07);
   if(P.coins>=5){P.coins=0;if(P.sh){P.sc+=100;ftx('+100 BONUS',cx,cy-40,'#ffd23f',26)}else{P.sh=1;ftx('SHIELD READY!',W/2,H*.42,'#7de8ff',38);SFX.win()}}else ftx('+'+v,cx,cy-30,'#ffe66d',24);chk()};
  const passPipe=(p,bx)=>{const off=Math.abs(P.y-(p.gt+p.gap/2)),perfect=off<p.gap*.2,close=p.cl<9;let pts;
   if(close){pts=25;P.streak=0;P.mult=1;ftx('CLOSE CALL! +25',bx+70,P.y-50,'#ff9a4a',28);emit(16,bx+20,P.y,{v0:80,v:240,l:.5,r:3,c:['#ff9a4a','#ffe66d','#fff']});bp(300,.1,'sawtooth',.05)}
   else if(perfect){P.streak++;P.mult=Math.min(5,1+Math.floor(P.streak/3));pts=10*P.mult;ftx('PERFECT x'+P.streak+'  +'+pts,bx+70,P.y-50,'#7dffb0',28);bp(520+Math.min(P.streak,8)*60,.12,'triangle',.07)}
   else{pts=10;P.streak=0;P.mult=1}
   P.sc+=pts;P.pp++;P.lp++;pop=1;C.sc&&C.sc(P.sc);SFX.eat();emit(12,bx,P.y,{v0:80,v:200,l:.6,r:3.5,c:['#ffe66d','#fff','#ffb347'],g:300});chk();
   if(P.pp===BP+1&&BP>0)ftx('NEW RECORD DISTANCE!',W/2,H*.46,'#ffd23f',30);
   if(P.lp>=goal())levelUp()};
  const update=dt=>{
   tm+=dt;const bx=bxf(),speed=D.v*(1+Math.min(.5,.06*(P.lvl-1)));
   if(shake>0)shake=Math.max(0,shake-dt*40);if(flash>0)flash=Math.max(0,flash-dt*2.4);if(pop>0)pop=Math.max(0,pop-dt*3.5);if(lf>0)lf=Math.max(0,lf-dt*1.6);if(lvBn>0)lvBn-=dt;if(skK<1)skK=Math.min(1,skK+dt/1.4);if(P.inv>0)P.inv-=dt;if(bolt>0)bolt=Math.max(0,bolt-dt*2.2);
   if(thA===4&&P.mode!=='dead'){lt-=dt;if(lt<=0){lt=2+Math.random()*4;bolt=1}}
   P.cl.forEach(q=>{q.x-=(q.v+(P.mode==='dead'?0:speed*.05))*dt;if(q.x<-300*q.s){q.x=W+40+Math.random()*200}});
   if(P.mode!=='dead')P.gx+=speed*dt*(P.mode==='ready'?.55:1);
   P.wing+=dt*(P.mode==='dead'?0:(P.v<0?30:(P.mode==='ready'?11:8)));
   if(P.mode==='ready'){P.y=H*.45+Math.sin(tm*3.2)*14;P.rot=Math.sin(tm*3.2)*.1}
   else{
    P.v=Math.min(VMAX,P.v+GRAV*dt);P.y+=P.v*dt;
    const tr=P.mode==='dead'?1.4:Math.max(-.5,Math.min(1.25,P.v/620));P.rot+=(tr-P.rot)*Math.min(1,dt*(P.mode==='dead'?5:9));
    if(P.mode==='play'){
     if(P.y<BR){P.y=BR;if(P.v<0)P.v=0}
     P.dist+=speed*dt;if(P.dist>=D.sp){P.dist-=D.sp;spawn()}
     P.trail-=dt;if(P.trail<=0){P.trail=.035;emit(1,bx-22,P.y+2,{a0:3,a1:.3,v0:10,v:30,l:.35,r:5,c:[P.mult>1?'rgba(255,200,60,.7)':'rgba(255,225,120,.55)']})}
     for(const p of P.pipes){p.x-=speed*dt;p.gt=p.g0+(p.mv?Math.sin(tm*p.mv.f+p.mv.ph)*p.mv.a:0);
      if(bx>p.x-BR&&bx<p.x+PW+BR){const cl=Math.min(P.y-BR-p.gt,p.gt+p.gap-(P.y+BR));if(cl<p.cl)p.cl=cl}
      if(p.coin&&!p.coin.got){const cy=p.gt+p.gap*p.coin.co,cx=p.x+PW/2;if((bx-cx)*(bx-cx)+(P.y-cy)*(P.y-cy)<(BR+16)*(BR+16)){p.coin.got=1;grab(cx,cy)}}
      if(!p.d&&p.x+PW<bx-BR){p.d=1;passPipe(p,bx)}}
     P.pipes=P.pipes.filter(p=>p.x>-PW-40);
     const R=BR-3;
     const hit=()=>P.pipes.some(p=>circRect(bx,P.y,R,p.x,-200,PW,p.gt-CAPH+200)||circRect(bx,P.y,R,p.x-8,p.gt-CAPH,PW+16,CAPH)||circRect(bx,P.y,R,p.x-8,p.gt+p.gap,PW+16,CAPH)||circRect(bx,P.y,R,p.x,p.gt+p.gap+CAPH,PW,H));
     const ouch=()=>{if(P.inv>0)return;if(P.sh){P.sh=0;P.inv=1.6;shake=12;emit(34,bx,P.y,{v0:120,v:420,l:.7,r:4,c:['#7de8ff','#fff','#b8f1ff']});ftx('SHIELD BROKE!',bx+80,P.y-44,'#7de8ff',28);bp(180,.25,'sawtooth',.08);return}die()};
     if(P.y>GY-BR+4){P.y=GY-BR+4;if(P.inv>0||P.sh){P.v=FLAP*.95;ouch()}else die()}
     else if(hit())ouch();
    }else if(P.y>GY-BR*.8){P.y=GY-BR*.8;P.v=0}
   }
   for(let i=P.pt.length-1;i>=0;i--){const p=P.pt[i];p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt;if(p.l<=0)P.pt.splice(i,1)}
   for(let i=P.ft.length-1;i>=0;i--){const f=P.ft[i];f.t-=dt;f.y-=46*dt;if(f.t<=0)P.ft.splice(i,1)}
  };
  const bird=bx=>{
   if(P.inv>0&&Math.floor(tm*16)%2===0)x.globalAlpha=.45;
   if(P.mult>1&&P.mode==='play'){x.save();x.globalCompositeOperation='lighter';const ga=x.createRadialGradient(bx,P.y,6,bx,P.y,64);ga.addColorStop(0,'rgba(255,220,80,'+(.18+.06*P.mult)+')');ga.addColorStop(1,'rgba(255,200,60,0)');x.fillStyle=ga;x.beginPath();x.arc(bx,P.y,64,0,TAU);x.fill();x.restore()}
   x.save();x.translate(bx,P.y);x.rotate(P.rot);
   x.fillStyle='#d9700a';x.beginPath();x.moveTo(-18,2);x.lineTo(-42,-8);x.lineTo(-38,6);x.lineTo(-43,18);x.lineTo(-17,12);x.closePath();x.fill();
   x.fillStyle='#ff9a1c';x.beginPath();x.moveTo(-18,3);x.lineTo(-36,-3);x.lineTo(-33,8);x.lineTo(-17,10);x.closePath();x.fill();
   let g=x.createRadialGradient(-7,-10,3,0,0,34);g.addColorStop(0,'#fffbc0');g.addColorStop(.35,'#ffd84a');g.addColorStop(.8,'#f59a05');g.addColorStop(1,'#c96a00');
   x.fillStyle=g;x.beginPath();x.ellipse(0,0,27,22,0,0,TAU);x.fill();x.lineWidth=2;x.strokeStyle='rgba(120,55,0,.55)';x.stroke();
   g=x.createLinearGradient(0,2,0,20);g.addColorStop(0,'rgba(255,255,255,.75)');g.addColorStop(1,'rgba(255,240,200,.25)');x.fillStyle=g;x.beginPath();x.ellipse(5,10,17,8.5,.1,0,TAU);x.fill();
   x.fillStyle='#ffb84d';[[-2,-21,-.5],[4,-22,.05],[10,-20,.5]].forEach(f=>{x.save();x.translate(f[0],f[1]);x.rotate(f[2]);x.beginPath();x.ellipse(0,-3,2.6,6.5,0,0,TAU);x.fill();x.restore()});
   x.save();x.translate(-8,3);x.rotate(Math.sin(P.wing)*.85-.15);g=x.createLinearGradient(-20,0,10,0);g.addColorStop(0,'#e8820f');g.addColorStop(1,'#ffb52e');x.fillStyle=g;x.beginPath();x.ellipse(-5,0,18,9.5,0,0,TAU);x.fill();x.strokeStyle='rgba(120,55,0,.5)';x.lineWidth=1.5;x.stroke();x.fillStyle='#ffd26a';x.beginPath();x.ellipse(-3,-2,11,5,0,0,TAU);x.fill();x.restore();
   x.fillStyle='rgba(255,90,90,.4)';x.beginPath();x.arc(16,2,5.5,0,TAU);x.fill();
   x.fillStyle='#ff6a2b';x.beginPath();x.moveTo(21,-4);x.lineTo(42,2);x.lineTo(21,3);x.closePath();x.fill();
   x.fillStyle='#d9480f';x.beginPath();x.moveTo(21,3);x.lineTo(37,6);x.lineTo(21,11);x.closePath();x.fill();
   x.fillStyle='#fff';x.beginPath();x.arc(11,-8,8.8,0,TAU);x.fill();x.strokeStyle='rgba(60,30,0,.6)';x.lineWidth=1.5;x.stroke();
   x.fillStyle='#16102e';x.beginPath();x.arc(13.5,-8,4.6,0,TAU);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(15.2,-9.6,1.8,0,TAU);x.arc(12,-6,.9,0,TAU);x.fill();
   x.strokeStyle='rgba(120,50,0,.6)';x.lineWidth=2.2;x.beginPath();x.moveTo(3,-18);x.lineTo(18,-15.5);x.stroke();
   x.restore();x.globalAlpha=1;
   if(P.sh){const pl=1+.05*Math.sin(tm*6);x.save();x.translate(bx,P.y);x.scale(pl,pl);const sg=x.createRadialGradient(0,0,18,0,0,42);sg.addColorStop(0,'rgba(125,232,255,.05)');sg.addColorStop(.8,'rgba(125,232,255,.22)');sg.addColorStop(1,'rgba(180,245,255,.6)');x.fillStyle=sg;x.beginPath();x.arc(0,0,42,0,TAU);x.fill();x.strokeStyle='rgba(200,250,255,.85)';x.lineWidth=2.5;x.stroke();x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=3;x.beginPath();x.arc(0,0,34,3.6,4.7);x.stroke();x.restore()}};
  const coinD=(cx,cy)=>{const sq=Math.abs(Math.cos(tm*4+cx*.01));x.save();x.translate(cx,cy);x.globalCompositeOperation='lighter';let g=x.createRadialGradient(0,0,2,0,0,26);g.addColorStop(0,'rgba(255,220,90,.5)');g.addColorStop(1,'rgba(255,200,60,0)');x.fillStyle=g;x.beginPath();x.arc(0,0,26,0,TAU);x.fill();x.globalCompositeOperation='source-over';x.scale(.25+.75*sq,1);g=x.createRadialGradient(-4,-4,2,0,0,14);g.addColorStop(0,'#fff6b0');g.addColorStop(.6,'#ffc83a');g.addColorStop(1,'#c78a00');x.fillStyle=g;x.beginPath();x.arc(0,0,13,0,TAU);x.fill();x.strokeStyle='#9a6a00';x.lineWidth=2;x.stroke();x.fillStyle='rgba(150,95,0,.6)';x.font='900 15px system-ui,sans-serif';x.textAlign='center';x.fillText('\u2605',0,5);x.restore()};
  const draw=()=>{
   x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;
   const bs=[skyD,sky,skyN,skyN,skyN];
   if(skK<1)x.drawImage(bs[thB],0,0);x.globalAlpha=skK;x.drawImage(bs[thA],0,0);x.globalAlpha=1;
   x.setTransform(S,0,0,S,0,0);
   const wt=th=>(th===thA?skK:0)+(th===thB&&thB!==thA?1-skK:0),nk=NW[thA]*skK+NW[thB]*(1-skK);
   const wa=wt(3);
   if(wa>0){x.globalCompositeOperation='lighter';for(let k=0;k<3;k++){const cy=GY*(.2+k*.12),cl=['rgba(60,255,160,','rgba(90,160,255,','rgba(190,90,255,'][k],g=x.createLinearGradient(0,cy-50,0,cy+100);g.addColorStop(0,cl+'0)');g.addColorStop(.45,cl+(.45*wa)+')');g.addColorStop(1,cl+'0)');x.fillStyle=g;x.beginPath();x.moveTo(0,cy+100);for(let px=0;px<=W;px+=24)x.lineTo(px,cy+Math.sin(px*.006+tm*.5+k*2)*34+Math.sin(px*.017+tm*.9+k)*12);x.lineTo(W,cy+100);x.closePath();x.fill()}x.globalCompositeOperation='source-over'}
   const ws=wt(4);
   if(ws>0){x.fillStyle='rgba(18,24,40,'+.5*ws+')';x.fillRect(0,0,W,GY);if(bolt>0){x.fillStyle='rgba(220,230,255,'+.55*bolt*ws+')';x.fillRect(0,0,W,GY)}}
   if(shake>0)x.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);
   x.save();x.textAlign='center';x.textBaseline='middle';x.font='900 '+Math.round(Math.min(118,W*.13))+'px "Arial Black",system-ui,sans-serif';try{x.letterSpacing='.16em'}catch(e){}x.fillStyle='rgba(255,255,255,.16)';x.shadowColor='rgba(255,255,255,.35)';x.shadowBlur=14;x.fillText('PINTU KUMAR',W/2,GY*.5);x.restore();
   P.cl.forEach(q=>{x.globalAlpha=.9-.55*nk;x.drawImage(cloudS[q.k],q.x,q.y,260*q.s,110*q.s)});x.globalAlpha=1;
   const tile=(o,sp)=>{const T=o.width/S,hh=o.height/S,off=-((P.gx*sp)%T);for(let px=off;px<W;px+=T)x.drawImage(o,px,GY-hh,T+.8,hh)};
   tile(L1,.1);tile(L2,.25);tile(L3,.5);
   {const A=TT[thA],B=TT[thB],tn=[0,1,2,3].map(i=>B[i]+(A[i]-B[i])*skK);const tg=x.createLinearGradient(0,GY-420,0,GY),tc=(tn[0]|0)+','+(tn[1]|0)+','+(tn[2]|0);tg.addColorStop(0,'rgba('+tc+',0)');tg.addColorStop(.5,'rgba('+tc+','+tn[3]*.7+')');tg.addColorStop(1,'rgba('+tc+','+tn[3]+')');x.fillStyle=tg;x.fillRect(-20,GY-420,W+40,420)}
   for(const p of P.pipes){
    const t=p.gt-CAPH,b=p.gt+p.gap,rec=BP>0&&p.n===BP&&P.pp<BP;
    if(rec){x.save();x.globalCompositeOperation='lighter';const rg=x.createRadialGradient(p.x+PW/2,p.gt+p.gap/2,10,p.x+PW/2,p.gt+p.gap/2,170);rg.addColorStop(0,'rgba(255,215,70,.38)');rg.addColorStop(1,'rgba(255,190,40,0)');x.fillStyle=rg;x.fillRect(p.x-170,p.gt-120,PW+340,p.gap+240);x.restore()}
    x.save();x.globalCompositeOperation='lighter';const lg2=x.createLinearGradient(0,t+CAPH,0,b);lg2.addColorStop(0,'rgba(255,255,255,.07)');lg2.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=lg2;x.fillRect(p.x,t+CAPH,PW,p.gap);x.restore();
    x.drawImage(pb,0,0,pb.width,4,p.x,-4,PW,t+4);x.drawImage(pc,p.x-8,t,PW+16,CAPH);
    x.drawImage(pc,p.x-8,b,PW+16,CAPH);x.drawImage(pb,0,0,pb.width,4,p.x,b+CAPH,PW,GY-b-CAPH+2);
    x.fillStyle='rgba(0,0,0,.16)';x.fillRect(p.x+PW-12,-4,12,t+4);x.fillRect(p.x+PW-12,b+CAPH,12,GY-b-CAPH+2);
    if(p.mv){x.fillStyle='rgba(255,200,60,'+(.5+.4*Math.sin(tm*6))+')';x.font='900 22px system-ui,sans-serif';x.textAlign='center';x.fillText('\u21c5',p.x+PW/2,t-8)}
    if(rec){x.fillStyle='#ffd23f';x.font='900 16px system-ui,sans-serif';x.textAlign='center';x.fillText('\u2605 YOUR RECORD \u2605',p.x+PW/2,t-30)}
    if(p.coin&&!p.coin.got)coinD(p.x+PW/2,p.gt+p.gap*p.coin.co)}
   if(P.lvl>2&&P.mode==='play'){x.strokeStyle='rgba(255,255,255,'+.1*Math.min(1,(P.lvl-2)/3)+')';x.lineWidth=2;x.beginPath();for(let i=0;i<9;i++){const ly=(i*97+30)%GY,lx=(((i*211-tm*1400)%(W+200))+W+200)%(W+200)-100;x.moveTo(lx,ly);x.lineTo(lx+90,ly)}x.stroke()}
   const TW=gnd.width/S,off=-(P.gx%TW);for(let px=off;px<W;px+=TW)x.drawImage(gnd,px,GY,TW+.8,GR);
   x.fillStyle='rgba(20,100,40,.9)';for(let px=-((P.gx*1.2)%44);px<W;px+=44){const sw=Math.sin(tm*2.2+px*.05)*4;x.beginPath();x.moveTo(px,GY+4);x.lineTo(px+5+sw,GY-13);x.lineTo(px+10,GY+4);x.lineTo(px+15+sw*.7,GY-9);x.lineTo(px+20,GY+4);x.fill()}
   for(const p of P.pt){x.globalAlpha=Math.max(0,p.l/p.m);x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,p.r*(.5+.5*p.l/p.m),0,TAU);x.fill()}
   x.globalAlpha=1;bird(bxf());
   if(ws>0){x.strokeStyle='rgba(190,210,255,'+.35*ws+')';x.lineWidth=1.5;x.beginPath();for(let i=0;i<80;i++){const rx=(((i*97-tm*220)%(W+120))+W+120)%(W+120)-60,ry=(((i*53+tm*900)%(H+60))+H+60)%(H+60)-30;x.moveTo(rx,ry);x.lineTo(rx-6,ry+22)}x.stroke()}
   x.setTransform(1,0,0,1,0,0);x.drawImage(vig,0,0);
   x.setTransform(S,0,0,S,0,0);x.textAlign='center';x.lineJoin='round';
   for(const f of P.ft){x.globalAlpha=Math.min(1,f.t*1.6);x.font='900 '+f.s+'px system-ui,sans-serif';x.lineWidth=6;x.strokeStyle='rgba(20,10,60,.85)';x.strokeText(f.tx,f.x,f.y);x.fillStyle=f.c;x.fillText(f.tx,f.x,f.y)}x.globalAlpha=1;
   x.save();x.translate(W/2,176);const ps=1+.28*Math.sin(pop*3.14159);x.scale(ps,ps);x.font='900 88px "Arial Black",system-ui,sans-serif';x.lineWidth=14;x.strokeStyle='rgba(20,10,60,.85)';x.strokeText(P.sc,0,0);x.fillStyle='#fff';x.fillText(P.sc,0,0);x.restore();
   if(P.mult>1){const mc=['','','#7dffb0','#7de8ff','#ffd23f','#ff7ad9'][P.mult];rr(x,W/2-38,192,76,30,15);x.fillStyle='rgba(12,8,40,.7)';x.fill();x.lineWidth=2.5;x.strokeStyle=mc;x.stroke();x.font='900 20px system-ui,sans-serif';x.fillStyle=mc;x.fillText('COMBO x'+P.mult,W/2,213)}
   else if(P.streak>0){for(let i=0;i<3;i++){x.fillStyle=i<P.streak%3?'#7dffb0':'rgba(255,255,255,.25)';x.beginPath();x.arc(W/2-16+i*16,206,5,0,TAU);x.fill()}}
   const pw=Math.min(160,(W-36)/2),by=16,ph=44,nb=P.nb||(P.sc>BEST&&BEST>0);
   rr(x,12,by,pw,ph,14);x.fillStyle='rgba(12,8,40,.62)';x.fill();x.lineWidth=2;x.strokeStyle=nb?'#ffd23f':'rgba(255,210,63,.5)';x.stroke();
   x.save();x.translate(31,by+ph/2);x.fillStyle='#ffd23f';x.beginPath();x.moveTo(-9,-10);x.lineTo(9,-10);x.quadraticCurveTo(9,4,0,6);x.quadraticCurveTo(-9,4,-9,-10);x.fill();x.fillRect(-2,5,4,5);x.fillRect(-7,10,14,3);x.strokeStyle='#ffd23f';x.lineWidth=2;x.beginPath();x.arc(-10,-5,4,1.6,4.7);x.arc(10,-5,4,4.7,1.6);x.stroke();x.restore();
   x.textAlign='left';x.font='800 11px system-ui,sans-serif';x.fillStyle='#ffd23f';x.fillText('BEST \u00b7 '+String(lv||'medium').toUpperCase(),52,by+17);x.font='900 22px system-ui,sans-serif';x.fillStyle='#fff';x.fillText(bestNow(),52,by+38);
   const rx0=W-12-pw;rr(x,rx0,by,pw,ph,14);x.fillStyle='rgba(12,8,40,.62)';x.fill();x.lineWidth=2;x.strokeStyle='rgba(155,231,255,.6)';x.stroke();
   x.font='900 16px system-ui,sans-serif';x.fillStyle='#9be7ff';x.fillText('LEVEL '+P.lvl,rx0+12,by+20);x.textAlign='right';x.font='800 11px system-ui,sans-serif';x.fillStyle='#cfe9ff';x.fillText(P.lp+'/'+goal(),rx0+pw-12,by+20);
   rr(x,rx0+12,by+28,pw-24,8,4);x.fillStyle='rgba(255,255,255,.18)';x.fill();const lpg=Math.min(1,P.lp/goal());if(lpg>0){rr(x,rx0+12,by+28,Math.max(8,(pw-24)*lpg),8,4);const lgr=x.createLinearGradient(rx0,0,rx0+pw,0);lgr.addColorStop(0,'#6be7ff');lgr.addColorStop(1,'#a45cff');x.fillStyle=lgr;x.fill()}
   x.font='800 10px system-ui,sans-serif';x.fillStyle='rgba(255,255,255,.75)';x.fillText(TN[thA],rx0+pw-4,by+ph+13);
   {const my=by+ph+20;x.save();x.translate(26,my);x.globalAlpha=P.sh?1:.3;const sg=x.createLinearGradient(0,-11,0,11);sg.addColorStop(0,'#bff3ff');sg.addColorStop(1,'#3aa8d8');x.fillStyle=sg;x.beginPath();x.moveTo(0,-11);x.lineTo(10,-7);x.quadraticCurveTo(10,6,0,12);x.quadraticCurveTo(-10,6,-10,-7);x.closePath();x.fill();x.strokeStyle='#fff';x.lineWidth=1.5;x.stroke();x.restore();
    for(let i=0;i<5;i++){x.beginPath();x.arc(52+i*19,my,7,0,TAU);x.fillStyle=i<P.coins?'#ffc83a':'rgba(255,255,255,.18)';x.fill();x.lineWidth=1.5;x.strokeStyle=i<P.coins?'#9a6a00':'rgba(255,255,255,.3)';x.stroke()}}
   x.textAlign='center';
   if(P.mode==='ready'){x.globalAlpha=.65+.35*Math.sin(tm*4);x.font='800 34px system-ui,sans-serif';x.lineWidth=8;x.strokeStyle='rgba(20,10,60,.8)';x.strokeText('TAP / SPACE TO FLY',W/2,H*.36);x.fillStyle='#ffe66d';x.fillText('TAP / SPACE TO FLY',W/2,H*.36);x.globalAlpha=1}
   if(lvBn>0){const a=Math.min(1,lvBn*1.3,(2.4-lvBn)*4);x.globalAlpha=a;x.fillStyle='rgba(8,0,30,.55)';x.fillRect(0,H*.28,W,118);x.fillStyle='rgba(155,231,255,.8)';x.fillRect(0,H*.28,W,3);x.fillRect(0,H*.28+115,W,3);x.font='900 60px "Arial Black",system-ui,sans-serif';x.lineWidth=10;x.strokeStyle='rgba(20,10,60,.9)';x.strokeText('LEVEL '+P.lvl,W/2,H*.28+66);x.fillStyle='#9be7ff';x.fillText('LEVEL '+P.lvl,W/2,H*.28+66);x.font='800 20px system-ui,sans-serif';x.fillStyle='#ffe9a8';x.fillText(TN[thA]+'  \u00b7  faster  \u00b7  narrower gaps'+(P.lvl>=3?'  \u00b7  moving pipes':''),W/2,H*.28+100);x.globalAlpha=1}
   if(P.mode==='dead'&&P.fb&&P.sc>0){x.globalAlpha=.7+.3*Math.sin(tm*10);x.font='900 54px "Arial Black",system-ui,sans-serif';x.lineWidth=10;x.strokeStyle='rgba(20,10,60,.9)';x.strokeText('NEW BEST!',W/2,H*.4);x.fillStyle='#ffd23f';x.fillText('NEW BEST!',W/2,H*.4);x.globalAlpha=1}
   x.setTransform(1,0,0,1,0,0);
   if(cap===2){x.fillStyle=vg;x.fillRect(0,0,c.width,c.height)}
   if(lf>0){x.fillStyle='rgba(255,230,150,'+lf*.35+')';x.fillRect(0,0,c.width,c.height)}
   if(flash>0){x.fillStyle='rgba(255,80,60,'+(flash*.45)+')';x.fillRect(0,0,c.width,c.height)}
  };
  const flap=()=>{if(P.mode==='dead'||PVT.paused)return;
   if(P.mode==='ready'){P.mode='play';P.dist=D.sp*.4;P.lastGt=GY/2-D.g/2}
   P.v=FLAP;P.wing=0;emit(6,bxf()-20,P.y+10,{a0:2.4,a1:1.2,v0:40,v:90,l:.45,r:5,c:['rgba(255,255,255,.8)','rgba(255,240,200,.7)']});SFX.move()};
  const key=e=>{if(e.key===' '||e.key==='ArrowUp'||e.key==='w'||e.key==='W'){if(!e.repeat)flap();e.preventDefault()}};
  const pd=e=>{e.preventDefault();flap()};
  const frame=t=>{raf=requestAnimationFrame(frame);if(PVT.paused){last=0;return}const raw=last?(t-last)/1000:0,dt=Math.min(.05,raw);last=t;
   // small physics steps keep flight and collisions even on slow frames
   const n=Math.max(1,Math.ceil(dt*120));for(let i=0;i<n;i++)update(dt/n);
   if(P.mode==='dead'&&!buzz){buzz=true;navigator.vibrate&&navigator.vibrate(80)}
   // weak phone: lower the resolution once or twice instead of stuttering
   if(raw>0&&raw<.2){slow+=raw;if(++nF===90){if(slow/90>.024&&cap>1.2){cap=cap===2?1.5:1.2;build()}slow=0;nF=0}}
   draw()};
  build();C.sc&&C.sc(0);update(0);draw();
  const ro=new ResizeObserver(()=>{build();draw()});ro.observe(el);
  window.addEventListener('keydown',key);el.addEventListener('pointerdown',pd,{passive:false});
  raf=requestAnimationFrame(frame);
  return()=>{cancelAnimationFrame(raf);clearTimeout(endT);ro.disconnect();window.removeEventListener('keydown',key);el.removeEventListener('pointerdown',pd)}
 },[]);
 return html`<div class="flp" ref=${wrap}><canvas ref=${cv}></canvas></div>`;
}
