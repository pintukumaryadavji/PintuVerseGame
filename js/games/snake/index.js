/* PintuVerse - Game: Snake Rush */
/* ---------- Games: each calls onEnd(rawScore) ---------- */
function rnd(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function makeGrass(w,h,SC,seed,cell){const c=document.createElement('canvas');c.width=w*SC;c.height=h*SC;const x=c.getContext('2d'),R=rnd(seed);x.scale(SC,SC);
 const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2f6c2d');g.addColorStop(1,'#1b491e');x.fillStyle=g;x.fillRect(0,0,w,h);
 for(let i=0;i<28;i++){x.fillStyle='rgba('+(R()<.5?'14,52,18':'84,132,46')+','+(.05+R()*.08)+')';x.beginPath();x.arc(R()*w,R()*h,Math.min(w,h)*(.05+R()*.12),0,7);x.fill()}
 if(cell){for(let i=0;i<w/cell;i++)for(let j=0;j<h/cell;j++)if((i+j)%2){x.fillStyle='rgba(255,255,255,.035)';x.fillRect(i*cell,j*cell,cell,cell)}}
 const n=Math.round(w*h/26);x.lineCap='round';
 for(let i=0;i<n;i++){const px=R()*w,py=R()*h,L=4+R()*9,a=-Math.PI/2+(R()-.5)*.9;x.strokeStyle='hsl('+(95+R()*35)+','+(40+R()*25)+'%,'+(15+R()*21)+'%)';x.lineWidth=.8+R()*1.1;x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(a)*L,py+Math.sin(a)*L);x.stroke()}
 const v=x.createRadialGradient(w/2,h/2,Math.min(w,h)*.3,w/2,h/2,Math.max(w,h)*.75);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.55)');x.fillStyle=v;x.fillRect(0,0,w,h);return c}
function sSamples(pts,step,maxd){const out=[],cr=(a,b,c,d,t)=>.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t);let brk=0;
 for(let i=0;i<pts.length-1;i++){const p0=pts[Math.max(0,i-1)],p1=pts[i],p2=pts[i+1],p3=pts[Math.min(pts.length-1,i+2)],d=Math.hypot(p2[0]-p1[0],p2[1]-p1[1]);
  if(d>maxd){brk=1;continue}const n=Math.max(1,Math.ceil(d/step));for(let k=0;k<n;k++){const t=k/n;out.push([cr(p0[0],p1[0],p2[0],p3[0],t),cr(p0[1],p1[1],p2[1],p3[1],t),brk]);brk=0}}
 const l=pts[pts.length-1];out.push([l[0],l[1],brk]);return out}
function drawApple(x,cx,cy,r,now,pop){const k=pop*(1+.035*Math.sin(now/220));x.save();x.translate(cx,cy);x.scale(k,k);
 const gl=x.createRadialGradient(0,0,r*.4,0,0,r*2.1);gl.addColorStop(0,'rgba(255,230,120,'+(.22+.1*Math.sin(now/300))+')');gl.addColorStop(1,'rgba(255,230,120,0)');x.fillStyle=gl;x.beginPath();x.arc(0,0,r*2.1,0,7);x.fill();
 x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(r*.15,r*.95,r*.9,r*.28,0,0,7);x.fill();
 const g=x.createRadialGradient(-r*.35,-r*.4,r*.1,0,0,r*1.15);g.addColorStop(0,'#ff8a73');g.addColorStop(.35,'#e2231f');g.addColorStop(1,'#6e0a10');x.fillStyle=g;
 x.beginPath();x.moveTo(0,-r*.7);x.bezierCurveTo(r*.5,-r*1.05,r*1.12,-r*.6,r*1.02,r*.1);x.bezierCurveTo(r*.95,r*.8,r*.45,r*1.08,0,r*.92);x.bezierCurveTo(-r*.45,r*1.08,-r*.95,r*.8,-r*1.02,r*.1);x.bezierCurveTo(-r*1.12,-r*.6,-r*.5,-r*1.05,0,-r*.7);x.fill();
 x.strokeStyle='rgba(60,10,10,.6)';x.lineWidth=r*.06;x.stroke();
 x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.ellipse(-r*.42,-r*.35,r*.2,r*.32,-.6,0,7);x.fill();
 x.strokeStyle='#4a2d12';x.lineWidth=r*.12;x.lineCap='round';x.beginPath();x.moveTo(0,-r*.62);x.quadraticCurveTo(r*.05,-r*1.0,r*.22,-r*1.2);x.stroke();
 x.fillStyle='#3fa83a';x.beginPath();x.moveTo(r*.14,-r*.98);x.quadraticCurveTo(r*.7,-r*1.45,r*1.0,-r*.95);x.quadraticCurveTo(r*.5,-r*.7,r*.14,-r*.98);x.fill();x.strokeStyle='#1f6a22';x.lineWidth=r*.04;x.stroke();x.restore()}
function makeArena(w,h,SC,seed,cell,wrap){const c=document.createElement('canvas');c.width=w*SC;c.height=h*SC;const x=c.getContext('2d'),R=rnd(seed);x.scale(SC,SC);
 const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#0a1432');g.addColorStop(.55,'#150b38');g.addColorStop(1,'#060919');x.fillStyle=g;x.fillRect(0,0,w,h);
 for(let i=0;i<7;i++){const px=R()*w,py=R()*h,r=Math.min(w,h)*(.25+R()*.3),hc=R()<.5?'130,70,255':'0,190,255',gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,'rgba('+hc+',.16)');gr.addColorStop(1,'rgba('+hc+',0)');x.fillStyle=gr;x.fillRect(0,0,w,h)}
 if(cell){for(let i=0;i<w/cell;i++)for(let j=0;j<h/cell;j++)if((i+j)%2){x.fillStyle='rgba(150,180,255,.032)';x.fillRect(i*cell,j*cell,cell,cell)}
  x.strokeStyle='rgba(120,160,255,.075)';x.lineWidth=1;x.beginPath();for(let i=0;i<=w/cell;i++){x.moveTo(i*cell,0);x.lineTo(i*cell,h)}for(let j=0;j<=h/cell;j++){x.moveTo(0,j*cell);x.lineTo(w,j*cell)}x.stroke()}
 for(let i=0;i<110;i++){x.fillStyle='rgba(255,255,255,'+(.08+R()*.35)+')';x.beginPath();x.arc(R()*w,R()*h,.6+R()*1.5,0,7);x.fill()}
 const v=x.createRadialGradient(w/2,h/2,Math.min(w,h)*.35,w/2,h/2,Math.max(w,h)*.75);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,10,.6)');x.fillStyle=v;x.fillRect(0,0,w,h);
 const bc=wrap?'rgba(0,229,255,.8)':'rgba(255,60,140,.9)';x.lineWidth=5;x.strokeStyle=bc;x.shadowColor=bc;x.shadowBlur=22;x.setLineDash(wrap?[20,14]:[]);x.strokeRect(3,3,w-6,h-6);x.strokeRect(3,3,w-6,h-6);return c}
function makeLawn(w,h,SC,seed,cell,wrap){const c=document.createElement('canvas');c.width=w*SC;c.height=h*SC;const x=c.getContext('2d'),R=rnd(seed);x.scale(SC,SC);
 const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#62bf3c');g.addColorStop(.5,'#48a52f');g.addColorStop(1,'#2f8526');x.fillStyle=g;x.fillRect(0,0,w,h);
 if(cell){for(let i=0;i<w/cell;i++)for(let j=0;j<h/cell;j++){x.fillStyle=(i+j)%2?'rgba(255,255,255,.055)':'rgba(0,40,0,.05)';x.fillRect(i*cell,j*cell,cell,cell)}}
 for(let i=0;i<30;i++){x.fillStyle='rgba('+(R()<.5?'20,90,20':'150,220,70')+','+(.05+R()*.08)+')';x.beginPath();x.arc(R()*w,R()*h,Math.min(w,h)*(.04+R()*.1),0,7);x.fill()}
 x.lineCap='round';const n=Math.round(w*h/20);
 for(let i=0;i<n;i++){const px=R()*w,py=R()*h,L=4+R()*9,a=-Math.PI/2+(R()-.5)*.9;x.strokeStyle='hsl('+(88+R()*40)+','+(50+R()*30)+'%,'+(24+R()*28)+'%)';x.lineWidth=.8+R()*1.2;x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(a)*L,py+Math.sin(a)*L);x.stroke()}
 for(let i=0;i<w*h/12000;i++){x.fillStyle=i%2?'rgba(255,255,255,.7)':'rgba(255,238,110,.8)';x.beginPath();x.arc(R()*w,R()*h,1.2+R()*1.5,0,7);x.fill()}
 const v=x.createRadialGradient(w/2,h/2,Math.min(w,h)*.4,w/2,h/2,Math.max(w,h)*.78);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,30,0,.4)');x.fillStyle=v;x.fillRect(0,0,w,h);
 if(wrap){x.setLineDash([22,16]);x.lineWidth=5;x.strokeStyle='rgba(255,255,255,.85)';x.strokeRect(3,3,w-6,h-6)}
 else{x.lineWidth=12;x.strokeStyle='#5b3a1c';x.strokeRect(6,6,w-12,h-12);x.lineWidth=4;x.strokeStyle='#a9743b';x.strokeRect(3,3,w-6,h-6);x.lineWidth=3;x.strokeStyle='rgba(0,0,0,.45)';x.strokeRect(12,12,w-24,h-24)}
 return c}
function drawSnake(x,pts,R,now){const sm=sSamples(pts,Math.max(2,R*.26),R*3.4),n=sm.length;if(n<2)return;
 const A=sm.map((p,i)=>{const q=sm[Math.min(n-1,i+1)],o=sm[Math.max(0,i-1)];return Math.atan2(q[1]-o[1],q[0]-o[0])}),Wd=u=>R*(u<.05?1.02:1)*(1-.66*Math.pow(Math.max(0,(u-.45)/.55),1.25));
 const path=(dx,dy)=>{x.beginPath();sm.forEach((p,i)=>{const X=p[0]+dx,Y=p[1]+dy;(!i||p[2])?x.moveTo(X,Y):x.lineTo(X,Y)})};
 x.save();x.lineCap='round';x.lineJoin='round';x.strokeStyle='rgba(0,25,0,.45)';x.lineWidth=R*1.95;path(R*.25,R*.42);x.stroke();
 x.shadowColor='rgba(255,50,30,.5)';x.shadowBlur=R*1.3;x.strokeStyle='#000';x.lineWidth=R*1.75;path(0,0);x.stroke();x.restore();
 for(let i=n-1;i>=0;i--){const p=sm[i],u=i/(n-1),w=Wd(u);x.fillStyle='#000';x.beginPath();x.arc(p[0],p[1],w+R*.07,0,7);x.fill();x.fillStyle='hsl(220,12%,'+(7-u*4)+'%)';x.beginPath();x.arc(p[0],p[1],w,0,7);x.fill()}
 for(let i=n-1;i>=0;i-=3){const p=sm[i],w=Wd(i/(n-1)),b=(i/3|0)%2;x.save();x.translate(p[0],p[1]);x.rotate(A[i]);x.fillStyle=b?'rgba(0,0,0,.45)':'rgba(120,135,165,.13)';x.beginPath();x.ellipse(0,0,R*.3,w*.74,0,0,7);x.fill();x.restore()}
 for(let i=n-2;i>=3;i-=4){const p=sm[i],w=Wd(i/(n-1));if(w<R*.2)continue;x.save();x.translate(p[0],p[1]);x.rotate(A[i]);
  x.fillStyle='#7a0a14';[-1,1].forEach(s=>{x.beginPath();x.moveTo(-R*.25,s*w*.88);x.lineTo(R*.34,s*(w+R*.3));x.lineTo(R*.1,s*w*.88);x.closePath();x.fill()});
  x.fillStyle='rgba(228,22,38,.95)';x.beginPath();x.moveTo(R*.46,0);x.lineTo(0,-w*.64);x.lineTo(-R*.46,0);x.lineTo(0,w*.64);x.closePath();x.fill();
  x.strokeStyle='rgba(0,0,0,.75)';x.lineWidth=R*.07;x.stroke();
  x.fillStyle='#ffb400';x.beginPath();x.moveTo(R*.22,0);x.lineTo(0,-w*.26);x.lineTo(-R*.22,0);x.lineTo(0,w*.26);x.closePath();x.fill();x.restore()}
 x.lineWidth=R*.05;x.lineCap='round';x.strokeStyle='rgba(130,145,175,.24)';for(let i=n-1;i>=0;i-=2){const p=sm[i],w=Wd(i/(n-1)),a=A[i],cs=Math.cos(a),sn=Math.sin(a);for(const j of[-.62,-.2,.22,.62]){x.beginPath();x.arc(p[0]-sn*w*j+cs*R*.12,p[1]+cs*w*j+sn*R*.12,R*.17,a-1.25,a+1.25);x.stroke()}}
 for(let i=n-1;i>=0;i-=2){const p=sm[i],w=Wd(i/(n-1));x.fillStyle='rgba(165,185,225,.2)';x.beginPath();x.arc(p[0]-R*.2,p[1]-R*.42,w*.2,0,7);x.fill()}
 const h=sm[0],t=sm[Math.min(n-1,7)],ah=Math.atan2(h[1]-t[1],h[0]-t[0]);x.save();x.translate(h[0],h[1]);x.rotate(ah);
 const ph=now%1400,L=ph<500?Math.sin(Math.PI*ph/500)*R*1.8:0;
 if(L>2){x.strokeStyle='#e0112b';x.lineWidth=R*.11;x.lineCap='round';x.beginPath();x.moveTo(R*1.8,0);x.lineTo(R*1.8+L,0);x.moveTo(R*1.8+L,0);x.lineTo(R*1.8+L+R*.34,-R*.24);x.moveTo(R*1.8+L,0);x.lineTo(R*1.8+L+R*.34,R*.24);x.stroke()}
 x.save();x.shadowColor='rgba(255,40,20,.55)';x.shadowBlur=R*.9;
 const hg=x.createLinearGradient(0,-R*2,0,R*2);hg.addColorStop(0,'#262b34');hg.addColorStop(.5,'#06070a');hg.addColorStop(1,'#000');x.fillStyle=hg;x.strokeStyle='rgba(150,165,195,.5)';x.lineWidth=R*.09;
 x.beginPath();x.moveTo(R*.3,-R*.95);x.bezierCurveTo(-R*.3,-R*2.2,-R*1.7,-R*2.3,-R*2.4,-R*.7);x.lineTo(-R*2.7,0);x.lineTo(-R*2.4,R*.7);x.bezierCurveTo(-R*1.7,R*2.3,-R*.3,R*2.2,R*.3,R*.95);x.closePath();x.fill();x.stroke();x.restore();
 x.fillStyle='rgba(160,180,220,.14)';x.beginPath();x.ellipse(-R*.9,-R*1.1,R*.9,R*.22,-.35,0,7);x.fill();
 x.save();x.shadowColor='#ff2a10';x.shadowBlur=R*.7;x.strokeStyle='rgba(255,70,40,.97)';x.lineWidth=R*.13;x.lineCap='round';[-1,1].forEach(s=>{x.beginPath();x.arc(-R*1.2,s*R*.62,R*.34,0,7);x.stroke()});
 x.beginPath();x.moveTo(-R*1.2,-R*.28);x.lineTo(-R*1.2,R*.28);x.moveTo(-R*1.5,-R*.35);x.quadraticCurveTo(-R*2.1,0,-R*1.5,R*.35);x.stroke();x.restore();
 const hd=x.createLinearGradient(0,-R,0,R);hd.addColorStop(0,'#2b313c');hd.addColorStop(.5,'#0a0c10');hd.addColorStop(1,'#000');x.fillStyle=hd;x.strokeStyle='#000';x.lineWidth=R*.1;
 x.beginPath();x.moveTo(R*1.8,0);x.bezierCurveTo(R*1.65,-R*.5,R*1.1,-R*.95,R*.35,-R*1);x.bezierCurveTo(-R*.3,-R*.95,-R*.65,-R*.5,-R*.65,0);x.bezierCurveTo(-R*.65,R*.5,-R*.3,R*.95,R*.35,R);x.bezierCurveTo(R*1.1,R*.95,R*1.65,R*.5,R*1.8,0);x.closePath();x.fill();x.stroke();
 x.fillStyle='rgba(170,190,230,.22)';x.beginPath();x.ellipse(R*.9,-R*.34,R*.7,R*.14,-.12,0,7);x.fill();
 x.fillStyle='#fff';x.strokeStyle='rgba(60,60,60,.8)';x.lineWidth=R*.04;[-1,1].forEach(s=>{x.beginPath();x.moveTo(R*1.45,s*R*.14);x.quadraticCurveTo(R*2.05,s*R*.18,R*2.32,s*R*.46);x.lineTo(R*1.62,s*R*.34);x.closePath();x.fill();x.stroke()});
 {const vp=(now/650)%1;x.save();x.shadowColor='#7aff2a';x.shadowBlur=R*.6;x.fillStyle='rgba(130,255,60,'+(1-vp*.6)+')';[-1,1].forEach(s=>{x.beginPath();x.arc(R*2.3,s*(R*.5+vp*R*.55),R*.1*(1-vp*.45),0,7);x.fill()});x.restore()}
 const pu=.75+.25*Math.sin(now/200);
 [-1,1].forEach(s=>{x.save();x.shadowColor='#ff4a00';x.shadowBlur=R*.8*pu;const eg=x.createRadialGradient(R*.78,s*R*.55,R*.02,R*.78,s*R*.55,R*.3);eg.addColorStop(0,'#fff3a0');eg.addColorStop(.5,'#ffb000');eg.addColorStop(1,'#d81a00');x.fillStyle=eg;x.beginPath();x.arc(R*.78,s*R*.55,R*.27,0,7);x.fill();x.restore();
  x.fillStyle='#000';x.beginPath();x.ellipse(R*.78,s*R*.55,R*.06,R*.21,0,0,7);x.fill();x.strokeStyle='#000';x.lineWidth=R*.13;x.lineCap='round';x.beginPath();x.moveTo(R*.45,s*R*.98);x.lineTo(R*1.1,s*R*.64);x.stroke();
  x.fillStyle='#000';x.beginPath();x.arc(R*1.64,s*R*.15,R*.06,0,7);x.fill()});
 x.strokeStyle='#000';x.lineWidth=R*.17;x.lineCap='round';[-1,1].forEach(s=>{x.beginPath();x.moveTo(R*.5,s*R*.9);x.lineTo(R*1.14,s*R*.36);x.stroke()});
 x.strokeStyle='rgba(255,50,30,.5)';x.lineWidth=R*.04;[-1,1].forEach(s=>{x.beginPath();x.moveTo(R*.52,s*R*.84);x.lineTo(R*1.1,s*R*.33);x.stroke()});x.restore()}
function SnakeGame({lv,onEnd,pr}){
 const box=useRef(),cv=useRef(),C=React.useContext(GC),[sc,setSc]=useState(0),[ap,setAp]=useState(0),[bn,setBn]=useState(0);
 useEffect(()=>{C.sc&&C.sc(sc)},[sc]);
 const st=useRef({s:[],prev:null,d:[1,0],nd:[1,0],f:[0,0],sc:0,n:0,g:0,B:null});
 const go=m=>{const S=st.current,q=S.q||(S.q=[]),l=q.length?q[q.length-1]:S.d;if(q.length<2&&(m[0]+l[0]||m[1]+l[1])&&(m[0]!==l[0]||m[1]!==l[1]))q.push(m)};
 useEffect(()=>{
  const b=box.current,c=cv.current,CS=40,W0=Math.max(300,b.clientWidth),H0=Math.max(300,b.clientHeight),ds=Math.min(W0,H0)/(Math.min(W0,H0)<600?12.5:14),
   N=Math.max(8,Math.round(W0/ds)),M=Math.max(8,Math.round(H0/ds)),W=N*CS,H=M*CS,R=17.2,BS=3,BT=lv==='easy'?12000:9000,
   wrap=true,spd={easy:150,medium:105,hard:72}[lv],S=st.current,SC=Math.min(3,Math.max(2,window.devicePixelRatio||2));
  c.width=W*SC;c.height=H*SC;const x=c.getContext('2d');x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';const bg=makeLawn(W,H,SC,7,CS,wrap),cx=N>>1,cy=M>>1;
  {const q=bg.getContext('2d'),R0=Math.hypot(bg.width,bg.height)/2,v=q.createRadialGradient(bg.width/2,bg.height*.4,R0*.15,bg.width/2,bg.height/2,R0);v.addColorStop(0,'rgba(255,250,200,.12)');v.addColorStop(.55,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,15,5,.5)');q.save();q.setTransform(1,0,0,1,0,0);q.fillStyle=v;q.fillRect(0,0,bg.width,bg.height);q.restore()}
  S.s=[[cx,cy],[cx-1,cy],[cx-2,cy]];S.t0=performance.now();S.P=[];S.T=[];S.sh=0;S.fs=S.t0;S.dead=false;S.q=[];S.d=S.nd=[1,0];S.fl=0;S.B=null;S.g=0;S.n=0;
  const inB=(p,B)=>B&&p[0]>=B.x&&p[0]<B.x+BS&&p[1]>=B.y&&p[1]<B.y+BS;
  const place=()=>{do{S.f=[Math.random()*N|0,Math.random()*M|0]}while(S.s.some(p=>p[0]==S.f[0]&&p[1]==S.f[1])||inB(S.f,S.B));S.fs=performance.now()};place();
  const spawnB=()=>{for(let i=0;i<80;i++){const bx=Math.random()*(N-BS+1)|0,by=Math.random()*(M-BS+1)|0,B={x:bx,y:by};if(!S.s.some(p=>p[0]>=bx-1&&p[0]<=bx+BS&&p[1]>=by-1&&p[1]<=by+BS)&&!inB(S.f,B)){B.t0=performance.now();S.B=B;setBn(1);return}}};
  const burst=(px,py,n=18,big)=>{for(let i=0;i<n;i++){const a=Math.random()*6.28,v=1+Math.random()*(big?7:3.2);S.P.push({x:px,y:py,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1,l:1,c:big?(i%2?'#ffd23f':'#fff'):(i%3?'#ff3b4e':'#c77dff'),r:1.5+Math.random()*(big?4.5:2.4)})}};
  const die=()=>{if(S.dead)return;S.dead=true;pr.v=1;S.sh=10;SFX.kill();setTimeout(()=>onEnd(S.sc),1000)};
  const tick=()=>{if(S.dead)return;pr.v=S.sc;if(S.q.length)S.nd=S.q.shift();S.d=S.nd;S.prev=S.s.map(p=>[p[0],p[1]]);let h=[S.s[0][0]+S.d[0],S.s[0][1]+S.d[1]];if(wrap)h=[(h[0]+N)%N,(h[1]+M)%M];
   const eat=h[0]===S.f[0]&&h[1]===S.f[1],hb=inB(h,S.B),grow=eat||S.g>0,body=grow?S.s:S.s.slice(0,-1);
   if(h[0]<0||h[1]<0||h[0]>=N||h[1]>=M||body.some(p=>p[0]===h[0]&&p[1]===h[1])){S.prev=null;die();return}
   S.s.unshift(h);if(!grow)S.s.pop();else if(!eat)S.g--;
   if(hb){const B=S.B;S.B=null;setBn(0);S.sc+=50;setSc(S.sc);S.g+=BS;SFX.eat();const bx=(B.x+BS/2)*CS,by=(B.y+BS/2)*CS;burst(bx,by,90,true);S.T.push({x:bx,y:by,t:1.6,s:'+50',z:54});S.sh=9}
   if(eat){S.sc+=10;setSc(S.sc);S.n++;setAp(S.n%5);SFX.eat();navigator.vibrate&&navigator.vibrate(15);burst((h[0]+.5)*CS,(h[1]+.5)*CS);S.T.push({x:(h[0]+.5)*CS,y:(h[1]+.5)*CS,t:1,s:'+10',z:20});S.sh=3;place();if(S.n%5===0&&!S.B)spawnB()}};
  const key=e=>{const m={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],w:[0,-1],s:[0,1],a:[-1,0],d:[1,0]}[e.key];if(m){go(m);e.preventDefault()}};
  let tx=0,ty=0;const ts=e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY},te=e=>{const t=e.changedTouches[0],dx=t.clientX-tx,dy=t.clientY-ty;if(Math.max(Math.abs(dx),Math.abs(dy))<18)return;Math.abs(dx)>Math.abs(dy)?go([dx>0?1:-1,0]):go([0,dy>0?1:-1]);tx=t.clientX;ty=t.clientY};
  window.addEventListener('keydown',key);c.addEventListener('touchstart',ts,{passive:true});c.addEventListener('touchend',te);c.addEventListener('touchmove',te,{passive:true});
  let raf,last=performance.now();
  const drawBonus=now=>{const B=S.B,left=Math.max(0,1-(now-B.t0)/BT),bx=(B.x+BS/2)*CS,by=(B.y+BS/2)*CS,r=CS*BS*.42,pl=1+.05*Math.sin(now/150),low=left<.3;
   x.save();x.translate(bx,by);x.scale(pl,pl);
   let g=x.createRadialGradient(0,0,r*.5,0,0,r*2);g.addColorStop(0,'rgba(255,220,80,'+(.45+.15*Math.sin(now/120))+')');g.addColorStop(1,'rgba(255,220,80,0)');x.fillStyle=g;x.beginPath();x.arc(0,0,r*2,0,7);x.fill();
   g=x.createRadialGradient(-r*.35,-r*.4,r*.1,0,0,r*1.1);g.addColorStop(0,'#fff6b0');g.addColorStop(.45,'#ffc21a');g.addColorStop(1,'#a85d00');x.fillStyle=g;x.beginPath();x.arc(0,0,r,0,7);x.fill();
   x.lineWidth=r*.07;x.strokeStyle='#fff3b0';x.stroke();
   x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.ellipse(-r*.4,-r*.4,r*.2,r*.3,-.6,0,7);x.fill();
   x.textAlign='center';x.textBaseline='middle';x.font='900 '+r*.62+'px system-ui,sans-serif';x.lineWidth=r*.09;x.strokeStyle='#5a3300';x.fillStyle='#fff';x.strokeText('+50',0,-r*.05);x.fillText('+50',0,-r*.05);
   x.font='800 '+r*.2+'px system-ui,sans-serif';x.fillStyle='#5a3300';x.fillText('BONUS',0,r*.55);
   x.lineWidth=9;x.lineCap='round';x.strokeStyle=low&&Math.floor(now/160)%2?'#ff3b3b':'#ffffff';x.beginPath();x.arc(0,0,r+14,-Math.PI/2,-Math.PI/2+Math.PI*2*left);x.stroke();
   x.restore()};
  const draw=()=>{const now=performance.now(),dt=now-last,k=PVT.paused?0:Math.min(3,dt/16.7);last=now;
   if(PVT.paused){S.t0+=dt;S.fs+=dt;if(S.B)S.B.t0+=dt}else{if(now-S.t0>spd*3)S.t0=now-spd;while(!S.dead&&now-S.t0>=spd){S.t0+=spd;tick()}}
   const pr=S.dead?1:Math.max(0,Math.min(1,(now-S.t0)/spd));
   if(S.B&&now-S.B.t0>BT){S.B=null;setBn(0)}
   x.setTransform(SC,0,0,SC,0,0);x.clearRect(0,0,W,H);
   if(S.sh>.2){x.translate((Math.random()-.5)*S.sh,(Math.random()-.5)*S.sh);S.sh*=.88}
   x.drawImage(bg,0,0,W,H);
   if(S.B)drawBonus(now);
   const pop=Math.min(1,(now-S.fs)/260),fx=(S.f[0]+.5)*CS,fy=(S.f[1]+.5)*CS;drawApple(x,fx,fy,14.5,now,.3+.7*(1-Math.pow(1-pop,3)));
   const pts=S.s.map((p,k)=>{const o=(!S.prev||!S.prev[k])?p:S.prev[k],j=Math.hypot(p[0]-o[0],p[1]-o[1])>1.6;const a=j?p:o;return[(a[0]+(p[0]-a[0])*pr+.5)*CS,(a[1]+(p[1]-a[1])*pr+.5)*CS]});
   drawSnake(x,pts,R,now);
   S.P.forEach(p=>{p.x+=p.vx*k;p.y+=p.vy*k;p.vy+=.12*k;p.l-=.03*k;if(p.l>0){x.globalAlpha=p.l;x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()}});x.globalAlpha=1;S.P=S.P.filter(p=>p.l>0);
   S.T.forEach(p=>{p.y-=.7*k;p.t-=.025*k;x.globalAlpha=Math.max(0,Math.min(1,p.t));x.fillStyle='#fff';x.strokeStyle='#0b2a0f';x.lineWidth=p.z/6;x.font='900 '+p.z+'px system-ui,sans-serif';x.textAlign='center';x.textBaseline='alphabetic';x.strokeText(p.s,p.x,p.y-14);x.fillText(p.s,p.x,p.y-14)});x.globalAlpha=1;S.T=S.T.filter(p=>p.t>0);
   if(S.dead){S.fl=Math.min(.45,S.fl+.03);x.fillStyle='rgba(200,20,20,'+S.fl+')';x.fillRect(0,0,W,H)}
   raf=requestAnimationFrame(draw)};
  raf=requestAnimationFrame(draw);
  return()=>{cancelAnimationFrame(raf);window.removeEventListener('keydown',key);c.removeEventListener('touchstart',ts);c.removeEventListener('touchend',te);c.removeEventListener('touchmove',te)}},[]);
 return html`<div ref=${box} style=${{position:'absolute',inset:0,overflow:'hidden',background:'#2c6b2a'}}>
 <canvas ref=${cv} class="skc" style=${{width:'100%',height:'100%',touchAction:'none',display:'block',objectFit:'contain'}}></canvas>
 <div class="skhud"><div class="skh"><small>SCORE</small><b>${sc}</b></div><div class=${'skh'+(bn?' hot':'')}><small>🍎 BONUS</small><b>${bn?'GRAB IT!':ap+' / 5'}</b></div><div class="skh"><small>MODE</small><b>WALLS OPEN</b></div></div>
 <div class="skpad"><span></span><button onPointerDown=${()=>go([0,-1])}>▲</button><span></span><button onPointerDown=${()=>go([-1,0])}>◀</button><button onPointerDown=${()=>go([0,1])}>▼</button><button onPointerDown=${()=>go([1,0])}>▶</button></div></div>`;
}

function Snake(p){const[k,setK]=useState(0),box=useRef(),pr=useRef({v:0}).current;
 useEffect(()=>{const b=box.current;let w=b.clientWidth,h=b.clientHeight,t;const ro=new ResizeObserver(()=>{clearTimeout(t);t=setTimeout(()=>{const W=b.clientWidth,H=b.clientHeight;if(Math.abs(W-w)>w*.04||Math.abs(H-h)>h*.04){w=W;h=H;if(!pr.v)setK(q=>q+1)}},250)});ro.observe(b);return()=>{ro.disconnect();clearTimeout(t)}},[]);
 return html`<div ref=${box} style=${{position:'absolute',inset:0}}><${SnakeGame} ...${p} key=${k} pr=${pr}/></div>`}
