/* PintuVerse - Game: 2048 Merge */
function G2048({lv,onEnd}){
 const N=lv==='easy'?5:4,P4=lv==='hard'?.3:.1,KEY='pv_2048_best_'+N,[,f]=useState(0),[host,setHost]=useState(null),C0=React.useContext(GC),root=useRef(),T0=useRef(null),over=useRef(0),api=useRef({});
 const load=()=>{try{return+localStorage.getItem(KEY)||0}catch(e){return 0}};
 const spawn=s=>{const used=new Set(s.t.filter(a=>!a.dead).map(a=>a.i)),e=[];for(let i=0;i<N*N;i++)used.has(i)||e.push(i);if(e.length)s.t.push({id:++s.id,i:e[Math.random()*e.length|0],v:Math.random()<P4?4:2,k:'new'})};
 const R=useRef(null);if(!R.current){const s={t:[],id:0,sc:0,cb:0};spawn(s);spawn(s);R.current={s,h:[],got:new Set(),best:load(),coins:window.__pvCoins||0,max:0,left:5,msg:'',party:0,hint:''}}
 const G=R.current,S=G.s;
 // same slide and merge rules as before, but each tile keeps its id so it can animate
 const plan=d=>{const live=S.t.filter(a=>!a.dead),at=[];live.forEach(a=>at[a.i]=a);const out=[];let gain=0,moved=false,made=[];
  for(let r=0;r<N;r++){const idx=[];for(let c=0;c<N;c++)idx.push(d<2?r*N+c:c*N+r);if(d==1||d==3)idx.reverse();const t=idx.map(i=>at[i]).filter(Boolean);
   for(let k=0,p=0;k<t.length;k++,p++){const a=t[k],b=t[k+1],i=idx[p];if(b&&a.v===b.v){out.push({...a,i,dead:1},{...b,i,dead:1},{i,v:a.v*2,k:'pop'});gain+=a.v*2;made.push(a.v*2);moved=true;k++}else{if(a.i!==i)moved=true;out.push({...a,i,k:''})}}}
  return{out,gain,moved,made}};
 const stuck=()=>{const b=Array(N*N).fill(0);S.t.forEach(a=>a.dead||(b[a.i]=a.v));return !b.includes(0)&&!b.some((v,i)=>(i%N<N-1&&v==b[i+1])||(i+N<N*N&&v==b[i+N]))};
 const award=v=>{const c={128:25,256:50,512:100}[v];if(!c||G.got.has(v))return;G.got.add(v);G.coins+=c;window.dispatchEvent(new CustomEvent('pv-coins',{detail:c}));G.msg=v+' tile! +'+c+' coins';G.party++;const n=G.party;setTimeout(()=>{if(G.party===n){G.party=0;G.msg='';f(x=>x+1)}},2600)};
 const mv=d=>{if(document.querySelector('.fsov'))return;const p=plan(d);if(!p.moved)return;
  G.h.push({t:S.t.filter(a=>!a.dead).map(a=>({...a,k:''})),sc:S.sc,cb:S.cb});if(G.h.length>5)G.h.shift();
  S.t=p.out.map(a=>a.id?a:{...a,id:++S.id});S.cb=p.gain?S.cb+1:0;S.sc+=p.gain*Math.max(1,Math.min(3,S.cb));spawn(S);G.hint='';
  C0.sc&&C0.sc(S.sc);if(p.gain)SFX.click();
  p.made.forEach(v=>{if(v===2048&&G.max<2048){SFX.win();G.msg='You made 2048!';G.party++;const n=G.party;setTimeout(()=>{if(G.party===n){G.party=0;G.msg='';f(x=>x+1)}},3500)}G.max=Math.max(G.max,v);award(v)});
  if(S.sc>G.best){G.best=S.sc;try{localStorage.setItem(KEY,S.sc)}catch(e){}}
  f(x=>x+1);if(stuck()){clearTimeout(over.current);over.current=setTimeout(()=>onEnd(Math.floor(S.sc/10)),900)}};
 const undo=()=>{if(document.querySelector('.fsov')||!G.left)return;const h=G.h.pop();if(!h)return;G.left--;clearTimeout(over.current);S.t=h.t;S.sc=h.sc;S.cb=h.cb;G.hint='';C0.sc&&C0.sc(S.sc);f(x=>x+1)};
 const hint=()=>{let best=-1,n='';[0,1,2,3].forEach(d=>{const p=plan(d);if(!p.moved)return;const l=p.out.filter(a=>!a.dead),m=Math.max(...l.map(a=>a.v)),corner=l.some(a=>a.v===m&&(a.i%N===0||a.i%N===N-1)&&(a.i<N||a.i>=N*(N-1)));const v=p.gain+(N*N-l.length)*16+(corner?m:0);if(v>best){best=v;n=['← Left','→ Right','↑ Up','↓ Down'][d]}});G.hint=n;f(x=>x+1)};
 api.current.mv=mv;
 useEffect(()=>{const key=e=>{const d={arrowleft:0,arrowright:1,arrowup:2,arrowdown:3,a:0,d:1,w:2,s:3}[e.key.toLowerCase()];if(d!==undefined&&!e.ctrlKey&&!e.metaKey){e.preventDefault();if(!e.repeat)api.current.mv(d)}};window.addEventListener('keydown',key);
  const el=root.current.closest('.fs');setHost(el);return()=>{window.removeEventListener('keydown',key);clearTimeout(over.current)}},[]);
 const sw=e=>{if(!T0.current)return;const t=e.changedTouches[0],dx=t.clientX-T0.current[0],dy=t.clientY-T0.current[1];if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;Math.abs(dx)>Math.abs(dy)?mv(dx>0?1:0):mv(dy>0?3:2)};
 const th=G.max>=1024?3:G.max>=512?2:G.max>=256?1:0;
 const C=['#5b6b8c','#2f80ed','#0f9d8a','#2e9e44','#c98a00','#e8660c','#d7263d','#c2187a','#8e2de2','#4b39d6','#b8860b'];
 const pos=i=>`translate(calc(${i%N} * (100% + 8px)),calc(${i/N|0} * (100% + 8px)))`,size=`calc((100% - ${(N-1)*8}px) / ${N})`;
 return html`<div class="g48" ref=${root} onTouchStart=${e=>{T0.current=[e.touches[0].clientX,e.touches[0].clientY]}} onTouchEnd=${sw}>
 ${host&&ReactDOM.createPortal(html`<div class="g48bg">${[0,1,2,3].map(i=>html`<i key=${i} class=${'t'+i+(i===th?' on':'')}></i>`)}${Array.from({length:18},(_,i)=>html`<b key=${'p'+i} style=${{left:(i*37%100)+'%',animationDelay:-(i*1.7)+'s',animationDuration:(9+i%7)+'s'}}></b>`)}</div>`,host)}
 ${G.party>0&&ReactDOM.createPortal(html`<${Confetti} key=${G.party}/>`,document.body)}
 <div class="g48top">${[['Score',S.sc],['Best',G.best],['Coins',G.coins]].map(a=>html`<div key=${a[0]}><small>${a[0]}</small><strong>${a[1]}</strong></div>`)}</div>
 <div class="g48msg">${G.msg||(S.cb>1?'Combo x'+Math.min(3,S.cb):G.hint?'Try '+G.hint:'Swipe or use the arrow keys')}</div>
 <div class="g48board"><div class="g48in">
  ${Array.from({length:N*N},(_,i)=>html`<span key=${'c'+i} style=${{width:size,height:size,transform:pos(i)}}></span>`)}
  ${[...S.t].sort((a,b)=>a.id-b.id).map(a=>html`<div key=${a.id} class=${'g48t '+(a.k||'')+(a.dead?' dead':'')} style=${{width:size,height:size,transform:pos(a.i)}}><em style=${{background:C[Math.min(10,Math.log2(a.v)-1)],fontSize:a.v>999?22:a.v>99?27:34}}>${a.v}</em></div>`)}
 </div></div>
 <div class="g48act"><button onClick=${undo} disabled=${!G.h.length||!G.left}>Undo (${G.left})</button><button onClick=${hint}>Hint</button></div>
 <div class="g48pad">${[['◀',0,'Left'],['▲',2,'Up'],['▼',3,'Down'],['▶',1,'Right']].map(a=>html`<button key=${a[1]} aria-label=${a[2]} onClick=${()=>mv(a[1])}>${a[0]}</button>`)}</div></div>`;
}
