/* PintuVerse - Game: Brick Breaker */
function Breakout({lv,onEnd}){
 const wrap=useRef(),cv=useRef(),C=React.useContext(GC);
 useEffect(()=>{
  const el=wrap.current,c=cv.current,x=c.getContext('2d',{alpha:false});
  const DF={easy:{lives:4,sp:3.3,pr:.30},medium:{lives:3,sp:4.0,pr:.24},hard:{lives:3,sp:4.8,pr:.19}}[lv]||{lives:3,sp:4.0,pr:.24};
  const H=720,TAU=6.2832,BR=10,PY=H-64,PH=18,BH=30,GAP=6,MX=24,MT=112,NL=6,SHY=PY+PH+16;
  let W=1000,S=1,raf=0,last=0,tm=0,done=false,shake=0,flash=0,cols=10,pw=150,pwB=150,bw=60,hint=5,fin=0;
  let BEST=0;const BK='pv_breakout_'+(lv||'medium');try{BEST=+localStorage.getItem(BK)||0}catch(e){}
  const G={px:0,balls:[],sc:0,lives:DF.lives,lvl:0,b:[],left:0,combo:0,mode:'ready',rdy:2.4,pt:[],pops:[],caps:[],bolts:[],pu:{W:0,S:0,F:0,L:0},shield:0,lt:0,ban:'',banT:0,broken:0,tm:0,idle:0,home:null};
  const rr=(g,x0,y0,w,h,r)=>{g.beginPath();g.moveTo(x0+r,y0);g.arcTo(x0+w,y0,x0+w,y0+h,r);g.arcTo(x0+w,y0+h,x0,y0+h,r);g.arcTo(x0,y0+h,x0,y0,r);g.arcTo(x0,y0,x0+w,y0,r);g.closePath()};
  const PAT=[()=>'n',(r,k)=>(r+k)%2?'t':'n',(r,k)=>Math.abs(k-(cols-1)/2)<=r*.9+.6?(r>2?'t':'n'):' ',(r,k,R)=>{const d=Math.abs(k-(cols-1)/2)+Math.abs(r-(R-1)/2)*1.4;return d<=cols*.45?(d<1.2?'e':d<3.2?'t':'n'):' '},(r,k)=>r%2?(k%4===1?' ':'n'):'s',(r,k)=>(r===0||k===0||k===cols-1)?'s':(r+k)%5===0?'e':(r%2?'t':'n')];
  const PUC={W:['#4ad8ff','#0b6fa0'],M:['#ffd34a','#a06a00'],S:['#8affb0','#0b8a44'],F:['#ff9a4a','#b02a00'],L:['#ff6ad0','#9a0a74'],H:['#ff6a73','#a10f25'],B:['#b7a6ff','#4b2fc2']},PUN={W:'WIDE',M:'MULTI',S:'SLOW',F:'FIRE',L:'LASER',H:'+1 LIFE',B:'SHIELD'};
  const bxy=b=>[MX+b.k*(bw+GAP),MT+b.r*(BH+GAP)];
  const mult=()=>Math.min(5,1+(G.combo/4|0));
  const vm=()=>DF.sp*125*(1+G.lvl*.07+Math.min(.3,G.broken*.0015))*(G.pu.S>0?.72:1);
  let bgc=null,sprC={},haloS=null;
  const build=()=>{
   const r=el.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2.5),cw=Math.max(240,r.width),ch=Math.max(240,r.height);
   c.width=Math.round(cw*dpr);c.height=Math.round(ch*dpr);S=c.height/H;W=c.width/S;pwB=Math.max(84,Math.min(W,620)*DF.pr);bw=(W-2*MX-(cols-1)*GAP)/cols;sprC={};
   bgc=document.createElement('canvas');bgc.width=c.width;bgc.height=c.height;const g=bgc.getContext('2d');g.scale(S,S);
   let gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#14093c');gr.addColorStop(.6,'#0a0526');gr.addColorStop(1,'#03010d');g.fillStyle=gr;g.fillRect(0,0,W,H);
   [[.2,.25,'90,60,255',.26],[.8,.4,'20,190,200',.14],[.5,.8,'255,70,140',.12]].forEach(([a,b,col,al])=>{gr=g.createRadialGradient(W*a,H*b,10,W*a,H*b,Math.max(W,H)*.5);gr.addColorStop(0,`rgba(${col},${al})`);gr.addColorStop(1,`rgba(${col},0)`);g.fillStyle=gr;g.fillRect(0,0,W,H)});
   let sd=5;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
   for(let i=0;i<130;i++){g.fillStyle='rgba(255,255,255,'+(.08+rnd()*.45)+')';g.beginPath();g.arc(rnd()*W,rnd()*H,.4+rnd()*1.5,0,TAU);g.fill()}
   g.strokeStyle='rgba(150,120,255,.05)';g.lineWidth=1;for(let px=0;px<W;px+=60){g.beginPath();g.moveTo(px,0);g.lineTo(px,H);g.stroke()}for(let py=0;py<H;py+=60){g.beginPath();g.moveTo(0,py);g.lineTo(W,py);g.stroke()}
   gr=g.createRadialGradient(W/2,H/2,H*.4,W/2,H/2,Math.max(W,H)*.75);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,10,.6)');g.fillStyle=gr;g.fillRect(0,0,W,H);
   const eg=g.createLinearGradient(0,0,W,0);eg.addColorStop(0,'rgba(139,107,255,.7)');eg.addColorStop(.5,'rgba(90,220,255,.55)');eg.addColorStop(1,'rgba(255,110,200,.7)');g.strokeStyle=eg;g.lineWidth=3;g.strokeRect(1.5,1.5,W-3,H-3);
   haloS=document.createElement('canvas');haloS.width=haloS.height=64;{const h2=haloS.getContext('2d'),q=h2.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(255,255,255,.9)');q.addColorStop(.3,'rgba(255,255,255,.3)');q.addColorStop(1,'rgba(255,255,255,0)');h2.fillStyle=q;h2.fillRect(0,0,64,64)}
  };
  const brickSpr=b=>{const key=b.t+(b.t==='s'||b.t==='e'?'':b.h);if(sprC[key])return sprC[key];
   const o=document.createElement('canvas');o.width=Math.ceil((bw+4)*S);o.height=Math.ceil((BH+6)*S);const g=o.getContext('2d');g.scale(S,S);
   g.fillStyle='rgba(0,0,0,.38)';rr(g,3,6,bw,BH,7);g.fill();
   const body=(c1,c2,c3)=>{const gr=g.createLinearGradient(0,0,0,BH);gr.addColorStop(0,c1);gr.addColorStop(.55,c2);gr.addColorStop(1,c3);g.fillStyle=gr;rr(g,2,2,bw,BH,7);g.fill()},h0=b.h;
   if(b.t==='s'){body('#e6edf7','#97a4b9','#4a566b');g.fillStyle='rgba(30,40,60,.55)';[10,bw-10].forEach(px=>{g.beginPath();g.arc(2+px,2+BH/2,2.4,0,TAU);g.fill()});g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=1;rr(g,5,5,bw-6,BH-6,5);g.stroke()}
   else if(b.t==='e'){body('#ff8a5a','#e0301a','#7a0c06');g.save();rr(g,2,2,bw,BH,7);g.clip();g.fillStyle='rgba(20,10,0,.5)';for(let k=-BH;k<bw;k+=14){g.beginPath();g.moveTo(2+k,2+BH);g.lineTo(2+k+7,2+BH);g.lineTo(2+k+7+BH*.6,2+BH*.4);g.lineTo(2+k+BH*.6,2+BH*.4);g.fill()}g.restore();g.fillStyle='#fff';g.font='900 17px system-ui';g.textAlign='center';g.fillText('✹',2+bw/2,2+BH/2+1)}
   else{body(`hsl(${h0},92%,70%)`,`hsl(${h0},86%,56%)`,`hsl(${h0},80%,38%)`);if(b.t==='t'){g.strokeStyle=`hsl(${h0},95%,82%)`;g.lineWidth=2;rr(g,4,4,bw-4,BH-4,5);g.stroke();g.fillStyle='rgba(0,0,0,.18)';rr(g,8,9,bw-12,BH-14,3);g.fill()}
    if(b.t==='g'){g.fillStyle='#ffe38a';g.fillRect(2+bw/2-4,2,8,BH);g.fillRect(2,2+BH/2-3,bw,6);g.fillStyle='#fff3b8';g.beginPath();g.ellipse(2+bw/2-5,5,5,3.5,-.5,0,TAU);g.ellipse(2+bw/2+5,5,5,3.5,.5,0,TAU);g.fill()}}
   g.fillStyle='rgba(255,255,255,.38)';rr(g,6,4,bw-8,5,3);g.fill();g.strokeStyle='rgba(0,0,0,.28)';g.lineWidth=1.5;rr(g,2,2,bw,BH,7);g.stroke();
   return sprC[key]=o};
  const mkLevel=()=>{G.b=[];const rows=Math.min(8,5+(G.lvl>>1)),f=PAT[G.lvl%PAT.length];let sd=G.lvl*97+13;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
   for(let r=0;r<rows;r++)for(let k=0;k<cols;k++){let t=f(r,k,rows);if(t===' ')continue;if(t==='n'&&rnd()<.11)t='g';const hp={n:1,t:2,s:3,e:1,g:1}[t];G.b.push({k,r,t,hp,m:hp,a:1,h:(r*34+G.lvl*47+200)%360})}
   G.left=G.b.length};
  const banner=(t,s=1.8)=>{G.ban=t;G.banT=s};
  const reset=()=>{G.mode='ready';G.rdy=2.4;G.combo=0;G.home=null;G.idle=0;G.caps=[];G.bolts=[];G.pu={W:0,S:0,F:0,L:0};G.shield=0;G.balls=[{x:W/2,y:PY-BR-2,vx:0,vy:0,tr:[]}];G.px=W/2-pwB/2};
  const pop=(px,py,t,col)=>{if(G.pops.length<40)G.pops.push({x:px,y:py,t,col,l:.9})};
  const spark=(px,py,col,n)=>{for(let i=0;i<n&&G.pt.length<300;i++){const a=Math.random()*TAU,v=60+Math.random()*240;G.pt.push({x:px,y:py,vx:Math.cos(a)*v,vy:Math.sin(a)*v-90,l:.75,m:.75,s:2+Math.random()*4,c:col,r:Math.random()*6,vr:(Math.random()-.5)*14})}};
  const drop=(px,py)=>{const ks='WWMSSFLB'+(G.lives<5?'H':'');G.caps.push({x:px,y:py,t:ks[Math.random()*ks.length|0]})};
  const sfx=n=>{try{SFX[n]()}catch(e){}};
  const dmg=(b,d)=>{if(!b.a)return;G.idle=0;b.hp-=d;const[bx,by]=bxy(b);
   if(b.hp>0){G.sc+=2;C.sc&&C.sc(G.sc);spark(bx+bw/2,by+BH/2,'#fff',3);sfx('move');return}
   b.a=0;G.left--;G.broken++;G.combo++;const m=mult(),pts={n:10,t:20,s:35,e:15,g:25}[b.t]*m;G.sc+=pts;C.sc&&C.sc(G.sc);
   const col=b.t==='s'?'#c9d4e6':b.t==='e'?'#ff6a3a':`hsl(${b.h},88%,62%)`;pop(bx+bw/2,by,'+'+pts,m>1?'#ffe08a':'#fff');spark(bx+bw/2,by+BH/2,col,9);sfx('eat');
   if(b.t==='g'||Math.random()<.035)drop(bx+bw/2,by+BH/2);
   if(b.t==='e'){shake=Math.max(shake,8);flash=.18;spark(bx+bw/2,by+BH/2,'#ffb066',22);for(const o of G.b)if(o.a&&Math.abs(o.k-b.k)<=1&&Math.abs(o.r-b.r)<=1)dmg(o,2)}};
  const apply=t=>{const q=G.pu;pop(G.px+pwB/2,PY-24,PUN[t],PUC[t][0]);sfx('eat');
   if(t==='W')q.W=12;else if(t==='S')q.S=10;else if(t==='F')q.F=8;else if(t==='L')q.L=10;else if(t==='B')G.shield=1;else if(t==='H')G.lives=Math.min(6,G.lives+1);
   else if(t==='M'){const src=G.balls[0];if(src&&G.mode==='play'){const v=vm(),a0=Math.atan2(src.vy,src.vx);[-.45,.45].forEach(da=>{if(G.balls.length<6)G.balls.push({x:src.x,y:src.y,vx:Math.cos(a0+da)*v,vy:Math.sin(a0+da)*v,tr:[]})})}}};
  const launch=()=>{if(G.mode!=='ready')return;G.mode='play';hint=0;const v=vm(),b=G.balls[0];b.vx=v*.45*(Math.random()<.5?-1:1);b.vy=-Math.sqrt(v*v-b.vx*b.vx)};
  const nextLevel=()=>{G.lvl++;if(G.lvl>=NL){const bonus=G.lives*100;G.sc+=bonus;C.sc&&C.sc(G.sc);G.mode='end';fin=2.4;banner('YOU WIN!  +'+bonus,2.4);return}mkLevel();reset();banner('LEVEL '+(G.lvl+1),1.6)};
  const finish=()=>{if(done)return;done=true;if(G.sc>BEST)try{localStorage.setItem(BK,String(G.sc))}catch(e){}onEnd(Math.min(2500,G.sc))};
  const ballStep=(b,dt)=>{const v=vm(),sp=Math.hypot(b.vx,b.vy)||1,k=v/sp;b.vx*=k;b.vy*=k;const mv=v*.3;if(!G.home&&Math.abs(b.vy)<mv){b.vy=(b.vy<0?-1:1)*mv;const kk=v/Math.hypot(b.vx,b.vy);b.vx*=kk;b.vy*=kk}const n=Math.max(1,Math.ceil(v*dt/5)),h=dt/n,fire=G.pu.F>0;
   for(let i=0;i<n;i++){b.x+=b.vx*h;b.y+=b.vy*h;
    if(b.x<BR){b.x=BR;b.vx=Math.abs(b.vx)}else if(b.x>W-BR){b.x=W-BR;b.vx=-Math.abs(b.vx)}
    if(b.y<BR){b.y=BR;b.vy=Math.abs(b.vy)}
    if(b.vy>0&&b.y+BR>=PY&&b.y+BR<=PY+PH+8&&b.x>G.px-BR*.6&&b.x<G.px+pw+BR*.6){const hp=Math.max(-1,Math.min(1,(b.x-(G.px+pw/2))/(pw/2)));b.vx=hp*v*.85;b.vy=-Math.sqrt(Math.max(.2,v*v-b.vx*b.vx));b.y=PY-BR;shake=Math.max(shake,3);G.combo=0;sfx('move')}
    if(G.shield&&b.vy>0&&b.y+BR>=SHY){G.shield=0;b.vy=-Math.abs(b.vy);b.y=SHY-BR;spark(b.x,SHY,'#b7a6ff',16);sfx('move')}
    for(const q of G.b){if(!q.a)continue;const[bx,by]=bxy(q),nx=Math.max(bx,Math.min(b.x,bx+bw)),ny=Math.max(by,Math.min(b.y,by+BH)),dx=b.x-nx,dy=b.y-ny;
     if(dx*dx+dy*dy<BR*BR){dmg(q,fire?2:1);if(fire&&!q.a)continue;shake=Math.max(shake,2.5);const ox=BR-Math.abs(b.x-(bx+bw/2))+bw/2,oy=BR-Math.abs(b.y-(by+BH/2))+BH/2;if(ox<oy)b.vx=(b.x<bx+bw/2?-1:1)*Math.abs(b.vx);else b.vy=(b.y<by+BH/2?-1:1)*Math.abs(b.vy);break}}
    if(b.y>H+BR*2)return false}
   return true};
  const keys={};
  const update=dt=>{
   G.tm+=dt;hint=Math.max(0,hint-dt);if(shake>0)shake=Math.max(0,shake-dt*30);if(flash>0)flash-=dt;if(G.banT>0)G.banT-=dt;
   for(const k in G.pu)if(G.pu[k]>0)G.pu[k]=Math.max(0,G.pu[k]-dt);
   const tw=G.pu.W>0?1.45:1;pw+=(pwB*tw-pw)*Math.min(1,dt*10);
   const kd=(keys.ArrowRight||keys.d||keys.D?1:0)-(keys.ArrowLeft||keys.a||keys.A?1:0);if(kd)G.px+=kd*900*dt;
   G.px=Math.max(0,Math.min(W-pw,G.px));
   if(G.mode==='ready'){const b=G.balls[0];b.x=G.px+pw/2;b.y=PY-BR-2;G.rdy-=dt;if(G.rdy<=0)launch()}
   else if(G.mode==='play'){
    G.idle+=dt;if(G.idle>(G.left<=4?4:9)){G.idle=G.left<=4?1:5;let bt=null,bd=1e9;for(const z of G.b){if(!z.a)continue;const[zx,zy]=bxy(z),d0=Math.hypot(zx+bw/2-G.balls[0].x,zy+BH/2-G.balls[0].y);if(d0<bd){bd=d0;bt=z}}if(bt){G.home={t:bt,time:3};spark(G.balls[0].x,G.balls[0].y,'#ffe08a',8)}}
    if(G.home){G.home.time-=dt;if(G.home.time<=0||!G.home.t.a)G.home=null;else{const[tx,ty]=bxy(G.home.t),v=vm();for(const bb of G.balls){const dx=tx+bw/2-bb.x,dy=ty+BH/2-bb.y,d=Math.hypot(dx,dy)||1;bb.vx=dx/d*v;bb.vy=dy/d*v}}}
    for(let i=G.balls.length-1;i>=0;i--){const b=G.balls[i];b.tr.push([b.x,b.y]);if(b.tr.length>14)b.tr.shift();if(!ballStep(b,dt))G.balls.splice(i,1)}
    if(G.mode==='play'&&!G.balls.length){sfx('kill');G.lives--;shake=12;flash=.3;if(G.lives<=0){G.mode='over';fin=2;banner('GAME OVER',2)}else{reset();banner('Lives left: '+G.lives,1.4)}}
    else if(G.left<=0){G.mode='clear';fin=1.8;G.sc+=100*(G.lvl+1);C.sc&&C.sc(G.sc);banner('LEVEL CLEARED!  +'+100*(G.lvl+1),1.8);spark(W/2,H*.4,'#ffe08a',60)}
    if(G.pu.L>0){G.lt-=dt;if(G.lt<=0){G.lt=.26;G.bolts.push({x:G.px+10,y:PY},{x:G.px+pw-10,y:PY})}}
    for(let i=G.bolts.length-1;i>=0;i--){const q=G.bolts[i];q.y-=900*dt;let hit=false;if(q.y<0)hit=true;else for(const b of G.b){if(!b.a)continue;const[bx,by]=bxy(b);if(q.x>=bx&&q.x<=bx+bw&&q.y<=by+BH&&q.y>=by-6){dmg(b,1);hit=true;break}}if(hit)G.bolts.splice(i,1)}
    for(let i=G.caps.length-1;i>=0;i--){const q=G.caps[i];q.y+=170*dt;if(q.y>=PY-8&&q.y<=PY+PH+10&&q.x>G.px-14&&q.x<G.px+pw+14){apply(q.t);G.caps.splice(i,1)}else if(q.y>H+20)G.caps.splice(i,1)}
   }else{fin-=dt;if(fin<=0){if(G.mode==='clear')nextLevel();else finish()}}
   for(let i=G.pt.length-1;i>=0;i--){const p=G.pt[i];p.vy+=900*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;p.l-=dt;if(p.l<=0)G.pt.splice(i,1)}
   for(let i=G.pops.length-1;i>=0;i--){const p=G.pops[i];p.y-=50*dt;p.l-=dt;if(p.l<=0)G.pops.splice(i,1)}
  };
  const txt=(t,px,py,size,fill,al='left',lw=6)=>{x.textAlign=al;x.font='900 '+size+'px system-ui,sans-serif';x.lineWidth=lw;x.strokeStyle='rgba(10,5,40,.9)';x.strokeText(t,px,py);x.fillStyle=fill;x.fillText(t,px,py)};
  const draw=()=>{
   x.setTransform(1,0,0,1,0,0);x.drawImage(bgc,0,0);x.setTransform(S,0,0,S,0,0);x.lineJoin='round';
   if(shake>0)x.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);
   for(const b of G.b){if(!b.a)continue;const[bx,by]=bxy(b);x.drawImage(brickSpr(b),bx-2,by-2,bw+4,BH+6);
    if(b.hp<b.m){x.strokeStyle='rgba(0,0,0,.5)';x.lineWidth=1.5;x.beginPath();const o=(b.k*7+b.r*3)%5;x.moveTo(bx+bw*.3+o,by+2);x.lineTo(bx+bw*.45,by+BH*.45);x.lineTo(bx+bw*.38,by+BH*.7);x.lineTo(bx+bw*.55,by+BH-2);x.moveTo(bx+bw*.45,by+BH*.45);x.lineTo(bx+bw*.7,by+BH*.35);x.stroke()}}
   if(G.shield){x.save();x.shadowColor='#b7a6ff';x.shadowBlur=14;x.fillStyle='rgba(183,166,255,.85)';x.fillRect(MX/2,SHY,W-MX,3);x.restore()}
   for(const q of G.caps){const cc=PUC[q.t];x.save();x.shadowColor=cc[0];x.shadowBlur=14;const gr=x.createLinearGradient(0,q.y-11,0,q.y+11);gr.addColorStop(0,cc[0]);gr.addColorStop(1,cc[1]);x.fillStyle=gr;rr(x,q.x-24,q.y-11,48,22,11);x.fill();x.restore();x.fillStyle='rgba(255,255,255,.4)';rr(x,q.x-18,q.y-9,36,5,3);x.fill();txt(q.t,q.x,q.y+6,15,'#fff','center',3)}
   x.globalCompositeOperation='lighter';
   for(const q of G.bolts){const gr=x.createLinearGradient(0,q.y,0,q.y+28);gr.addColorStop(0,'rgba(255,120,220,1)');gr.addColorStop(1,'rgba(255,120,220,0)');x.fillStyle=gr;x.fillRect(q.x-2,q.y,4,28)}
   for(const b of G.balls){const f=G.pu.F>0,col=f?'255,150,60':'180,160,255';for(let i=0;i<b.tr.length;i++){const q=b.tr[i],t=i/b.tr.length;x.fillStyle=`rgba(${col},${.3*t})`;x.beginPath();x.arc(q[0],q[1],BR*(.35+.65*t),0,TAU);x.fill()}x.globalAlpha=.9;x.drawImage(haloS,b.x-BR*3.2,b.y-BR*3.2,BR*6.4,BR*6.4);x.globalAlpha=1}
   x.globalCompositeOperation='source-over';
   for(const p of G.pt){x.globalAlpha=Math.max(0,p.l/p.m);x.fillStyle=p.c;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillRect(-p.s/2,-p.s/2,p.s,p.s);x.restore()}x.globalAlpha=1;
   {const wd=G.pu.W>0,ls=G.pu.L>0,c1=ls?'#ff9ae6':wd?'#8ae6ff':'#d2c6ff',c2=ls?'#c0309a':wd?'#2a9fd0':'#8b6bff',c3=ls?'#60104a':wd?'#0e4a80':'#4b2fc2',gr=x.createLinearGradient(0,PY,0,PY+PH);gr.addColorStop(0,c1);gr.addColorStop(.5,c2);gr.addColorStop(1,c3);x.save();x.shadowColor=c2;x.shadowBlur=20;x.fillStyle=gr;rr(x,G.px,PY,pw,PH,9);x.fill();x.restore();x.fillStyle='rgba(255,255,255,.45)';rr(x,G.px+8,PY+3,pw-16,4,2);x.fill();x.fillStyle='#fff';[G.px+10,G.px+pw-10].forEach(lx=>{x.beginPath();x.arc(lx,PY+PH/2+1,2.2,0,TAU);x.fill()})}
   for(const b of G.balls){const g3=x.createRadialGradient(b.x-3,b.y-3,1,b.x,b.y,BR);if(G.pu.F>0){g3.addColorStop(0,'#fff6d0');g3.addColorStop(1,'#ff8a2a')}else{g3.addColorStop(0,'#fff');g3.addColorStop(1,'#cfc4ff')}x.fillStyle=g3;x.beginPath();x.arc(b.x,b.y,BR,0,TAU);x.fill()}
   for(const p of G.pops){x.globalAlpha=Math.max(0,Math.min(1,p.l*1.6));txt(p.t,p.x,p.y,19,p.col,'center',4)}x.globalAlpha=1;
   txt('SCORE '+G.sc,24,50,30,'#fff');txt('BEST '+Math.max(BEST,G.sc),26,72,14,'#ffe9a8','left',4);
   txt('LEVEL '+(Math.min(G.lvl,NL-1)+1)+' / '+NL,W/2,W<500?78:44,W<500?16:20,'#d9ceff','center',5);
   txt('♥'.repeat(Math.max(0,G.lives)),W-24,50,26,'#ff5a68','right',5);
   {let yy=90,xx=26;for(const k in G.pu){if(G.pu[k]<=0)continue;const cc=PUC[k],mx={W:12,S:10,F:8,L:10}[k];x.fillStyle='rgba(0,0,0,.5)';rr(x,xx,yy-8,64,12,6);x.fill();x.fillStyle=cc[0];rr(x,xx,yy-8,Math.max(6,64*G.pu[k]/mx),12,6);x.fill();txt(k,xx+32,yy+2,11,'#fff','center',3);xx+=72}}
   if(G.combo>=4){const m=mult(),pu=1+.06*Math.sin(G.tm*14);x.save();x.translate(W/2,74);x.scale(pu,pu);txt('COMBO x'+m,0,0,18,m>=4?'#ff9a4a':'#ffe08a','center',5);x.restore()}
   if(G.banT>0){x.globalAlpha=Math.min(1,G.banT*2);txt(G.ban,W/2,H*.5,46,'#ffe9a8','center',9);x.globalAlpha=1}
   if(hint>0&&G.mode==='ready'){x.globalAlpha=Math.min(1,hint);txt('Move paddle · tap / Space to launch',W/2,H*.62,22,'#ffe9a8','center',6);x.globalAlpha=1}
   if(flash>0){x.fillStyle=`rgba(255,255,255,${Math.min(.35,flash)})`;x.fillRect(0,0,W,H)}
   x.setTransform(1,0,0,1,0,0)};
  const toX=e=>{const r=el.getBoundingClientRect();return(e.clientX-r.left)*(W/r.width)};
  const pm=e=>{G.px=Math.max(0,Math.min(W-pw,toX(e)-pw/2))};
  const pd=e=>{pm(e);launch()};
  const kdn=e=>{keys[e.key]=1;if(e.key.indexOf('Arrow')===0||e.key===' ')e.preventDefault();if(e.key===' '||e.key==='ArrowUp'||e.key==='Enter')launch()},kup=e=>{keys[e.key]=0};
  const frame=t=>{raf=requestAnimationFrame(frame);if(PVT.paused){last=0;return}const dt=last?Math.min(.034,(t-last)/1000):0;last=t;update(dt);draw()};
  {const r0=el.getBoundingClientRect();W=Math.max(240,r0.width)/Math.max(240,r0.height)*H;cols=Math.max(8,Math.min(14,Math.floor(W/84)))}
  build();pw=pwB;mkLevel();reset();banner('LEVEL 1',1.6);C.sc&&C.sc(0);C.dbg&&C.dbg(G,{update,draw});draw();
  const ro=new ResizeObserver(()=>{build();G.px=Math.max(0,Math.min(W-pw,G.px));draw()});ro.observe(el);
  el.addEventListener('pointermove',pm);el.addEventListener('pointerdown',pd);window.addEventListener('keydown',kdn);window.addEventListener('keyup',kup);
  raf=requestAnimationFrame(frame);
  return()=>{cancelAnimationFrame(raf);ro.disconnect();el.removeEventListener('pointermove',pm);el.removeEventListener('pointerdown',pd);window.removeEventListener('keydown',kdn);window.removeEventListener('keyup',kup)}
 },[]);
 return html`<div class="flp" ref=${wrap}><canvas ref=${cv}></canvas></div>`;
}
