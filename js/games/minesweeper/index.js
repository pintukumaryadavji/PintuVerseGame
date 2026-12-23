/* PintuVerse - Game: Minesweeper Ultra */
const MS_CSS=`.msx{width:100%;max-width:380px;margin:0 auto;padding:12px;border-radius:20px;background:linear-gradient(160deg,#10243f,#081120);border:1px solid #d9b45b;color:#fff;text-align:center;user-select:none;-webkit-user-select:none}
.msx .hud{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:10px}
.msx .hud div{background:#050b16;border-radius:10px;padding:5px 0;font:800 16px/1.3 system-ui;color:#ffd97a}
.msx .hud small{display:block;font-size:11px;font-weight:500;color:#9fb3d1}
.msx .brd{display:grid;gap:3px;touch-action:manipulation}
.msx .brd button{aspect-ratio:1;min-width:0;padding:0;margin:0;border:0;border-radius:6px;font-weight:900;line-height:1;color:#fff;cursor:pointer;background:linear-gradient(145deg,#3f6fb5,#24467c);box-shadow:inset 0 2px 0 #ffffff40,0 2px 0 #0b1a33}
.msx .brd button.op{background:#0b1628;box-shadow:inset 0 0 0 1px #ffffff14}
.msx .brd button.bm{background:#b4232f}
.msx .brd button.ht{background:#1fa971;outline:2px solid #fff}
.msx .msbar{display:flex;gap:6px;margin-top:10px}
.msx .msbar button{flex:1;margin:0;padding:9px 4px;border-radius:10px;border:1px solid #d9b45b80;background:#0d1b31;color:#fff;font-weight:700;font-size:13px}
.msx .msbar button.on{background:#d9b45b;color:#10182a}
.msx .msbar button:disabled{opacity:.4}
.msx p{margin:9px 0 0;font-size:13px;min-height:18px;color:#cfdcf2}
@media (orientation:landscape) and (max-height:500px){.fsin:has(.msx){width:640px}.msx{max-width:none;display:grid;grid-template-columns:290px 1fr;grid-template-rows:auto auto 1fr;column-gap:12px;align-items:start}.msx .brd{grid-column:1;grid-row:1/4}.msx .hud,.msx .msbar,.msx p{grid-column:2}}`;
function Mines({lv,onEnd}){
 const[N,M,LIVES]={easy:[8,10,3],medium:[10,18,2],hard:[12,30,2]}[lv];
 const[g,setG]=useState(null),[flag,setFlag]=useState(false),[over,setOver]=useState(0),[life,setLife]=useState(LIVES),[hints,setHints]=useState(3),[scan,setScan]=useState(1),[hint,setHint]=useState(-1),[sec,setSec]=useState(0),[msg,setMsg]=useState('Your first tap is always safe. Long-press or right-click to flag.');
 const lp=useRef({}),done=useRef(0),KEY='pv_ms_best_'+lv;
 const[best,setBest]=useState(()=>{try{return +localStorage.getItem(KEY)||0}catch(e){return 0}});
 useEffect(()=>{if(!g||over)return;const t=setInterval(()=>setSec(s=>s+1),1000);return()=>clearInterval(t)},[!!g,over]);
 useEffect(()=>()=>{clearTimeout(lp.current.t);clearTimeout(done.current)},[]);
 const NC=['','#60a5fa','#4ade80','#f87171','#c4a1ff','#fbbf24','#2dd4bf','#fff','#fff'];
 const nb=i=>{const x=i%N,y=i/N|0,o=[];for(let dy=-1;dy<2;dy++)for(let dx=-1;dx<2;dx++){const X=x+dx,Y=y+dy;if((dx||dy)&&X>=0&&Y>=0&&X<N&&Y<N)o.push(Y*N+X)}return o};
 const make=i=>{const m=new Set();while(m.size<M){const k=Math.random()*N*N|0;if(Math.abs(k%N-i%N)<2&&Math.abs((k/N|0)-(i/N|0))<2)continue;m.add(k)}
  const c=Array.from({length:N*N},(_,k)=>({m:m.has(k),r:0,f:0,n:0}));c.forEach((x,k)=>x.n=nb(k).filter(j=>c[j].m).length);return c};
 const buzz=v=>{try{navigator.vibrate&&navigator.vibrate(v)}catch(e){}};
 const toggle=i=>{if(over||!g||g[i].r)return;const c=g.map(x=>({...x}));c[i].f^=1;buzz(25);setG(c)};
 /* open a list of cells: handles blasts, shields, flood fill and win */
 const open=(c,list)=>{let hp=life,boom=0;const st=[...list];
  while(st.length){const k=st.pop(),x=c[k];if(x.r||x.f)continue;x.r=1;
   if(x.m){hp--;boom=1;continue}
   if(!x.n)st.push(...nb(k))}
  const safe=c.filter(x=>x.r&&!x.m).length,win=safe===N*N-M&&hp>0;
  setHint(-1);setLife(Math.max(0,hp));
  if(boom){buzz([80,40,120]);setMsg(hp>0?'Boom! A shield saved you.':'Game over. No shields left.')}
  if(hp<=0){c.forEach(x=>{if(x.m)x.r=1});setOver(1);done.current=setTimeout(()=>onEnd(safe),1500)}
  else if(win){setOver(2);setMsg('Field cleared! Brilliant 🏆');
   if(!best||sec<best){setBest(sec);try{localStorage.setItem(KEY,sec)}catch(e){}}
   done.current=setTimeout(()=>onEnd(safe+100),1500)}
  setG(c)};
 const click=i=>{if(over)return;if(lp.current.fired){lp.current.fired=0;return}
  if(!g){if(!flag)open(make(i),[i]);return}
  const c=g.map(x=>({...x})),x=c[i];
  if(x.r){ /* chord: number tap opens neighbours once flags match */
   if(!x.n||x.m)return;const a=nb(i),marked=a.filter(j=>c[j].f||(c[j].r&&c[j].m)).length;
   if(marked===x.n)open(c,a);return}
  if(flag){toggle(i);return}
  if(!x.f)open(c,[i])};
 const useHint=()=>{if(!g||over||!hints)return;const s=g.map((x,i)=>i).filter(i=>!g[i].r&&!g[i].m&&!g[i].f);if(!s.length)return;
  const edge=s.filter(i=>nb(i).some(j=>g[j].r)),p=edge.length?edge:s;setHint(p[Math.random()*p.length|0]);setHints(hints-1);setMsg('The green box is safe.')};
 const useScan=()=>{if(!g||over||!scan)return;const s=g.map((x,i)=>i).filter(i=>g[i].m&&!g[i].r&&!g[i].f);if(!s.length)return;
  const c=g.map(x=>({...x}));c[s[Math.random()*s.length|0]].f=1;setG(c);setScan(0);setMsg('Radar flagged one mine.')};
 const down=(i,e)=>{lp.current.fired=0;lp.current.type=e.pointerType;clearTimeout(lp.current.t);if(e.pointerType!=='mouse')lp.current.t=setTimeout(()=>{lp.current.fired=1;toggle(i)},420)};
 const up=()=>clearTimeout(lp.current.t);
 const cells=g||Array.from({length:N*N},()=>({m:0,r:0,f:0,n:0}));
 const left=M-cells.filter(x=>x.f||(x.r&&x.m)).length;
 return html`<div class="msx"><style>${MS_CSS}</style>
 <div class="hud"><div><small>Mines</small>${left}</div><div><small>Time</small>${sec}s</div><div><small>Shields</small>${life?'🛡️'.repeat(life):'0'}</div><div><small>Best</small>${best?best+'s':'--'}</div></div>
 <div class="brd" style=${{gridTemplateColumns:`repeat(${N},1fr)`}}>${cells.map((x,i)=>html`<button key=${i} aria-label=${'Cell '+(i+1)} class=${x.r?(x.m?'bm':'op'):i===hint?'ht':''} style=${{fontSize:N>10?13:16,color:NC[x.n]||'#fff'}} onClick=${()=>click(i)} onPointerDown=${e=>down(i,e)} onPointerUp=${up} onPointerLeave=${up} onPointerCancel=${up} onContextMenu=${e=>{e.preventDefault();if(lp.current.type==='mouse')toggle(i)}}>${x.r?(x.m?'💣':x.n||''):x.f?'🚩':''}</button>`)}</div>
 <div class="msbar"><button class=${flag?'on':''} onClick=${()=>setFlag(!flag)}>🚩 Flag ${flag?'on':'off'}</button><button disabled=${!g||over||!hints} onClick=${useHint}>💡 Hint ${hints}</button><button disabled=${!g||over||!scan} onClick=${useScan}>📡 Radar ${scan}</button></div>
 <p aria-live="polite">${msg}</p></div>`;
}
