/* PintuVerse - Game: Rider Pro Rivals */
/*RIVALS*/
/* ===== Rider Pro Rivals: 4-car Grand Prix race (Moto Rider Pro theme) ===== */
const RV_TH=[
 {n:'HIGHWAY DAY',k:'#ffd23f',sk:['#2f7fd6','#8cc3ea','#ffe3a8'],sun:'#fff3c4',sy:.34,g:['#4f8f3a','#477f33'],rd:['#4a4b52','#43444b'],rb:['#e8e8ee','#d33a3a'],ln:'#f2f2f2',fog:'#cfe4ee',hl:['#6f9f8a','#3f7a52'],ob:'tree',night:0},
 {n:'NEON NIGHT CITY',k:'#ff4fd8',sk:['#04051a','#1a1450','#7a2f8a'],sun:'#e8f0ff',sy:.3,g:['#1d1d28','#191923'],rd:['#2a2b34','#24252d'],rb:['#ffd23f','#2a2a30'],ln:'#ffd23f',fog:'#4a2a7a',hl:['#0f0f33','#1a1a52'],ob:'lamp',night:1},
 {n:'DESERT SUNSET',k:'#ff9a6a',sk:['#2a1060','#d9487a','#ffb36b'],sun:'#ffe0b0',sy:.8,g:['#d8a863','#cc9b57'],rd:['#5a5a60','#525258'],rb:['#f0e0c0','#c9763a'],ln:'#ffffff',fog:'#f2b98a',hl:['#9a5a6a','#7a4560'],ob:'cactus',night:0}];
const RV_LV={easy:{cs:.28,mis:.05,nt:.5,rb:.04,m:1,n:5,od:.2,lg:.02,am:.25},medium:{cs:.2,mis:.03,nt:.8,rb:.04,m:1.6,n:7,od:.3,lg:.035,am:.45},hard:{cs:.12,mis:.015,nt:1,rb:.03,m:2.2,n:9,od:.38,lg:.05,am:.7},legend:{cs:.06,mis:.007,nt:1.2,rb:.03,m:3,n:11,od:.46,lg:.065,am:1}};
function Rival({lv,onEnd}){
 const cv=useRef(),wrap=useRef(),[go,setGo]=useState(false),[bt,setBt]=useState(28),K=useRef({l:0,r:0,g:0,b:0,n:0,m:0,mp:0,hold:1,ac:null}).current;
 const start=()=>{if(K.hold){K.hold=0;setGo(true);K.ac&&K.ac()}};
 const hold=(k,v)=>e=>{try{e.preventDefault()}catch(_){}K[k]=v;start()};
 const tp=e=>{try{e.preventDefault();const b=e.currentTarget.getBoundingClientRect(),lf=e.clientX-b.left<b.width/2;K.l=lf?1:0;K.r=lf?0:1;e.currentTarget.setPointerCapture&&e.currentTarget.setPointerCapture(e.pointerId)}catch(_){}};
 const tu=()=>{K.l=0;K.r=0};
 useEffect(()=>{
  const LV0=RV_LV[lv]||RV_LV.medium,LAP=3600,LAPS=3,VM=330,PD=.13;
  let W=960,H=540,HY=216,HH=324,FD=2592,RWf=1.8,DR=1,YP=470;
  const c=cv.current,box=wrap.current,x=c.getContext('2d'),R=Math.random,cl=(v,a,b)=>v<a?a:v>b?b:v,PI2=Math.PI*2;
  const hs=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)};
  const TC=z=>{const a=z/LAP*PI2,v=Math.sin(a*3+.4)*.7+Math.sin(a*5+1.3)*.45+Math.sin(a*2)*.25,m=Math.abs(v)-.22;return (m<=0?0:Math.sign(v)*Math.min(1,m/.75))*(1+.16*cl(z/LAP,0,LAPS))};
  const fit=()=>{const bw=box.clientWidth||window.innerWidth,bh=box.clientHeight||window.innerHeight,asp=Math.min(2.3,bw/bh);
   if(asp>=.78){H=540;W=Math.round(540*asp)}else{W=420;H=Math.round(420/asp)}
   const cw=Math.min(bw,bh*2.3),ch=bh;DR=Math.min(4,Math.max(1,cw/W*(window.devicePixelRatio||1),(asp>=.78?1920:1080)/W));
   c.width=Math.round(W*DR);c.height=Math.round(H*DR);c.style.width=cw+'px';c.style.height=ch+'px';x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
   HY=Math.round(H*.4);HH=H-HY;FD=HH*8;RWf=Math.min(W*.62,HH*2.2)/HH;YP=H-Math.round(H*PD);setBt(bh>bw?28:Math.round(96*ch/H)+10)};
  fit();const ro=new ResizeObserver(()=>fit());ro.observe(box);
  let mine='#ff2d55';try{mine=BK[GS.g.sel].c||mine}catch(e){}
  const mk=(id,name,col,z,xx,vmax,isP,sty)=>({id,name,col,z,x:xx,tx:xx,v:0,vmax,isP,sty,lt:1+R()*3,fin:0,nit:R()*40,nb:0,slip:0,crash:0,ct:0,cdir:1,inv:0,mcd:4+R()*6});
  const NMS=[['JUGAADU','#27d3ff',1],['MIRCHI','#ffb020',2],['CHAI LOVER','#b6ff00',3],['PAPA KI PARI','#ff6bd6',0],['MOTU SETH','#9b7bff',1],['NAGIN','#2ee59d',2],['GUSSA GUPTA','#ff7a3d',3],['BHOOT NATH','#e6ecff',0],['TOOFAN TAU','#4f7bff',1],['PAPPU','#c9a227',2],['SUSTU LAL','#00e0c6',3]];
  const grid=i=>({z:-3-5*Math.floor(i/2),x:i%2?.5:-.5}),cars=[];
  /* sirf cricketers: level ke hisaab se, har race shuffle */
  const PN=(lv==='easy'?['SHUBMAN GILL','RISHABH PANT','JAISWAL','RINKU SINGH','ISHAN KISHAN','SANJU SAMSON','ARSHDEEP','TILAK VARMA','RUTURAJ','ABHISHEK','KULDEEP','SIRAJ']:lv==='legend'?['SACHIN','MS DHONI','VIRAT KOHLI','KAPIL DEV','BRIAN LARA','PONTING','SEHWAG','DRAVID','GANGULY','WARNE','MURALITHARAN','WASIM AKRAM']:lv==='hard'?['MS DHONI','VIRAT KOHLI','ROHIT SHARMA','BUMRAH','HARDIK PANDYA','DE VILLIERS','CHRIS GAYLE','YUVRAJ','DALE STEYN','BEN STOKES','BABAR AZAM','RASHID KHAN']:['KL RAHUL','HARDIK PANDYA','BUMRAH','JADEJA','SURYAKUMAR','SHAMI','WILLIAMSON','BEN STOKES','BABAR AZAM','RASHID KHAN','ROOT','CUMMINS']).slice();
  for(let i=PN.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[PN[i],PN[j]]=[PN[j],PN[i]]}
  for(let i=0;i<LV0.n;i++){const g=grid(i),q=NMS[i%NMS.length];cars.push(mk(i+1,PN[i%PN.length],q[1],g.z,g.x,VM,0,q[2]))}
  {const g=grid(LV0.n);cars.unshift(mk(0,'YOU',mine,g.z,g.x,VM,1,0))}
  const P=cars[0];
  {const LIV={'JUGAADU':['#2b6cff','#8a4dff',3],'MIRCHI':['#ff3d2e','#ffffff',2],'CHAI LOVER':['#101018','#b6ff00',0],'PAPA KI PARI':['#8a4dff','#ffffff',5],'MOTU SETH':['#f2f2f8','#ffd23f',1],'NAGIN':['#0a3d62','#ffd23f',4],'GUSSA GUPTA':['#ffb020','#ffe14a',3],'BHOOT NATH':['#7fb8ff','#ffffff',2],'TOOFAN TAU':['#27d3ff','#ffffff',5],'PAPPU':['#101018','#ff2d55',1],'SUSTU LAL':['#2ee59d','#b6ff00',3]};
   cars.forEach((q,i)=>{const l=i&&Object.values(LIV)[(i-1)%NMS.length];if(l){q.c2=l[0];q.c3=l[1];q.lv=l[2]}});
   const iv=hx=>'#'+(0xffffff-parseInt(hx.slice(1),16)).toString(16).padStart(6,'0');
   P.c2='#ffffff';P.c3='#ffd23f';P.lv=0}
  const S={t:0,cd:3.4,go:0,rt:0,nit:30,th:0,lap:1,rank:cars.length,ov:0,shake:0,off:0,dr:0,ban:{t:0},pops:[],over:0,fin:0,sent:0,last:performance.now(),bgx:0,rew:0,sc:0,bump:0,top:0,pt:[],cr:0,wall:0,scT:0,fire:0,psx:0,psy:0,pw:60,flash:0,bst:0,bv:0,slw:0,fl:null,stun:0,stunT:0,cdirP:1,mis:3,ms:[],mcd:0,lock:null,warn:null,wb:0};
  const off=new Float32Array(2000),hwA=new Float32Array(2000);
  let ac=null,A={};
  K.ac=()=>{try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();
   const m=ac.createGain();m.gain.value=0;const cp=ac.createDynamicsCompressor();cp.threshold.value=-20;cp.knee.value=18;cp.ratio.value=6;cp.attack.value=.004;cp.release.value=.2;m.connect(cp);cp.connect(ac.destination);
   const f=ac.createBiquadFilter();f.type='lowpass';f.Q.value=4;f.frequency.value=600;const ws=ac.createWaveShaper(),wc=new Float32Array(256);for(let i=0;i<256;i++)wc[i]=Math.tanh(((i/255)*2-1)*1.5);ws.curve=wc;f.connect(ws);ws.connect(m);
   const osc=(t,g,dst)=>{const o=ac.createOscillator(),gg=ac.createGain();o.type=t;gg.gain.value=g;o.connect(gg);gg.connect(dst);o.start();return o};
   const o1=osc('sawtooth',.5,f),o2=osc('square',.12,f),o3=osc('sawtooth',.17,f),o4=osc('triangle',.65,f);
   const rf=ac.createBiquadFilter();rf.type='lowpass';rf.frequency.value=800;const rg=ac.createGain();rg.gain.value=0;rf.connect(rg);
   const pan=ac.createStereoPanner?ac.createStereoPanner():null;if(pan){rg.connect(pan);pan.connect(m)}else rg.connect(m);
   const r1=osc('sawtooth',.5,rf),r2=osc('square',.2,rf);
   const nb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
   const ns=ac.createBufferSource();ns.buffer=nb;ns.loop=true;const bp=ac.createBiquadFilter();bp.type='bandpass';bp.frequency.value=1500;bp.Q.value=.7;
   const pg=ac.createGain();pg.gain.value=0;const wg=ac.createGain();wg.gain.value=0;ns.connect(bp);bp.connect(pg);bp.connect(wg);pg.connect(m);wg.connect(m);ns.start();
   const tg=ac.createGain();tg.gain.value=0;tg.connect(m);const to=osc('sine',.5,tg),to2=osc('triangle',.18,tg);
   const hf=ac.createBiquadFilter();hf.type='highpass';hf.frequency.value=2800;const bg=ac.createGain();bg.gain.value=0;ns.connect(hf);hf.connect(bg);bg.connect(m);
   A={m,f,o1,o2,o3,o4,r1,r2,rf,rg,pan,pg,wg,to,to2,tg,bg,gear:0,thr:0,nO:0,bp}}
   if(ac.state==='suspended')ac.resume()}catch(e){}};
  const rpmOf=v=>{const gs=VM*1.3/6,gi=Math.min(5,Math.floor(v/gs));return{gi,rp:v<2?.12:.22+.78*cl((v-gi*gs)/gs,0,1)}};
  const sound=()=>{if(!A.m)return;try{const t=ac.currentTime,on=SFX.on&&!S.sent;
   const bov=(g,d)=>{if(!A.bg)return;A.bg.gain.cancelScheduledValues(t);A.bg.gain.setValueAtTime(g,t);A.bg.gain.linearRampToValueAtTime(0,t+d)};
   const q=rpmOf(P.v),thr=(K.g&&!K.b&&!S.over)?1:.35;let rp=q.rp;
   if(P.v<2)rp=S.cd>0?.12+(K.g?.55:0)+.02*Math.sin(S.t*40):.12;
   const fq=38+rp*250;A.o1.frequency.setTargetAtTime(fq,t,.05);A.o2.frequency.setTargetAtTime(fq*2.003,t,.05);A.o3.frequency.setTargetAtTime(fq*3.01,t,.05);A.o4.frequency.setTargetAtTime(fq*.5,t,.05);
   A.f.frequency.setTargetAtTime(380+rp*3400*(.45+.55*thr),t,.04);A.f.Q.setTargetAtTime(2+rp*3,t,.1);
   A.m.gain.setTargetAtTime(on?(.13+.12*thr+.06*rp)*(S.over?.4:1):0,t,.08);
   if(q.gi>A.gear&&P.v>20){A.gear=q.gi;A.pg.gain.cancelScheduledValues(t);A.pg.gain.setValueAtTime(.34,t);A.pg.gain.linearRampToValueAtTime(0,t+.2);bov(.2,.16)}else if(q.gi<A.gear)A.gear=q.gi;
   if(A.thr&&!K.g&&P.v>140){A.pg.gain.cancelScheduledValues(t);A.pg.gain.setValueAtTime(.26,t);A.pg.gain.linearRampToValueAtTime(0,t+.3);bov(.55,.42)}
   else if(!K.g&&P.v>170&&R()<.07){A.pg.gain.cancelScheduledValues(t);A.pg.gain.setValueAtTime(.12+R()*.14,t);A.pg.gain.linearRampToValueAtTime(0,t+.07)}
   if(S.fire&&R()<.1){A.pg.gain.cancelScheduledValues(t);A.pg.gain.setValueAtTime(.3,t);A.pg.gain.linearRampToValueAtTime(0,t+.09)}
   A.thr=K.g?1:0;
   A.to.frequency.setTargetAtTime(1500+rp*3600,t,.06);A.to2.frequency.setTargetAtTime(3000+rp*7000,t,.06);A.tg.gain.setTargetAtTime(on&&!S.over?(K.g?.12:.02)*rp*cl(P.v/120,0,1):0,t,.12);
   A.wg.gain.setTargetAtTime(S.nOn?.2:.015+.045*cl(P.v/VM,0,1.3),t,.08);A.bp.frequency.setTargetAtTime(S.nOn?2600:1200+P.v*3,t,.1);
   let n=null,nd=999;cars.forEach(a=>{if(a!==P){const d=Math.abs(a.z-P.z);if(d<nd){nd=d;n=a}}});
   if(n&&nd<90){const rq=rpmOf(n.v),rf0=38+(n.v<2?.12:rq.rp)*250;A.r1.frequency.setTargetAtTime(rf0*(1+cl((P.v-n.v)*.0007,-.08,.08)),t,.05);A.r2.frequency.setTargetAtTime(rf0*2.003,t,.05);A.rf.frequency.setTargetAtTime(500+rq.rp*1800,t,.1);A.rg.gain.setTargetAtTime(on&&!S.over?(.5*cl(1-nd/90,0,1)*(n.nb>0?1.5:1)):0,t,.1);if(A.pan)A.pan.pan.setTargetAtTime(cl((n.x-P.x)*1.2,-1,1),t,.1)}else A.rg.gain.setTargetAtTime(0,t,.1)}catch(e){}};
  const rank=()=>1+cars.filter(a=>a!==P&&a.z>P.z).length;
  const pop=(s,col)=>S.pops.push({s,col,l:1.3,y:H*.3});
  const banner=(t,sub,col)=>{S.ban={t:2.8,txt:t,sub,col}};
  const T=(s,px,py,sz,col,al,st)=>{x.font='italic 900 '+sz+'px Impact,"Arial Black",system-ui,sans-serif';x.textAlign=al||'left';x.textBaseline='alphabetic';if(st!==0){x.lineWidth=Math.max(2,sz*.14);x.lineJoin='round';x.strokeStyle='rgba(0,0,0,.7)';x.strokeText(s,px,py)}x.fillStyle=col;x.fillText(s,px,py)};
  const rr=(a,b,w,h,r)=>{x.beginPath();x.roundRect(a,b,w,h,r)};
  const drawCar=(sx,by,w,col,br,isP,nOn,nm,sty,fire,c2,c3,lv)=>{
   {x.save();x.translate(sx,by);x.scale(1,.2);const sh=x.createRadialGradient(0,0,w*.15,0,0,w*.68);sh.addColorStop(0,'rgba(0,0,0,.6)');sh.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=sh;x.fillRect(-w,-w,w*2,w*2);x.restore()}
   const h=w*.46;sty=sty|0;x.save();c2=c2||col;c3=c3||c2;lv=lv|0;let bf=col,rf=col,wf=col;
   if(lv>=2){const gd=x.createLinearGradient(sx-w*.47,0,sx+w*.47,0);
    if(lv===2){gd.addColorStop(0,col);gd.addColorStop(1,c2)}
    else if(lv===3){gd.addColorStop(0,col);gd.addColorStop(.5,c2);gd.addColorStop(1,c3)}
    else if(lv===5){gd.addColorStop(0,col);gd.addColorStop(.5,col);gd.addColorStop(.5,c2);gd.addColorStop(1,c2)}
    else{for(let k=0;k<4;k++)gd.addColorStop(k/3,'hsl('+Math.round((S.t*90+k*90)%360)+',92%,56%)')}
    bf=gd;rf=gd;wf=gd}else if(lv===1){rf=c2;wf=c2}
   x.fillStyle='rgba(0,0,0,.42)';x.beginPath();x.ellipse(sx,by,w*.66,w*.075,0,0,PI2);x.fill();
   const gl=x.createRadialGradient(sx,by-h*.1,w*.1,sx,by-h*.1,w*.8);const gc=(lv&&c2.length===7&&c2[0]==='#')?c2:col;gl.addColorStop(0,gc+'99');gl.addColorStop(1,gc+'00');x.fillStyle=gl;x.beginPath();x.ellipse(sx,by-h*.05,w*.82,w*.15,0,0,PI2);x.fill();
   if(nOn){[-.2,.2].forEach(k=>{x.fillStyle='#7fd0ff';x.globalAlpha=.9;x.beginPath();x.moveTo(sx+w*k-w*.05,by-h*.3);x.lineTo(sx+w*k,by+w*(.14+R()*.2));x.lineTo(sx+w*k+w*.05,by-h*.3);x.fill();x.fillStyle='#fff';x.beginPath();x.moveTo(sx+w*k-w*.022,by-h*.3);x.lineTo(sx+w*k,by+w*(.04+R()*.08));x.lineTo(sx+w*k+w*.022,by-h*.3);x.fill();x.globalAlpha=1})}
   x.fillStyle='#07070c';rr(sx-w*.52,by-h*.6,w*.19,h*.6,w*.04);x.fill();rr(sx+w*.33,by-h*.6,w*.19,h*.6,w*.04);x.fill();
   x.fillStyle='#2b2d3a';x.fillRect(sx-w*.5,by-h*.5,w*.15,h*.05);x.fillRect(sx+w*.35,by-h*.5,w*.15,h*.05);
   x.fillStyle=bf;x.beginPath();x.moveTo(sx-w*.46,by-h*.2);x.lineTo(sx-w*.47,by-h*.5);x.quadraticCurveTo(sx-w*.47,by-h*.66,sx-w*.36,by-h*.68);x.lineTo(sx+w*.36,by-h*.68);x.quadraticCurveTo(sx+w*.47,by-h*.66,sx+w*.47,by-h*.5);x.lineTo(sx+w*.46,by-h*.2);x.closePath();x.fill();
   x.save();x.clip();{const sg=x.createLinearGradient(0,by-h*.7,0,by-h*.2);sg.addColorStop(0,'rgba(255,255,255,.22)');sg.addColorStop(.4,'rgba(255,255,255,0)');sg.addColorStop(1,'rgba(0,0,0,.38)');x.fillStyle=sg;x.fillRect(sx-w*.5,by-h*.7,w,h*.5)}x.restore();
   x.fillStyle='rgba(255,255,255,.2)';rr(sx-w*.43,by-h*.68,w*.86,h*.08,w*.04);x.fill();
   const cw=[.3,.26,.34,.28][sty],ct=[.2,.16,.24,.18][sty];
   x.fillStyle=rf;x.beginPath();x.moveTo(sx-w*cw,by-h*.66);x.quadraticCurveTo(sx-w*ct,by-h*1.0,sx-w*(ct-.04),by-h*1.0);x.lineTo(sx+w*(ct-.04),by-h*1.0);x.quadraticCurveTo(sx+w*ct,by-h*1.0,sx+w*cw,by-h*.66);x.closePath();x.fill();
   x.save();x.clip();{const sg=x.createLinearGradient(0,by-h*1.0,0,by-h*.66);sg.addColorStop(0,'rgba(255,255,255,.3)');sg.addColorStop(1,'rgba(0,0,0,.22)');x.fillStyle=sg;x.fillRect(sx-w*.5,by-h*1.0,w,h*.36)}x.restore();
   x.fillStyle='#0a1024';x.beginPath();x.moveTo(sx-w*(cw-.05),by-h*.7);x.lineTo(sx-w*(ct-.02),by-h*.93);x.lineTo(sx+w*(ct-.02),by-h*.93);x.lineTo(sx+w*(cw-.05),by-h*.7);x.closePath();x.fill();
   x.fillStyle='rgba(150,200,255,.3)';x.beginPath();x.moveTo(sx-w*(ct-.02),by-h*.92);x.lineTo(sx-w*.04,by-h*.92);x.lineTo(sx-w*.1,by-h*.72);x.lineTo(sx-w*(cw-.06),by-h*.72);x.fill();
   if(sty===2||sty===3){x.fillStyle='rgba(255,255,255,.9)';x.fillRect(sx-w*.035,by-h*1.0,w*.07,h*.34);x.fillRect(sx-w*.035,by-h*.66,w*.07,h*.46)}
   if(lv===0&&c2!==col){x.fillStyle=c2;[-.1,.04].forEach(k=>{x.fillRect(sx+w*k,by-h*1.0,w*.06,h*.07);x.fillRect(sx+w*k,by-h*.68,w*.06,h*.42)})}
   else if(lv===4){x.fillStyle=c2;x.fillRect(sx-w*.46,by-h*.36,w*.92,h*.08);x.fillStyle=c3;x.fillRect(sx-w*.46,by-h*.27,w*.92,h*.04);x.fillStyle=c2;x.fillRect(sx-w*.47,by-h*.6,w*.05,h*.3);x.fillRect(sx+w*.42,by-h*.6,w*.05,h*.3)}
   else if(lv===1){x.fillStyle=c3;x.fillRect(sx-w*.46,by-h*.34,w*.92,h*.04)}
   else if(lv===3||lv===6){x.fillStyle='rgba(255,255,255,.55)';x.fillRect(sx-w*.46,by-h*.34,w*.92,h*.025)}
   const wy=[1.16,1.04,1.22,1.08][sty],ww=[.98,.84,1.02,.9][sty];
   x.fillStyle='#10121c';rr(sx-w*ww/2,by-h*wy,w*ww,h*.07,w*.02);x.fill();x.fillStyle=wf;rr(sx-w*ww/2,by-h*wy-h*.02,w*ww,h*.03,w*.01);x.fill();
   if(sty!==1){x.fillStyle='#10121c';x.fillRect(sx-w*(ww/2-.06),by-h*wy,w*.04,h*(wy-.9));x.fillRect(sx+w*(ww/2-.1),by-h*wy,w*.04,h*(wy-.9))}
   x.fillStyle='#0b0c14';x.beginPath();x.moveTo(sx-w*.38,by-h*.28);x.lineTo(sx+w*.38,by-h*.28);x.lineTo(sx+w*.3,by-h*.08);x.lineTo(sx-w*.3,by-h*.08);x.closePath();x.fill();
   x.fillStyle=br?'#ff2535':'#b30f20';rr(sx-w*.45,by-h*.56,w*.9,h*.075,w*.02);x.fill();x.fillStyle=br?'#ff5560':'#ff2030';rr(sx-w*.44,by-h*.51,w*.2,h*.1,w*.02);x.fill();rr(sx+w*.24,by-h*.51,w*.2,h*.1,w*.02);x.fill();
   if(br){x.globalAlpha=.45;x.fillStyle='#ff2030';x.beginPath();x.ellipse(sx,by-h*.52,w*.5,h*.16,0,0,PI2);x.fill();x.globalAlpha=1}
   x.fillStyle='#c9ced9';[-.2,.2].forEach(k=>{x.beginPath();x.arc(sx+w*k,by-h*.2,w*.048,0,PI2);x.fill()});x.fillStyle='#1a1c26';[-.2,.2].forEach(k=>{x.beginPath();x.arc(sx+w*k,by-h*.2,w*.03,0,PI2);x.fill()});
   x.fillStyle='#f4f4f4';x.fillRect(sx-w*.08,by-h*.4,w*.16,h*.1);
   if(fire){x.globalCompositeOperation='lighter';const I=R()<.14?1.7:1;[-.2,.2].forEach(k=>{const fx=sx+w*k,fy=by-h*.2,L=w*(.2+.28*R())*I,sp=w*.045*I,dr=(R()-.5)*w*.06,gl=x.createRadialGradient(fx,fy+L*.3,0,fx,fy+L*.3,L*1.3);gl.addColorStop(0,'rgba(255,170,60,.55)');gl.addColorStop(1,'rgba(255,80,0,0)');x.fillStyle=gl;x.fillRect(fx-L*1.4,fy-L*.5,L*2.8,L*2.2);
    [['rgba(255,90,10,.9)',1,1],['rgba(255,200,60,.95)',.62,.75],['rgba(190,235,255,1)',.3,.5]].forEach(c=>{x.fillStyle=c[0];x.beginPath();x.moveTo(fx-sp*c[1],fy);x.lineTo(fx+sp*c[1],fy);x.lineTo(fx+dr*c[2]+k*w*.1,fy+L*c[2]);x.closePath();x.fill()})});x.globalCompositeOperation='source-over'}
   x.restore();
   if(nm&&w>46)T(nm,sx,by-h*1.34,Math.max(9,Math.min(14,w*.17)),col,'center')};
  const scen=(ob,sx,by,ppm,hh,night)=>{
   {x.fillStyle='#8a8fa5';x.fillRect(sx-ppm*.1,by-ppm*8,ppm*.2,ppm*8);x.fillRect(sx-ppm*.1,by-ppm*8,ppm*1.6*(hh>.5?-1:1),ppm*.2);const lx=sx+ppm*1.5*(hh>.5?-1:1);x.fillStyle='#ffe9a8';x.beginPath();x.arc(lx,by-ppm*7.8,ppm*.35,0,PI2);x.fill();if(night){const g=x.createRadialGradient(lx,by-ppm*7.8,0,lx,by-ppm*7.8,ppm*4);g.addColorStop(0,'rgba(255,230,150,.5)');g.addColorStop(1,'rgba(255,230,150,0)');x.fillStyle=g;x.fillRect(lx-ppm*4,by-ppm*12,ppm*8,ppm*8)}}};
  const BN=['RISHAV','PINTUVERSE','MOTO PRO','RISHAV RANJAN','SPEED KING','RIDER PRO','RISHAV','CRICKET STARS'];
  const TH=()=>RV_TH[S.th];
  const SL=80,LNS=[-.6,0,.6],OW={cone:.06,barrel:.09,barrier:.26},LAPI=z=>cl(Math.floor(z/LAP),0,LAPS-1),OBC={};
  const obsIn=i=>{if(i<0)return[];let r=OBC[i];if(r)return r;r=[];const z0=i*SL,li=LAPI(z0);
   if(z0>=300&&z0<LAP*LAPS-250&&z0%LAP>250&&hs(i*1.7+5)<Math.min(.8,LV0.od*(1+.45*li))){const l1=Math.floor(hs(i*2.9+1)*3),mo=(l,s)=>{const h=hs(i*5.3+s);return{z:z0+SL*(.1+.4*hs(i+s*9)),x:LNS[l],t:h<.45?'cone':(h<.75||li<1)?'barrel':'barrier',kn:0,hit:0,kd:1}};
    r.push(mo(l1,2));if(li>0&&hs(i*3.3+9)<.1+.18*li)r.push(mo((l1+1+Math.floor(hs(i*7.1+3)*2))%3,6))}
   return OBC[i]=r};
  const PADC={};const padIn=i=>{if(i<0)return[];let r=PADC[i];if(r)return r;r=[];const z0=i*SL,li=LAPI(z0);
   if(z0>=250&&z0<LAP*LAPS-200){const h=hs(i*4.1+7),h2=hs(i*6.7+3),l=Math.floor(hs(i*2.3+11)*3),zz=z0+SL*(.58+.3*hs(i*8.9+1));
    if(h<.16)r.push({z:zz,x:LNS[l],t:'boost',h:{}});else if(h2<.06+.03*li)r.push({z:zz,x:LNS[l],t:'slow',h:{}})}
   return PADC[i]=r};
  let NB=null;const boom=(g,d,fc)=>{if(!ac||!SFX.on)return;try{const t=ac.currentTime;if(!NB){NB=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const q=NB.getChannelData(0);for(let i=0;i<q.length;i++)q[i]=R()*2-1}
   const b=ac.createBufferSource(),f=ac.createBiquadFilter(),G=ac.createGain();b.buffer=NB;f.type='lowpass';f.frequency.setValueAtTime(fc,t);f.frequency.exponentialRampToValueAtTime(90,t+d);G.gain.setValueAtTime(g,t);G.gain.exponentialRampToValueAtTime(.001,t+d);b.connect(f);f.connect(G);G.connect(ac.destination);b.start(t);b.stop(t+d+.05)}catch(e){}};
  const part=(px,py,n,t,c,sp)=>{if(!px&&!py)return;for(let i=0;i<n&&S.pt.length<320;i++){const an=R()*PI2,s=(.25+R()*.75)*sp,sm=t==='smoke',fi=t==='fire',l=(sm?1.1:fi?.5:.7)*(.6+R()*.6);S.pt.push({x:px+(R()-.5)*sp*.1,y:py,vx:Math.cos(an)*s,vy:Math.sin(an)*s*(sm?.2:1)-((sm||fi)?sp*.5:sp*.3),g:sm?-12:fi?-30:520,l,m:l,t,c,z:(sm?4+R()*4:2+R()*3)*(1+sp/90)})}};
  const crashFx=o=>{S.shake=Math.max(S.shake,12);S.flash=Math.max(S.flash,.5);P.v*=.93;SFX.kill();boom(.9,.5,1500);pop('SIDE CRASH!  +'+Math.round(60*LV0.m),'#ffd23f');part(o.sx,o.sy-(o.pw||30)*.3,26,'spark','#ffd27a',(o.pw||30)*3);part(o.sx,o.sy-(o.pw||30)*.3,12,'deb',o.col,(o.pw||30)*2)};
  const crashP=(dir,msg)=>{if(S.stun>0||P.inv>0||S.over)return 0;S.stun=1;S.stunT=0;S.cdirP=dir||1;S.shake=Math.max(S.shake,15);S.flash=Math.max(S.flash,.7);P.v*=.6;SFX.kill();boom(.9,.5,1500);S.pops.push({s:msg,col:'#ff4d4d',l:1.3,y:H*.42});part(S.psx,S.psy-S.pw*.3,22,'spark','#ffd27a',S.pw*3);part(S.psx,S.psy-S.pw*.3,12,'deb',P.col,S.pw*2);return 1};
  const beep=(f,d)=>{if(!ac||!SFX.on)return;try{const t=ac.currentTime,o=ac.createOscillator(),G=ac.createGain();o.type='square';o.frequency.setValueAtTime(f,t);G.gain.setValueAtTime(.07,t);G.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(G);G.connect(ac.destination);o.start(t);o.stop(t+d+.02)}catch(e){}};
  const drawMs=(sx,y,p,own)=>{const w=Math.max(3,p*.5),h=w*2.6,c=own===P?'#7fe8ff':'#ff4d4d',yy=y-p*.55;
   x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(sx,y,w*.8,w*.2,0,0,PI2);x.fill();
   x.save();x.globalCompositeOperation='lighter';const g=x.createRadialGradient(sx,yy,0,sx,yy,w*3.2);g.addColorStop(0,c+'cc');g.addColorStop(1,c+'00');x.fillStyle=g;x.beginPath();x.arc(sx,yy,w*3.2,0,PI2);x.fill();
   x.fillStyle='rgba(255,190,80,.95)';x.beginPath();x.moveTo(sx-w*.35,yy+h*.5);x.lineTo(sx,yy+h*.5+w*(1.6+R()*1.2));x.lineTo(sx+w*.35,yy+h*.5);x.fill();x.restore();
   x.fillStyle='#e8ecf4';rr(sx-w/2,yy-h*.5,w,h,w*.4);x.fill();
   x.fillStyle=c;x.beginPath();x.moveTo(sx-w/2,yy-h*.5+w*.2);x.lineTo(sx,yy-h*.5-w*.9);x.lineTo(sx+w/2,yy-h*.5+w*.2);x.fill();
   x.beginPath();x.moveTo(sx-w/2,yy+h*.5);x.lineTo(sx-w*1.0,yy+h*.5+w*.5);x.lineTo(sx-w/2,yy+h*.15);x.fill();x.beginPath();x.moveTo(sx+w/2,yy+h*.5);x.lineTo(sx+w*1.0,yy+h*.5+w*.5);x.lineTo(sx+w/2,yy+h*.15);x.fill()};
  const drawPad=(p,d,camX)=>{const d1=d-3.5,d2=d+3.5;if(d1<2.2)return;const bo=p.t==='boost';
   const pt=(dist,xx)=>{const y=HY+FD/dist,ry=cl(Math.round(y),HY+3,H),hw=hwA[ry];return[W/2+off[ry]-camX*hw+xx*hw,y]};
   const A=pt(d1,p.x-.24),B=pt(d1,p.x+.24),C=pt(d2,p.x+.24),D=pt(d2,p.x-.24),lw=Math.max(1,(B[0]-A[0])*.035);
   x.save();x.fillStyle=bo?'rgba(18,170,80,.9)':'rgba(205,55,35,.9)';x.beginPath();x.moveTo(A[0],A[1]);x.lineTo(B[0],B[1]);x.lineTo(C[0],C[1]);x.lineTo(D[0],D[1]);x.closePath();x.fill();
   x.strokeStyle=bo?'#c8ffd9':'#ffd9b8';x.lineWidth=lw;x.stroke();
   x.strokeStyle=bo?'#ffffff':'#ffe27a';x.lineWidth=Math.max(1.5,lw*2.4);x.lineJoin='miter';
   for(let j=0;j<3;j++){const u=bo?((j/3+S.t*.9)%1):(((j/3-S.t*.6)%1)+1)%1,zz=bo?d1+u*5.4:d1+1.3+u*5.4,za=bo?zz+1.3:zz-1.3;
    const L1=pt(zz,p.x-.16),M1=pt(za,p.x),R1=pt(zz,p.x+.16);x.beginPath();x.moveTo(L1[0],L1[1]);x.lineTo(M1[0],M1[1]);x.lineTo(R1[0],R1[1]);x.stroke()}
   x.globalCompositeOperation='lighter';x.globalAlpha=.25+.15*Math.sin(S.t*10);x.fillStyle=bo?'#5dff9a':'#ff6a4a';x.beginPath();x.moveTo(A[0],A[1]);x.lineTo(B[0],B[1]);x.lineTo(C[0],C[1]);x.lineTo(D[0],D[1]);x.closePath();x.fill();x.restore()};
  const hitOb=(o,c)=>{if(o.hit||o.kn)return;const dz=o.z-c.z;if(dz<-1.6||dz>3)return;const dx=o.x-c.x;if(Math.abs(dx)>.2+OW[o.t])return;const sg=dx>=0?1:-1,pl=c.isP,w=S.pw;
   if(o.t==='cone'){o.kn=S.t;o.kd=sg;c.v*=pl?.95:.9;if(pl){S.shake=Math.max(S.shake,4);boom(.25,.15,2500);pop('CONE!','#ffb020');part(S.psx,S.psy-w*.2,8,'deb','#ff6a00',w*1.2)}}
   else if(o.t==='barrel'){o.kn=S.t;o.kd=sg;c.v*=.8;if(pl){S.shake=Math.max(S.shake,9);S.flash=Math.max(S.flash,.3);boom(.5,.3,1800);SFX.kill();pop('BARREL!','#ff6b7a');part(S.psx,S.psy-w*.2,14,'deb','#d63b2f',w*1.6)}}
   else{o.hit=1;c.v*=.45;c.x-=sg*.22;if(pl){S.shake=16;S.flash=.7;boom(.9,.5,1200);SFX.kill();pop('CRASH!','#ff2d55');part(S.psx,S.psy-w*.2,24,'spark','#ffd27a',w*3)}else c.slip=.8}};
  const drawOb=(o,sx,y,p)=>{if(p<.35)return;const ag=o.kn?S.t-o.kn:0;x.save();x.translate(sx+(o.kn?o.kd*ag*p*9:0),y-(o.kn?(5*ag-6.5*ag*ag)*p:0));if(o.kn)x.rotate(o.kd*ag*10);
   if(!o.kn){x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(0,0,p*(o.t==='barrier'?1.4:.6),p*.12,0,0,PI2);x.fill()}
   if(o.t==='cone'){x.fillStyle='#16161c';x.fillRect(-p*.38,-p*.1,p*.76,p*.1);x.fillStyle='#ff6a00';x.beginPath();x.moveTo(-p*.28,-p*.1);x.lineTo(-p*.07,-p);x.lineTo(p*.07,-p);x.lineTo(p*.28,-p*.1);x.fill();x.fillStyle='#fff';x.beginPath();x.moveTo(-p*.2,-p*.4);x.lineTo(p*.2,-p*.4);x.lineTo(p*.15,-p*.58);x.lineTo(-p*.15,-p*.58);x.fill()}
   else if(o.t==='barrel'){x.fillStyle='#d63b2f';x.fillRect(-p*.42,-p*1.15,p*.84,p*1.15);x.fillStyle='#f4f4f4';x.fillRect(-p*.42,-p*.85,p*.84,p*.14);x.fillRect(-p*.42,-p*.38,p*.84,p*.14);x.fillStyle='#8d261f';x.beginPath();x.ellipse(0,-p*1.15,p*.42,p*.1,0,0,PI2);x.fill()}
   else{x.fillStyle='#c9ccd4';x.beginPath();x.moveTo(-p*1.3,0);x.lineTo(-p,-p);x.lineTo(p,-p);x.lineTo(p*1.3,0);x.fill();x.fillStyle='#e23b2e';for(let i=-3;i<3;i+=2){x.beginPath();x.moveTo(p*(i*.4-.05),0);x.lineTo(p*(i*.4+.15),0);x.lineTo(p*(i*.4+.3),-p*.9);x.lineTo(p*(i*.4+.1),-p*.9);x.fill()}x.fillStyle=Math.floor(S.t*5)%2?'#ffb020':'#7a5410';x.beginPath();x.arc(0,-p*1.12,p*.14,0,PI2);x.fill()}
   x.restore()};
  const render=()=>{
   const camX=P.x*.6,camZ=P.z-FD/(YP-HY);
   x.setTransform(DR,0,0,DR,0,0);x.save();
   if(S.shake>0)x.translate((R()-.5)*S.shake,(R()-.5)*S.shake);
   const th=RVBG.sky(x,S.t,Math.abs(S.bgx+P.z*.4),W,HY,TH());let g;
   x.fillStyle=th.g[0];x.fillRect(-10,HY,W+20,HH+10);
   let pd=FD/HH,slope=0,Xw=0;
   for(let y=H;y>=HY+3;y--){const dist=FD/(y-HY),dd=dist-pd;pd=dist;slope+=TC(camZ+dist)*.002*dd;Xw+=slope*dd;const ppm=(y-HY)*RWf/5;off[y]=Xw*ppm;hwA[y]=(y-HY)*RWf}
   for(let y=H;y>=HY+3;y--){
    const dist=FD/(y-HY),zw=camZ+dist,cx=W/2+off[y]-camX*hwA[y]+ (-0),hw=hwA[y],b=Math.floor(zw/14)&1,hgt=1.6;
    x.fillStyle=th.g[b];x.fillRect(0,y,W,hgt);
    x.fillStyle=th.rb[b];x.fillRect(cx-hw*1.13,y,hw*2.26,hgt);
    x.fillStyle=th.rd[b];x.fillRect(cx-hw,y,hw*2,hgt);
    const lz=((zw%LAP)+LAP)%LAP;
    if(lz<6&&zw>0&&zw<LAP*LAPS+6){const sq=hw/6,ph=Math.floor(lz/3);for(let i=0;i<12;i++){x.fillStyle=((i+ph)&1)?'#f5f5f5':'#14141c';x.fillRect(cx-hw+i*sq,y,sq+.6,hgt)}}
    else{const lw=Math.max(1,hw*.022);x.fillStyle=th.ln;x.fillRect(cx-hw*.95,y,lw,hgt);x.fillRect(cx+hw*.95-lw,y,lw,hgt);if(Math.floor(zw/9)%2===0){x.fillRect(cx-hw*.333-lw/2,y,lw,hgt);x.fillRect(cx+hw*.333-lw/2,y,lw,hgt)}}
   }
   for(let y=HY+3;y<=H;y++){const hw=hwA[y],cx=W/2+off[y]-camX*hw,zw=camZ+FD/(y-HY),wh=hw*.085,ww=hw*.07;
    x.fillStyle=(Math.floor(zw/10)&1)?'#d9dce4':'#d6362c';x.fillRect(cx-hw*1.13-ww,y-wh,ww,wh+1.6);x.fillRect(cx+hw*1.13,y-wh,ww,wh+1.6);
    x.fillStyle='rgba(255,255,255,.55)';x.fillRect(cx-hw*1.13-ww,y-wh,ww,Math.max(1,wh*.18));x.fillRect(cx+hw*1.13,y-wh,ww,Math.max(1,wh*.18))}
   g=x.createLinearGradient(0,HY-18,0,HY+HH*.3);g.addColorStop(0,th.fog+'00');g.addColorStop(.25,th.fog+'88');g.addColorStop(1,th.fog+'00');x.fillStyle=g;x.fillRect(0,HY-18,W,HH*.3+18);
   RVBG.shine(x,W,H,HY,off,hwA,camX,th.glow);
   const L=[];
   for(let i=Math.floor((camZ+4)/32),e=Math.floor((camZ+440)/32);i<=e;i++){const d=i*32-camZ;if(d<3)continue;L.push({d,k:0,i})}
   cars.forEach(a=>{const d=a.z-camZ;if(d>3&&d<440&&(a!==P))L.push({d,k:1,a})});
   for(let i=Math.floor((camZ+4)/SL),e=Math.floor((camZ+440)/SL);i<=e;i++)obsIn(i).forEach(o=>{const d=o.z-camZ;if(d>3&&d<440&&!(o.kn&&S.t-o.kn>1.4))L.push({d,k:2,o})});
   S.ms.forEach(m=>{const d=m.z-camZ;if(d>4&&d<440)L.push({d,k:3,m})});
   for(let i=Math.floor((camZ+4)/SL)-1,e=Math.floor((camZ+440)/SL);i<=e;i++)padIn(i).forEach(p=>{const d=p.z-camZ;if(d>5&&d<440)L.push({d:d+4,k:4,p,dd:d})});
   L.push({d:FD/(YP-HY),k:1,a:P});
   L.sort((p,q)=>q.d-p.d);
   L.forEach(o=>{
    const y=HY+FD/o.d;if(y>H+80)return;const ry=cl(Math.round(y),HY+3,H),ppm=(y-HY)*RWf/5,hw=hwA[ry];
    if(o.k===0){const i=o.i,h1=hs(i),h2=hs(i+31),a=(i&1)?1:-1;
     if(ppm*3>2){scen(th.ob,W/2+off[ry]-camX*hw+a*(1.35+h1*.5)*hw,y,ppm,h1,th.night);if(i%2===0)scen(th.ob,W/2+off[ry]-camX*hw-a*(1.4+h2*.5)*hw,y,ppm,h2,th.night)}
     if((i%11===0||i%13===5)&&ppm*7>16){const rs=i%13===5&&i%11!==0,bx=W/2+off[ry]-camX*hw+(rs?-a:a)*(1.9)*hw,bw=ppm*7,bh=ppm*2.6,nm=rs?'RISHAV RANJAN':BN[i%BN.length],rk=nm.indexOf('RISHAV')===0;x.fillStyle='#2a2f45';x.fillRect(bx-ppm*2.6,y-ppm*5.6,ppm*.3,ppm*5.6);x.fillRect(bx+ppm*2.3,y-ppm*5.6,ppm*.3,ppm*5.6);x.fillStyle=rk?'#1a0638':'#0c1030';x.fillRect(bx-bw/2,y-ppm*5.6-bh,bw,bh);x.strokeStyle=rk?'#ff4fd8':'#ffd23f';x.lineWidth=Math.max(1,ppm*.12);x.strokeRect(bx-bw/2,y-ppm*5.6-bh,bw,bh);const fs=Math.max(6,Math.min(ppm*1.2,bw*.9/(nm.length*.55)));if(rk){x.fillStyle='#27d3ff';x.fillRect(bx-bw*.4,y-ppm*5.6-bh*.16,bw*.8,Math.max(1,ppm*.08));x.save();x.shadowColor='#ff4fd8';x.shadowBlur=Math.max(2,ppm*1.2)}T(nm,bx,y-ppm*5.6-bh*.3,fs,rk?'#ffffff':'#ffd23f','center',0);if(rk)x.restore()}}
    else if(o.k===2)drawOb(o.o,W/2+off[ry]-camX*hw+o.o.x*hw,y,ppm);else if(o.k===4)drawPad(o.p,o.dd,camX);else if(o.k===3){const m=o.m,sx=W/2+off[ry]-camX*hw+m.x*hw;m.sx=sx;m.sy=y;drawMs(sx,y,ppm,m.own)}else{const a=o.a,sx=W/2+off[ry]-camX*hw+a.x*hw,w=Math.max(4,ppm*2.15),br=a.isP?(K.b||S.over):(a.brk||0);
     a.sx=sx;a.sy=y;a.pw=w;if(a.isP){S.psx=sx;S.psy=y;S.pw=w;if(S.stun>0){const k=Math.min(1,S.stunT/.8);x.save();x.translate(sx,y-Math.sin(Math.PI*k)*w*.45-w*.23);x.rotate(S.cdirP*k*(PI2+.2));drawCar(0,w*.23,w,a.col,1,1,0,'',a.sty,0,a.c2,a.c3,a.lv);x.restore()}else{if(P.inv>0&&Math.floor(S.t*14)%2)x.globalAlpha=.45;x.save();x.translate(sx,y);x.rotate(cl(((K.r-K.l)*.05),-.06,.06));drawCar(0,0,w,a.col,K.b?1:0,1,S.nOn,'',a.sty,S.fire,a.c2,a.c3,a.lv);x.restore();x.globalAlpha=1}}
     else if(a.crash>0){const ct=a.ct||0,k=Math.min(1,ct/.9),rot=a.cdir*(ct<.9?k*(PI2+.22):.22*Math.min(1,a.crash/.9));x.save();x.translate(sx,y-(ct<.9?Math.sin(Math.PI*k)*w*.55:0)-w*.23);x.rotate(rot);drawCar(0,w*.23,w,a.col,1,0,0,'',a.sty,0,a.c2,a.c3,a.lv);x.restore()}
     else{if(a.inv>0)x.globalAlpha=.5;drawCar(sx,y,w,a.col,br,0,a.nb>0,a.name,a.sty,(a.nb>0||a.v>=VM*.97)?1:0,a.c2,a.c3,a.lv);x.globalAlpha=1}}
   });
   if(S.lock&&S.lock.sx&&!S.over){const a=S.lock,r=Math.max(12,a.pw*.75),cy=a.sy-a.pw*.28,ps=1+.12*Math.sin(S.t*14);x.save();x.translate(a.sx,cy);x.rotate(S.t*2);x.strokeStyle='#ff3b3b';x.lineWidth=2.2;x.beginPath();x.moveTo(0,-r*ps);x.lineTo(r*ps,0);x.lineTo(0,r*ps);x.lineTo(-r*ps,0);x.closePath();x.stroke();x.restore();x.strokeStyle='#ff3b3b';x.lineWidth=2;x.beginPath();x.moveTo(a.sx-r*.5,cy);x.lineTo(a.sx+r*.5,cy);x.moveTo(a.sx,cy-r*.5);x.lineTo(a.sx,cy+r*.5);x.stroke()}
   S.pt.forEach(q=>{const a=cl(q.l/q.m,0,1);if(q.t==='smoke'){x.globalAlpha=a*.5;x.fillStyle=q.c;x.beginPath();x.arc(q.x,q.y,q.z*(2.5-a*1.4),0,PI2);x.fill()}else if(q.t==='fire'){x.globalCompositeOperation='lighter';x.globalAlpha=a*.8;x.fillStyle=q.c;x.beginPath();x.arc(q.x,q.y,q.z*(.6+a),0,PI2);x.fill();x.globalCompositeOperation='source-over'}else if(q.t==='spark'){x.globalAlpha=a;x.strokeStyle='#ffd27a';x.lineWidth=1.6;x.beginPath();x.moveTo(q.x,q.y);x.lineTo(q.x-q.vx*.04,q.y-q.vy*.04);x.stroke()}else{x.globalAlpha=a;x.fillStyle=q.c;x.fillRect(q.x,q.y,q.z,q.z)}});x.globalAlpha=1;
   const vr=cl(P.v/(VM*1.28),0,1);
   if(vr>.45){const cx0=W/2+off[HY+24],n=26;x.strokeStyle='rgba(255,255,255,'+(.1+vr*.2+(S.nOn?.2:0))+')';x.lineWidth=1.2;x.beginPath();for(let i=0;i<n;i++){const a=hs(i+S.t*.0)*PI2,ph=((S.t*(2+vr*3)+hs(i+5))%1),r0=40+ph*ph*W*.7,r1=r0+20+ph*90*vr;x.moveTo(cx0+Math.cos(a)*r0,HY+30+Math.sin(a)*r0*.55);x.lineTo(cx0+Math.cos(a)*r1,HY+30+Math.sin(a)*r1*.55)}x.stroke()}
   x.restore();
   const vg=x.createRadialGradient(W/2,H*.55,H*.4,W/2,H*.55,H*.95);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.28)');x.fillStyle=vg;x.fillRect(0,0,W,H);
    if(S.bl&&S.bl.l>0){const bk=Math.min(W,H)/400;x.save();x.globalAlpha=Math.min(1,S.bl.l*2);x.fillStyle='rgba(120,170,255,'+S.bl.l*.35+')';x.fillRect(0,0,W,H);x.globalCompositeOperation='lighter';x.lineJoin='round';
     S.bl.t.forEach(b=>{const bx=b.sx||W/2,by=b.sy||H*.4,p=[[bx+(Math.random()-.5)*80*bk,0]];for(let j=1;j<9;j++)p.push([bx+(Math.random()-.5)*44*bk*(1-j/9),by*j/9]);p.push([bx,by]);
      [[12,'rgba(60,120,255,.35)'],[5,'#7fe8ff'],[2,'#fff']].forEach(([w,c])=>{x.lineWidth=w*bk;x.strokeStyle=c;x.beginPath();p.forEach((q,j)=>j?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.stroke()});
      x.strokeStyle='#8fe9ff';x.lineWidth=3*bk;x.beginPath();x.ellipse(bx,by,(.75-S.bl.l)*90*bk,(.75-S.bl.l)*28*bk,0,0,7);x.stroke()});x.restore()}
   if(S.flash>0){x.fillStyle='rgba(255,60,60,'+S.flash*.35+')';x.fillRect(0,0,W,H)}
   // HUD
   const rk=S.rank,pad=Math.max(10,W*.012),sc=W<600?.8:1;
   T('POS',pad,22*sc,11*sc,'#ffd23f','left',0);T(rk+'/'+cars.length,pad,58*sc,40*sc,rk===1?'#ffd23f':'#fff','left');
   T('LAP '+Math.min(LAPS,S.lap)+'/'+LAPS,pad,80*sc,14*sc,'#bcd0ff','left');
   const srt=cars.slice().sort((a,b)=>b.z-a.z),rw=srt.slice(0,5);if(srt.indexOf(P)>=5)rw.push(P);rw.forEach((a,i)=>{const yy=100*sc+i*16*sc;x.fillStyle=a.col;x.fillRect(pad,yy-9*sc,4*sc,11*sc);T((srt.indexOf(a)+1)+' '+a.name,pad+9*sc,yy,11*sc,a.isP?'#ffd23f':'#e6ecff','left',a.isP?1:0)});
   const tm=S.rt,mm=Math.floor(tm/60),ss=(tm%60).toFixed(1).padStart(4,'0');T(mm+':'+ss,W/2,24*sc,20*sc,'#fff','center');
   T(RV_TH[S.th].n,W/2,42*sc,10*sc,RV_TH[S.th].k,'center',0);
   const tx=W-16*sc,ty0=H*.26,ty1=H*.64;x.fillStyle='rgba(255,255,255,.2)';x.fillRect(tx-2,ty0,4,ty1-ty0);x.fillStyle='#ffd23f';x.fillRect(tx-6,ty0-2,12,3);
   cars.forEach(a=>{const p=cl(a.z/(LAP*LAPS),0,1);x.fillStyle=a.col;x.beginPath();x.arc(tx,ty1-(ty1-ty0)*p,a.isP?6*sc:4.5*sc,0,PI2);x.fill();if(a.isP){x.strokeStyle='#fff';x.lineWidth=2;x.stroke()}});
   const kmh=Math.round(P.v),bx=W/2;
   T(String(kmh),bx,H-34*sc,44*sc,S.nOn?'#7fe8ff':'#fff','center');T('KM/H',bx,H-18*sc,11*sc,'#ffd23f','center',0);
   const nw=Math.min(240,W*.3);x.fillStyle='rgba(255,255,255,.18)';rr(bx-nw/2,H-12*sc,nw,6*sc,3);x.fill();x.fillStyle=S.nOn?'#7fe8ff':'#ffd23f';rr(bx-nw/2,H-12*sc,nw*S.nit/100,6*sc,3);x.fill();
   {const mx=W-pad;T('MISSILES',mx,22*sc,11*sc,'#ffd23f','right',0);for(let i=0;i<5;i++){const rx=mx-8*sc-i*17*sc,ry0=44*sc,on=i<S.mis;x.globalAlpha=on?1:.25;x.fillStyle=on?'#7fe8ff':'#9aa3c7';rr(rx-4*sc,ry0-12*sc,8*sc,18*sc,3*sc);x.fill();x.beginPath();x.moveTo(rx-4*sc,ry0-11*sc);x.lineTo(rx,ry0-19*sc);x.lineTo(rx+4*sc,ry0-11*sc);x.fill();x.globalAlpha=1}}
   if(S.lock&&!S.over&&S.mis>0)T('LOCKED - FIRE MISSILE!',bx,H*.34+(S.dr?18*sc:0)+(S.nit>=100&&!S.nOn?18*sc:0)+18*sc,13*sc,'#ff4d4d','center');
   if(S.warn&&!S.over){const m=S.warn,ry=Math.round(H-Math.max(46,H*.14)),hw=hwA[ry],sx=W/2+off[ry]-camX*hw+m.x*hw,bl=Math.floor(S.t*8)%2,s=20*sc;x.fillStyle=bl?'#ff2d2d':'#ffd23f';x.beginPath();x.moveTo(sx,ry-s);x.lineTo(sx+s,ry+s*.8);x.lineTo(sx-s,ry+s*.8);x.closePath();x.fill();T('!',sx,ry+s*.6,18*sc,'#000','center',0);if(bl)T('MISSILE BEHIND - CHANGE LANE!',W/2,H*.5,16*sc,'#ff4d4d','center')}
   if(S.bst>0&&!S.over)T('SPEED BOOST',bx,H*.34-40*sc,13*sc,'#2ee59d','center');if(S.slw>0&&!S.over)T('SLOWED',bx,H*.34-40*sc,13*sc,'#ff9a6a','center');
   if(S.dr){T('SLIPSTREAM',bx,H*.34,14*sc,'#7fe8ff','center')}if(S.fire)T('TOP SPEED!',bx,H*.34-20*sc,13*sc,'#ff7a1a','center');
   if(S.nit>=100&&!S.nOn&&!S.over)T('NITRO READY',bx,H*.34+(S.dr?18*sc:0),12*sc,'#ffd23f','center');
   S.pops.forEach(q=>{x.globalAlpha=cl(q.l*1.5,0,1);T(q.s,W/2,q.y,22*sc,q.col,'center');x.globalAlpha=1});
   if(S.ban.t>0){const al=cl(Math.min(S.ban.t/.4,(2.8-S.ban.t)/.3),0,1);x.globalAlpha=al;x.fillStyle='rgba(8,10,30,.72)';rr(W/2-170*sc,H*.17-30*sc,340*sc,64*sc,12);x.fill();x.strokeStyle=S.ban.col;x.lineWidth=2;rr(W/2-170*sc,H*.17-30*sc,340*sc,64*sc,12);x.stroke();T(S.ban.txt,W/2,H*.17+2*sc,26*sc,S.ban.col,'center');T(S.ban.sub,W/2,H*.17+22*sc,11*sc,'#e6ecff','center',0);x.globalAlpha=1}
   window.RVFX&&!K.hold&&RVFX.tick(box,c,{cd:S.cd,go:S.go,v:P.v/VM,over:S.over,rank:S.rank,names:cars.filter(q=>q!==P).map(q=>q.name),win:S.fl&&S.fl[0]&&S.fl[0].name});
   if(S.cd>0){const n=Math.ceil(S.cd-.4);x.fillStyle='rgba(8,10,30,.7)';rr(W/2-70*sc,H*.12,140*sc,40*sc,20);x.fill();for(let i=0;i<3;i++){x.fillStyle=n>i?'#ff2030':'#3a0d12';x.beginPath();x.arc(W/2-36*sc+i*36*sc,H*.12+20*sc,11*sc,0,PI2);x.fill()}if(n>0&&!window.RVFX)T(String(Math.min(3,n)),W/2,H*.42,110*sc,'#ffd23f','center');T('GET READY',W/2,H*.3,16*sc,'#fff','center',0);T('◀ ▶ / A D steer · W gas · S brake · SPACE rocket · B bijli · N nitro',W/2,H*.56,12*sc,'#cfe3ff','center',0)}
   if(S.go>0&&!window.RVFX){x.globalAlpha=cl(S.go*1.5,0,1);T('GO!',W/2,H*.42,110*sc,'#2ee59d','center');x.globalAlpha=1}
   if(S.over){const a=cl(S.fin*1.6,0,1);x.globalAlpha=a;x.fillStyle='rgba(6,8,26,.82)';x.fillRect(0,0,W,H);const pw=Math.min(W*.9,430),py=H*.16;
    T(S.rank===1?'🏆 YOU WON!':'FINISH!',W/2,py+30*sc,40*sc,S.rank===1?'#ffd23f':'#fff','center');T('POSITION '+S.rank+' / '+cars.length,W/2,py+58*sc,18*sc,'#ffd23f','center');
    const sr=S.fl||cars.slice().sort((p,q)=>q.z-p.z),r5=sr.slice(0,5);if(sr.indexOf(P)>=5)r5.push(P);r5.forEach((q,i)=>{const yy=py+90*sc+i*26*sc;x.fillStyle=q.isP?'rgba(255,210,63,.18)':'rgba(255,255,255,.07)';rr(W/2-pw/2,yy-17*sc,pw,23*sc,8);x.fill();x.fillStyle=q.col;x.fillRect(W/2-pw/2+8,yy-12*sc,5*sc,13*sc);T((sr.indexOf(q)+1)+'. '+q.name,W/2-pw/2+22,yy,14*sc,q.isP?'#ffd23f':'#fff','left',0)});
    T('SCORE '+S.sc,W/2,py+98*sc+r5.length*26*sc,22*sc,'#fff','center');T('+$'+S.rew+' garage cash · '+S.cr+' rival crashes',W/2,py+120*sc+r5.length*26*sc,12*sc,'#2ee59d','center',0);x.globalAlpha=1}
  };
  const prs=e=>{if(e.repeat)return;start()};
  const key=(e,v)=>{const k=e.key.toLowerCase();let h=1;if(k==='arrowleft'||k==='a')K.l=v;else if(k==='arrowright'||k==='d')K.r=v;else if(k==='arrowup'||k==='w')K.g=v;else if(k==='arrowdown'||k==='s')K.b=v;else if(k==='n'||k==='shift')K.n=v;else if(k===' '||k==='m'||k==='f'||k==='x')K.m=v;else if(k==='b'||k==='e')K.z=v;else h=0;if(h)e.preventDefault()};
  const kd=e=>{start();key(e,1)},ku=e=>key(e,0);
  window.addEventListener('keydown',kd);window.addEventListener('keyup',ku);
  const dt0=.016;let tm=null,raf=0,lastBump=0;
  const tick=()=>{
   const now=performance.now();let dt=Math.min(.05,(now-S.last)/1000);S.last=now;if(dt<=0)return;S.t+=dt;
   if(!K.hold&&S.cd>0){const p0=Math.ceil(S.cd-.4);S.cd-=dt;if(Math.ceil(S.cd-.4)!==p0&&S.cd>0)SFX.click();if(S.cd<=0){S.go=1;SFX.win();banner('LAP 1/'+LAPS,RV_TH[0].n,RV_TH[0].k)}}
   if(S.go>0)S.go-=dt;
   const run=S.cd<=0&&!S.over;if(run)S.rt+=dt;
   if(S.shake>0)S.shake=Math.max(0,S.shake-dt*22);if(S.flash>0)S.flash-=dt*2.2;if(S.ban.t>0)S.ban.t-=dt;S.pops.forEach(q=>{q.l-=dt;q.y-=30*dt});S.pops=S.pops.filter(q=>q.l>0);S.pt.forEach(q=>{q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=q.g*dt;q.l-=dt});S.pt=S.pt.filter(q=>q.l>0);
   // player
   const stn=S.stun>0;if(stn){S.stun-=dt;S.stunT+=dt;if(S.stun<=0){S.stun=0;P.inv=1.8}}else if(P.inv>0)P.inv-=dt;
   if(stn){if(R()<.6)part(S.psx,S.psy-S.pw*.3,1,'smoke','#555',S.pw*.8);if(R()<.25)part(S.psx,S.psy-S.pw*.2,1,'fire','#ff8a20',S.pw*.6)}
   const c0=TC(P.z),sM=stn?0:K.r-K.l;let vm=VM*(S.off?.45:1),nOn=false;
   if(run&&!stn&&K.n&&S.nit>0&&P.v>60){nOn=true;S.nit=Math.max(0,S.nit-30*dt);vm*=1.28}
   S.dr=0;if(run)cars.forEach(a=>{if(a!==P&&a.z>P.z+4&&a.z-P.z<38&&Math.abs(a.x-P.x)<.42&&P.v>110)S.dr=1});
   if(S.dr){vm*=1.05;S.nit=Math.min(100,S.nit+14*dt)}
   S.nOn=nOn;
   if(S.bst>0){S.bst-=dt;vm=Math.max(vm,S.bv)}if(S.slw>0){S.slw-=dt;vm=Math.min(vm,VM*.38)}
   if(run){if(stn){P.v=Math.max(0,P.v-(P.v*1.6+20)*dt)}else if(K.b){P.v=Math.max(0,P.v-240*dt)}else if(K.g||S.auto||S.bst>0){P.v=Math.min(vm,P.v+(18+(vm-P.v)*.28)*dt*(nOn?1.8:1))}else P.v=Math.max(0,P.v-(10+P.v*.07)*dt);if(P.v>vm)P.v=Math.max(vm,P.v-(S.slw>0?260:120)*dt)}
   else if(S.over)P.v=Math.max(70,P.v-70*dt);else P.v=0;
   if(run){P.x+=sM*2.1*(.3+.7*Math.min(1,P.v/140))*dt-c0*Math.pow(Math.min(P.v/VM,1.45),2)*1.15*dt;if(stn)P.x+=S.cdirP*.3*dt}
   else if(S.over)P.x+=(0-P.x)*dt*1.5;
   S.off=0;
   if(Math.abs(P.x)>.86){const sg=P.x>0?1:-1;P.x=sg*.86;if(run&&P.v>25){if(!S.wall){S.wall=1;if(P.v>120){S.shake=Math.max(S.shake,9);S.flash=Math.max(S.flash,.35);P.v*=.9;P.x-=sg*.05;boom(.5,.25,2000);pop('WALL!','#ff9a6a')}}
    P.v*=1-.55*dt;S.shake=Math.max(S.shake,3);part(S.psx+sg*S.pw*.5,S.psy-S.pw*.1,2,'spark','#ffd27a',S.pw*2.5);S.scT-=dt;if(S.scT<=0){S.scT=.08;boom(.07,.1,4500)}}}else S.wall=0;
   P.z+=P.v/3.6*dt;S.bgx+=TC(P.z)*P.v*dt*.5;if(P.v>S.top)S.top=P.v;S.fire=(run&&P.v>=VM*.965)?1:0;if(S.fire)S.shake=Math.max(S.shake,.9);if(run)for(let i=Math.floor(P.z/SL)-1;i<=Math.floor(P.z/SL)+1;i++)obsIn(i).forEach(o=>hitOb(o,P));
   // AI
   cars.forEach(a=>{if(a.isP)return;
    if(!run&&!S.over){a.v=0;return}
    if(a.crash>0){a.crash-=dt;a.ct+=dt;a.v=Math.max(0,a.v-(a.ct<.9?60:150)*dt);if(a.ct<.7)a.x=cl(a.x+a.cdir*1.1*dt,-.84,.84);a.z+=a.v/3.6*dt;const pw=a.pw||20;if(R()<.55)part(a.sx,a.sy-pw*.3,1,'smoke','#555',pw*.8);if(R()<.2)part(a.sx,a.sy-pw*.2,1,'fire','#ff8a20',pw*.6);if(a.crash<=0){a.crash=0;a.inv=2.2;a.nb=0;a.tx=cl(a.x,-.6,.6)}return}
    if(a.inv>0)a.inv-=dt;
    const gap=a.z-P.z,cu=Math.abs(TC(a.z+40));let rub=1;if(gap>150)rub=1-LV0.rb*Math.min(1,(gap-150)/250);else if(gap<-60)rub=1+LV0.rb*Math.min(1,(-60-gap)/250);
    let vm=a.vmax*(1-LV0.cs*cu)*rub*(1+LV0.lg*LAPI(a.z));a.brk=0;
    let fr=null;cars.forEach(b=>{if(b!==a&&b.z>a.z&&b.z-a.z<30&&Math.abs(b.x-a.x)<.45&&(!fr||b.z<fr.z))fr=b});
    if(fr&&fr.z-a.z>5&&Math.abs(fr.x-a.x)<.42){vm*=1.05;a.nit=Math.min(100,a.nit+14*dt)}
    a.nit=Math.min(100,a.nit+2.5*LV0.nt*dt);
    if(a.nb>0){a.nb-=dt;vm*=1.28}else if(a.nit>=70&&cu<.15&&R()<dt*LV0.nt*1.5){a.nb=1.8+R()*.8;a.nit=Math.max(0,a.nit-60)}
    if(R()<LV0.mis*dt*(1-.15*LAPI(a.z)))a.slip=.7;if(a.slip>0){a.slip-=dt;vm*=.8;a.x+=(R()-.5)*dt*1.4}
    let tv=vm;
    if(fr){tv=Math.min(tv,fr.v*.985);if(fr.z-a.z<15)a.brk=1;a.lt-=dt*2.5}
    if(fr&&fr.crash>0)a.lt=0;
    const ob=[];for(let i=Math.floor(a.z/SL);i<=Math.floor(a.z/SL)+1;i++)obsIn(i).forEach(o=>{if(!o.hit&&!o.kn&&o.z>a.z-2&&o.z-a.z<95)ob.push(o)});
    const bl=l=>ob.some(o=>Math.abs(o.x-l)<.2+OW[o.t]+.12),free=l=>!bl(l)&&!cars.some(b=>b!==a&&Math.abs(b.z-a.z)<24&&Math.abs(b.x-l)<.4);let av=0;
    if(bl(a.tx)||bl(a.x)){const ln=LNS.filter(free).sort((p,q)=>Math.abs(p-a.x)-Math.abs(q-a.x));if(ln.length){a.tx=ln[0];a.lt=1.2;av=1}else if(ob.some(o=>o.z-a.z<40)){a.brk=1;tv=Math.min(tv,a.v*.9)}}
    a.lt-=dt;if(a.lt<=0){a.lt=1.5+R()*3.5;const ln=LNS.filter(free);a.tx=ln.length?ln[R()*ln.length|0]:a.tx}
    if(a.v<tv)a.v=Math.min(tv,a.v+(18+(tv-a.v)*.28)*dt*(a.nb>0?1.8:1));else a.v=Math.max(tv,a.v-90*dt);
    {const ls=(av?1.7:.9)*dt;a.x+=cl(a.tx-a.x,-ls,ls)}a.x=cl(a.x,-.84,.84);a.z+=a.v/3.6*dt;for(let i=Math.floor(a.z/SL)-1;i<=Math.floor(a.z/SL)+1;i++)obsIn(i).forEach(o=>hitOb(o,a))});
   // ===== speed pads =====
   if(run)cars.forEach(c=>{if(c.crash>0||(c.isP&&S.stun>0))return;for(let i=Math.floor(c.z/SL)-1;i<=Math.floor(c.z/SL)+1;i++)padIn(i).forEach(p=>{
     if(Math.abs(p.z-c.z)<3.6&&Math.abs(p.x-c.x)<.3&&S.t-(p.h[c.id]===undefined?-9:p.h[c.id])>2.5){p.h[c.id]=S.t;
      if(c.isP){if(p.t==='boost'){S.bv=Math.min(560,S.bst>0?S.bv+40:470+R()*40);S.bst=3;S.slw=0;P.v=Math.min(S.bv,Math.max(P.v+70,400));S.shake=Math.max(S.shake,5);boom(.3,.2,3500);SFX.eat();pop('SPEED PAD!  '+Math.round(S.bv)+' KM/H','#2ee59d')}
       else{S.slw=2.2;S.bst=0;P.v*=.62;S.shake=Math.max(S.shake,3);boom(.25,.3,900);SFX.click();pop('SLOW ZONE!','#ff9a6a')}}
      else if(p.t==='boost'){c.nb=Math.max(c.nb,2.2);c.v=Math.min(c.v+50,c.vmax*1.3)}else{c.v*=.65;c.slip=Math.max(c.slip,1.2)}}})});
   // ===== missiles =====
   S.mcd=Math.max(0,S.mcd-dt);S.lock=null;
   if(run&&!stn){let bd=320;cars.forEach(a=>{if(a!==P&&!(a.crash>0)){const d=a.z-P.z;if(d>6&&d<bd&&Math.abs(a.x-P.x)<.26){bd=d;S.lock=a}}})}
   if(K.m&&!K.mp&&run&&!stn){if(S.mis>0&&S.mcd<=0){S.mis--;S.mcd=.6;S.ms.push({z:P.z+4,pz:P.z+4,x:P.x,v:(Math.max(P.v,120)+260)/3.6,own:P,tg:S.lock,life:2.6,sx:0,sy:0});boom(.35,.25,3000);beep(1400,.08);pop('MISSILE!','#7fe8ff')}else if(S.mis<=0)pop('NO MISSILES','#ff6b7a')}
   K.mp=K.m;
   /* ===== BIJLI STRIKE: aage ki 3 gaadiyon par bijli ===== */
   if(run){S.bj=Math.min(1,(S.bj||0)+dt/20);if(S.bl)S.bl.l-=dt}
   if(K.z&&!K.zp&&run&&!stn){const tg=cars.filter(a=>a!==P&&!(a.crash>0)&&!(a.inv>0)&&a.z-P.z>0&&a.z-P.z<600).sort((p,q)=>p.z-q.z).slice(0,3);
    if(S.bj<1)pop('BIJLI '+Math.floor(S.bj*100)+'%','#9fb4ff');else if(!tg.length)pop('NO TARGET','#ff6b7a');else{S.bj=0;S.bl={l:.7,t:tg};tg.forEach(b=>{b.crash=4.2;b.ct=0;b.cdir=b.x>=P.x?1:-1;b.v*=.3;b.nb=0;S.cr++});S.shake=Math.max(S.shake,14);pop('⚡ BIJLI STRIKE x'+tg.length,'#8fe9ff');boom(1,.9,900);beep(90,.5)}}
   K.zp=K.z;
   if(run)cars.forEach(a=>{if(a===P)return;a.mcd-=dt;if(a.mcd<=0&&!(a.crash>0)&&!(a.inv>0)&&!(S.stun>0)&&!(P.inv>0)){const d=P.z-a.z;if(d>25&&d<200&&Math.abs(P.x-a.x)<.2&&S.ms.filter(m=>m.own!==P).length<2&&R()<dt*LV0.am){a.mcd=7+R()*7;S.ms.push({z:a.z+4,pz:a.z+4,x:a.x,v:(a.v+235)/3.6,own:a,tg:null,life:4,sx:0,sy:0});beep(700,.15);S.pops.push({s:'ENEMY MISSILE!',col:'#ff4d4d',l:1.3,y:H*.46})}}});
   S.warn=null;
   S.ms.forEach(m=>{m.pz=m.z;m.z+=m.v*dt;m.life-=dt;if(m.life<=0){m.dead=1;return}
    if(m.own===P){if(m.tg&&!(m.tg.crash>0)&&Math.abs(m.tg.x-m.x)<.34)m.x+=cl(m.tg.x-m.x,-1.3*dt,1.3*dt);
     for(let i=0;i<cars.length;i++){const b=cars[i];if(b===P||b.crash>0||b.inv>0)continue;if(b.z>=m.pz-2.2&&b.z<=m.z+2.2&&Math.abs(b.x-m.x)<.3){m.dead=1;b.crash=4.2;b.ct=0;b.cdir=b.x>=m.x?1:-1;b.v*=.3;b.nb=0;S.cr++;S.nit=Math.min(100,S.nit+15);S.shake=Math.max(S.shake,8);pop('MISSILE HIT!  +'+Math.round(60*LV0.m),'#7fe8ff');boom(1,.6,1400);const pw=b.pw||30;part(b.sx,b.sy-pw*.3,28,'fire','#ff8a20',pw*2.4);part(b.sx,b.sy-pw*.3,18,'spark','#ffd27a',pw*3);part(b.sx,b.sy-pw*.3,10,'deb',b.col,pw*2);break}}}
    else{if(!(S.stun>0)&&!(P.inv>0)&&P.z>=m.pz-2.2&&P.z<=m.z+2.2&&Math.abs(P.x-m.x)<.27){m.dead=1;if(crashP(m.x>=P.x?-1:1,'MISSILE HIT YOU!'))part(S.psx,S.psy-S.pw*.3,26,'fire','#ff8a20',S.pw*2.4)}
     else if(m.z<P.z&&P.z-m.z<260&&Math.abs(m.x-P.x)<.4&&(!S.warn||m.z>S.warn.z))S.warn=m}
    if(!m.dead&&m.sx&&m.sy)part(m.sx,m.sy-12,1,'smoke','#bbb',22)});
   S.ms=S.ms.filter(m=>!m.dead);
   if(S.warn&&Math.floor(S.t*8)!==S.wb){S.wb=Math.floor(S.t*8);if(S.wb%2)beep(1000,.05)}
   // collisions
   for(let i=0;i<cars.length;i++)for(let j=i+1;j<cars.length;j++){const a=cars[i],b=cars[j],dz=b.z-a.z,dx=b.x-a.x;
    if(Math.abs(dz)<4.4&&Math.abs(dx)<.37&&(run||S.over)){const rear=dz>0?a:b,fnt=dz>0?b:a;let sdc=0;
     if(Math.abs(dz)<2.4){const s=dx>=0?1:-1;a.x-=s*.9*dt*2;b.x+=s*.9*dt*2;if(a.isP||b.isP){P.v*=1-.8*dt;const o=a.isP?b:a;if(run&&!(o.crash>0)&&!(o.inv>0)){o.crash=4.2;o.ct=0;o.cdir=o.x>=P.x?1:-1;o.v*=.55;S.cr++;S.nit=Math.min(100,S.nit+15);sdc=1;crashFx(o);if(crashP(o.x>=P.x?-1:1,'YOU CRASHED TOO!'))S.mis=Math.min(5,S.mis+1)}}}
     else{rear.v=Math.min(rear.v,fnt.v)*.94;rear.z=fnt.z-4.4;fnt.v=fnt.v+2}
     if((a.isP||b.isP)&&now>lastBump+500&&run){lastBump=now;if(!sdc){SFX.kill();S.shake=10;S.flash=.6;P.v*=.88;pop('BUMP!','#ff6b7a');boom(.4,.2,1800)}}}}
   // lap / rank
   if(run){const lp=Math.min(LAPS,Math.floor(Math.max(0,P.z)/LAP)+1);if(lp>S.lap){S.lap=lp;S.th=(lp-1)%RV_TH.length;S.mis=Math.min(5,S.mis+1);pop('+1 MISSILE','#7fe8ff');SFX.eat();banner('LAP '+lp+'/'+LAPS,RV_TH[S.th].n+' · RIVALS FASTER · MORE OBSTACLES',RV_TH[S.th].k)}
    const nr=rank();if(nr<S.rank){S.ov+=S.rank-nr;S.nit=Math.min(100,S.nit+10*(S.rank-nr));pop('P'+nr+'  OVERTAKE','#2ee59d');SFX.eat()}else if(nr>S.rank)pop('P'+nr,'#ff6b7a');S.rank=nr;
    if(P.z>=LAP*LAPS){S.over=1;S.fl=cars.slice().sort((p,q)=>q.z-p.z);S.rank=S.fl.indexOf(P)+1;S.ms=[];S.warn=null;S.lock=null;const bs=[1000,800,650,500,400,300,250,200,150,100,75,50][S.rank-1]||50;S.sc=Math.round((bs+S.ov*25+S.cr*60)*LV0.m);S.rew=Math.round(([1200,900,700,550,400,300,250,200,150,100,75,50][S.rank-1]||50)*LV0.m);try{GS.g.cash=(GS.g.cash||0)+S.rew;GS.save()}catch(e){}if(S.rank===1)SFX.win();else SFX.over()}}
   if(S.over){S.fin+=dt;if(S.fin>4.2&&!S.sent){S.sent=1;clearInterval(tm);try{A.m.gain.setTargetAtTime(0,ac.currentTime,.05)}catch(e){}onEnd(S.sc)}}
   sound();
   render()};
  const wd=()=>{raf=requestAnimationFrame(wd);if(A.m&&performance.now()-S.last>250){try{A.m.gain.setTargetAtTime(0,ac.currentTime,.04)}catch(e){}}};
  render();tm=setInterval(tick,16);raf=requestAnimationFrame(wd);
  return()=>{ro.disconnect();clearInterval(tm);cancelAnimationFrame(raf);K.ac=null;window.removeEventListener('keydown',kd);window.removeEventListener('keyup',ku);try{ac.close()}catch(e){}};
 },[]);
 return html`<div class="rcr" ref=${wrap}>${!go&&html`<div class="mti rti" onPointerDown=${start}><div class="mtt"><small>PINTUVERSE PRO · GRAND PRIX</small><b>RIDER PRO RIVALS</b><em>UP TO 12 CARS · FIRE MISSILES · SPEED PADS · SIDE-HIT = BOTH CRASH · EVERY LAP HARDER</em><span>TAP OR PRESS ANY KEY TO RACE</span></div></div>`}<canvas class="rcv" ref=${cv} onPointerDown=${tp} onPointerMove=${e=>{if(K.l||K.r)tp(e)}} onPointerUp=${tu} onPointerCancel=${tu}></canvas>
  <div class="rtc"><button style=${{left:'14px',bottom:bt+'px'}} onPointerDown=${hold('l',1)} onPointerUp=${hold('l',0)} onPointerLeave=${hold('l',0)} onPointerCancel=${hold('l',0)}>◀</button><button style=${{left:'92px',bottom:bt+'px'}} onPointerDown=${hold('r',1)} onPointerUp=${hold('r',0)} onPointerLeave=${hold('r',0)} onPointerCancel=${hold('r',0)}>▶</button><button style=${{right:'20px',bottom:(bt+98)+'px',fontSize:'26px',borderColor:'#7fe8ff'}} onPointerDown=${hold('m',1)} onPointerUp=${hold('m',0)} onPointerLeave=${hold('m',0)} onPointerCancel=${hold('m',0)}>🚀</button><button style=${{right:'20px',bottom:(bt+170)+'px',fontSize:'26px',borderColor:'#ffe14a'}} onPointerDown=${hold('z',1)} onPointerUp=${hold('z',0)} onPointerLeave=${hold('z',0)} onPointerCancel=${hold('z',0)}>⚡</button><button class="gas" style=${{right:'14px',bottom:bt+'px'}} onPointerDown=${hold('g',1)} onPointerUp=${hold('g',0)} onPointerLeave=${hold('g',0)} onPointerCancel=${hold('g',0)}>GAS</button><button style=${{right:'92px',bottom:bt+'px',fontSize:'12px'}} onPointerDown=${hold('n',1)} onPointerUp=${hold('n',0)} onPointerLeave=${hold('n',0)} onPointerCancel=${hold('n',0)}>NITRO</button><button style=${{right:'170px',bottom:bt+'px',fontSize:'12px'}} onPointerDown=${hold('b',1)} onPointerUp=${hold('b',0)} onPointerLeave=${hold('b',0)} onPointerCancel=${hold('b',0)}>BRAKE</button></div></div>`;
}
