/* PintuVerse - Game: 2048 Merge */
function G2048({lv,onEnd}){
 const N=lv==='easy'?5:4,P4=lv==='hard'?.3:.1,T0=useRef(null),[,f]=useState(0);
 const add=b=>{const e=[];b.forEach((v,i)=>v||e.push(i));if(e.length)b[e[Math.random()*e.length|0]]=Math.random()<P4?4:2;return b};
 const S=useRef(null);if(!S.current)S.current={b:add(add(Array(N*N).fill(0))),sc:0};
 const mv=d=>{const s=S.current,b=s.b,nb=Array(N*N).fill(0);let gain=0;
  for(let r=0;r<N;r++){const line=[];for(let c=0;c<N;c++)line.push(b[d<2?r*N+c:c*N+r]);if(d==1||d==3)line.reverse();
   const t=line.filter(Boolean),o=[];for(let k=0;k<t.length;k++){if(t[k]==t[k+1]){o.push(t[k]*2);gain+=t[k]*2;k++}else o.push(t[k])}
   while(o.length<N)o.push(0);if(d==1||d==3)o.reverse();for(let c=0;c<N;c++)nb[d<2?r*N+c:c*N+r]=o[c]}
  if(nb.some((v,i)=>v!==b[i])){add(nb);s.b=nb;s.sc+=gain;f(x=>x+1);
   if(!nb.includes(0)&&!nb.some((v,i)=>(i%N<N-1&&v==nb[i+1])||(i+N<N*N&&v==nb[i+N])))setTimeout(()=>onEnd(Math.floor(s.sc/10)),700)}};
 useEffect(()=>{const key=e=>{const d={ArrowLeft:0,ArrowRight:1,ArrowUp:2,ArrowDown:3}[e.key];if(d!==undefined){mv(d);e.preventDefault()}};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[]);
 const sw=e=>{const t=e.changedTouches[0],[x0,y0]=T0.current||[0,0],dx=t.clientX-x0,dy=t.clientY-y0;if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;Math.abs(dx)>Math.abs(dy)?mv(dx>0?1:0):mv(dy>0?3:2)};
 const col=v=>v?`hsl(${(Math.log2(v)*38+250)%360},65%,${Math.max(32,58-Math.log2(v)*2)}%)`:'rgba(255,255,255,.07)';
 return html`<div class="center"><p>Score: <b>${S.current.sc}</b> · swipe or use the arrow keys</p>
 <div class="cards" style=${{gridTemplateColumns:`repeat(${N},1fr)`,maxWidth:340,gap:6,touchAction:'none'}} onTouchStart=${e=>{T0.current=[e.touches[0].clientX,e.touches[0].clientY]}} onTouchEnd=${sw}>${S.current.b.map((v,i)=>html`<div key=${i} class="cl" style=${{background:col(v),fontSize:v>999?16:v>99?20:24,color:'#fff'}}>${v||''}</div>`)}</div>
 <div class="pad"><span></span><button onClick=${()=>mv(2)}>▲</button><span></span><button onClick=${()=>mv(0)}>◀</button><button onClick=${()=>mv(3)}>▼</button><button onClick=${()=>mv(1)}>▶</button></div></div>`;
}
