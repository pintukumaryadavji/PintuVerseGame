/* Rider Pro Rivals: cached parallax scenery, new scene every 20 s.
   Real photos: put newyear/tokyo/dubai/snow/beach/volcano .jpg in images/rival/ */
const RVBG=(()=>{const TW=1024,TH_=384,cache={},photo={};
// id, sky top/bottom, far, mid, ground a/b, fog, glow, night
const L=[['newyear','#05081e','#2b1d5e','#1e1d4a','#121330','#1b1f40','#161a36','#5b4694','#ffd97a',1],
['tokyo','#050718','#4a2160','#191634','#0e0c22','#12111f','#171526','#6a3b86','#ff3fb0',1],
['dubai','#0b1233','#c9803f','#3a2b3c','#1d1524','#3b2d22','#443426','#c99560','#ffc461',1],
['snow','#557fb0','#dbe7f0','#7d93ab','#2d4250','#e3ebf2','#d4dfe9','#e6eef5','#ffffff',0],
['beach','#31477e','#ffac5e','#6b4a63','#201820','#8d6a49','#977251','#f3b381','#ffd27a',0],
['volcano','#140c0e','#7a2a16','#2a1c1d','#140e0f','#211a19','#2a201e','#6e3426','#ff5a14',1]];
const rnd=s=>{const v=Math.sin(s*127.1)*43758.5453;return v-Math.floor(v)};
const mk=()=>{const c=document.createElement('canvas');c.width=TW;c.height=TH_;return[c,c.getContext('2d')]};
const soft=(g,px,py,r,col,a)=>{for(const o of[-TW,0,TW]){const q=g.createRadialGradient(px+o,py,0,px+o,py,r);q.addColorStop(0,col);q.addColorStop(1,col+'00');g.globalAlpha=a;g.fillStyle=q;g.fillRect(px+o-r,py-r,r*2,r*2)}g.globalAlpha=1};
const ridge=(g,col,base,amp,seed,snow)=>{const p=[];for(let u=0;u<=TW;u+=4){const a=u/TW*Math.PI*2;p.push(base-amp*(.55+.25*Math.sin(a*3+seed)+.13*Math.sin(a*7+seed*2)+.07*Math.sin(a*17+seed))-rnd(u%TW+seed)*4)}
 g.save();g.beginPath();g.moveTo(0,TH_);p.forEach((y,i)=>g.lineTo(i*4,y));g.lineTo(TW,TH_);g.clip();g.fillStyle=col;g.fillRect(0,0,TW,TH_);
 if(snow){const q=g.createLinearGradient(0,base-amp,0,base-amp*.4);q.addColorStop(0,'#fff');q.addColorStop(1,'#ffffff00');g.fillStyle=q;g.fillRect(0,0,TW,TH_)}
 for(let i=0;i<1600;i++){const u=rnd(i+seed)*TW,y=base-amp+rnd(i*3+seed)*amp*1.2;g.fillStyle=i&1?'rgba(255,255,255,.07)':'rgba(0,0,0,.09)';g.fillRect(u,y,2+rnd(i)*3,5+rnd(i*5)*12)}g.restore()};
const tower=(g,id,u,w,h,i)=>{const q=g.createLinearGradient(u,0,u+w,0);q.addColorStop(0,id==='dubai'?'#8a6238':'#26234a');q.addColorStop(1,'#0c0a18');g.fillStyle=q;g.fillRect(u,TH_-h,w,h);
 if(id==='dubai'&&i%4===0)g.fillRect(u+w*.45,TH_-h-45,3,45);
 for(let y=TH_-h+6;y<TH_;y+=7)for(let k=u+3;k<u+w-4;k+=6)if(rnd(k*y)>.62){g.fillStyle=id==='dubai'?'#ffd58a':rnd(k+y)>.5?'#ffdca0':'#8fe8ff';g.fillRect(k,y,2.5,3)}
 if(id==='tokyo'&&i%3===0){const c=i%2?'#ff3fb0':'#2fe6ff';soft(g,u+w/2,TH_-h*.6,34,c,.55);g.fillStyle=c;g.fillRect(u+w*.35,TH_-h*.75,6,h*.3)}};
const build=t=>{const[id,s1,s2,far,mid,,,fog,glow]=t,[a,g]=mk(),[b,m]=mk();
 let q=g.createLinearGradient(0,0,0,TH_);q.addColorStop(0,s1);q.addColorStop(1,s2);g.fillStyle=q;g.fillRect(0,0,TW,TH_);
 const cc=id==='volcano'?'#3b3235':id==='tokyo'?'#7a4f8f':'#ffffff';
 for(let i=0;i<16;i++){const cx=rnd(i+2)*TW,cy=25+rnd(i+31)*170;for(let k=0;k<14;k++)soft(g,cx+(rnd(i*k+1)-.5)*130,cy+(rnd(i*k+7)-.5)*24,12+rnd(k+i)*28,cc,.16)}
 if(id==='beach'||id==='snow')soft(g,700,id==='beach'?300:90,120,glow,.95);
 if(id==='beach'){g.fillStyle='#35496b';g.fillRect(0,312,TW,72);for(let i=0;i<700;i++){const y=314+rnd(i)*70,near=rnd(i+9)<.45;g.fillStyle=near?'#ffd58acc':'#ffffff22';g.fillRect(near?700+(rnd(i+3)-.5)*(y-290)*2:rnd(i+3)*TW,y,4+rnd(i+5)*14,1.5)}}
 else if(id==='volcano'){g.fillStyle=far;g.beginPath();g.moveTo(230,TH_);g.lineTo(470,135);g.lineTo(545,135);g.lineTo(800,TH_);g.fill();soft(g,508,138,80,glow,.9);
  g.strokeStyle='#ff6a1a';for(let k=0;k<5;k++){let u=478+k*14,y=137;g.lineWidth=2+rnd(k)*3;g.beginPath();g.moveTo(u,y);while(y<330){y+=18;u+=(k-2)*6+(rnd(y+k)-.5)*14;g.lineTo(u,y)}g.stroke()}
  for(let i=0;i<40;i++)soft(g,510+i*5+(rnd(i)-.5)*50,125-i*3,16+i,'#4a4042',.28);ridge(g,far,TH_,75,4)}
 else if(id==='tokyo'||id==='dubai'){for(let i=0;i<34;i++)tower(g,id,i*30,24,60+rnd(i+4)*(id==='dubai'&&i%9===4?260:130),i)}
 else{ridge(g,far,345,id==='snow'?230:130,1,id==='snow');soft(g,300,330,200,fog,.5);ridge(g,far,375,90,5,id==='snow')}
 for(let i=0;i<22;i++){const u=20+rnd(i+60)*(TW-40),h=40+rnd(i+80)*55,y=TH_-h;
  if(id==='candy'){m.fillStyle='#f4ece6';m.fillRect(u-2,y,4,h);const c=['#e8336d','#2fa9c9','#f2a01f'][i%3],r=18;const o=m.createRadialGradient(u-6,y-6,2,u,y,r);o.addColorStop(0,'#fff');o.addColorStop(.35,c);o.addColorStop(1,'#5a1536');m.fillStyle=o;m.beginPath();m.arc(u,y,r,0,7);m.fill();m.strokeStyle='#ffffffaa';m.lineWidth=3;m.beginPath();for(let k=0;k<60;k++){const an=k*.3,rr=k*.27;m.lineTo(u+Math.cos(an)*rr,y+Math.sin(an)*rr)}m.stroke()}
  else if(id==='snow'){m.fillStyle=mid;for(let k=0;k<h;k+=3){const w=k*.3+rnd(k+i)*6;m.fillRect(u-w/2,y+k,w,3)}m.fillStyle='#ffffffaa';for(let k=8;k<h;k+=11)m.fillRect(u-k*.12,y+k,k*.24,2)}
  else if(id==='beach'){m.strokeStyle=mid;m.lineWidth=5;m.beginPath();m.moveTo(u,TH_);m.quadraticCurveTo(u+12,y+30,u+6,y);m.stroke();m.lineWidth=3;for(let k=0;k<8;k++){const d=(k-3.5)*11;m.beginPath();m.moveTo(u+6,y);m.quadraticCurveTo(u+6+d*.6,y-16,u+6+d,y+8+Math.abs(d)*.2);m.stroke()}}
  else if(id==='tokyo'||id==='dubai'){if(i%2)tower(m,id,u,34,h*.9,i)}}
 if(id==='volcano')ridge(m,mid,TH_,45,8);
 q=m.createLinearGradient(0,TH_-70,0,TH_);q.addColorStop(0,fog+'00');q.addColorStop(1,fog+'88');m.globalCompositeOperation='source-atop';m.fillStyle=q;m.fillRect(0,0,TW,TH_);
 return[a,b]};
const get=i=>{const t=L[i];if(!(i in photo)){const im=new Image();im.src='images/rival/'+t[0]+'.jpg';photo[i]=im}return cache[i]||(cache[i]=build(t))};
const tile=(x,c,pan,W,h,y,mirror)=>{const w=Math.max(mirror?c.width*h/c.height:TW*Math.max(1,h/TH_),1),n=Math.floor(pan/w);for(let k=n,px=n*w-pan;px<W;k++,px+=w){if(mirror&&k&1){x.save();x.translate(px+w,y);x.scale(-1,1);x.drawImage(c,0,0,w+1,h);x.restore()}else x.drawImage(c,px,y,w+1,h)}};
const scene=(x,i,pan,W,HY,al)=>{const[a,b]=get(i),p=photo[i];x.globalAlpha=al;
 if(p.complete&&p.naturalWidth)tile(x,p,pan*.05,W,HY+2,0,1);else{tile(x,a,pan*.05,W,HY+2,0);tile(x,b,pan*.25,W,HY+2,0)}x.globalAlpha=1};
const mix=(a,b,f)=>'#'+[1,3,5].map(k=>Math.round(parseInt(a.substr(k,2),16)*(1-f)+parseInt(b.substr(k,2),16)*f).toString(16).padStart(2,'0')).join('');
(new Image).src='images/rival/newyear.jpg';
return{
 sky(x,time,pan,W,HY,th){const n=Math.floor(time/20),i=n%6,j=(n+1)%6,r=time%20,f=r>17?(r-17)/3:0;if(r>14)get(j);
  scene(x,i,pan,W,HY,1);if(f)scene(x,j,pan,W,HY,f);
  const A=L[i],B=L[j],c=k=>mix(A[k],B[k],f);return{...th,g:[c(5),c(6)],fog:c(7),glow:c(8),night:(f>.5?B:A)[9]}},
 shine(x,W,H,HY,off,hw,camX,col){x.save();x.globalCompositeOperation='lighter';for(const lane of[-.62,.05,.68]){const q=x.createLinearGradient(0,HY,0,H);q.addColorStop(0,col+'00');q.addColorStop(.25,col+'38');q.addColorStop(1,col+'00');x.fillStyle=q;x.beginPath();
   for(let y=HY+4;y<H;y+=8)x.lineTo(W/2+off[y]+(lane-camX)*hw[y]-hw[y]*.035,y);for(let y=H-1;y>HY+4;y-=8)x.lineTo(W/2+off[y]+(lane-camX)*hw[y]+hw[y]*.035,y);x.fill()}x.restore()}}})();
