/* PintuVerse - Game: Minesweeper */
function Mines({lv,onEnd}){
 const[N,M]={easy:[8,10],medium:[10,18],hard:[12,34]}[lv],[g,setG]=useState(null),[flag,setFlag]=useState(false),[over,setOver]=useState(0);
 const NC=['','#60a5fa','#4ade80','#f87171','#a78bfa','#fbbf24','#2dd4bf','#fff','#fff'];
 const nb=i=>{const x=i%N,y=i/N|0,o=[];for(let dy=-1;dy<2;dy++)for(let dx=-1;dx<2;dx++){const X=x+dx,Y=y+dy;if((dx||dy)&&X>=0&&Y>=0&&X<N&&Y<N)o.push(Y*N+X)}return o};
 const click=i=>{if(over)return;let c=g;
  if(!c){const m=new Set();while(m.size<M){const k=Math.random()*N*N|0;if(Math.abs(k%N-i%N)<2&&Math.abs((k/N|0)-(i/N|0))<2)continue;m.add(k)}c=Array.from({length:N*N},(_,k)=>({m:m.has(k),r:0,f:0,n:0}));c.forEach((x,k)=>x.n=nb(k).filter(j=>c[j].m).length)}
  else c=c.map(x=>({...x}));
  if(flag){if(!c[i].r)c[i].f^=1;setG(c);return}
  if(c[i].f||c[i].r){setG(c);return}
  if(c[i].m){c.forEach(x=>{if(x.m)x.r=1});setG(c);setOver(1);const s=c.filter(x=>x.r&&!x.m).length;setTimeout(()=>onEnd(s),1200);return}
  const st=[i];while(st.length){const k=st.pop();if(c[k].r||c[k].f)continue;c[k].r=1;if(!c[k].n)nb(k).forEach(j=>{if(!c[j].r&&!c[j].m)st.push(j)})}
  setG(c);const rev=c.filter(x=>x.r&&!x.m).length;if(rev===N*N-M){setOver(2);setTimeout(()=>onEnd(rev+100),1000)}};
 const cells=g||Array.from({length:N*N},()=>({m:0,r:0,f:0,n:0}));
 return html`<div class="center"><p>Mines left: <b>${M-cells.filter(x=>x.f).length}</b> · <button class=${flag?'on':''} onClick=${()=>setFlag(!flag)}>${flag?'Flag mode: ON':'Flag mode: OFF'}</button></p>
 <div class="cards" style=${{gridTemplateColumns:`repeat(${N},1fr)`,maxWidth:360,gap:3}}>${cells.map((x,i)=>html`<button key=${i} class="cl" style=${{background:x.r?(x.m?'#ef4444':'rgba(255,255,255,.1)'):'var(--a)',fontSize:N>10?13:16,color:NC[x.n]||'#fff',border:0}} onClick=${()=>click(i)}>${x.r?(x.m?'💣':x.n||''):x.f?'🚩':''}</button>`)}</div>
 <p class="mute">${over==2?'Field cleared!':'Tap to reveal. Turn on flag mode to mark mines.'}</p></div>`;
}
