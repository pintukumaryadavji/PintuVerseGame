/* PintuVerse - UI: game card */
/* DISPLAY ONLY: these "playing" numbers are simulated, not real visitors.
   To use real counts later, replace LIVE with data from a server. */
const LIVE=(()=>{const fixed={ludo:2400,snake:1800,moto:3100,memory:956,math:743,ttt:1200},base={},now={},subs=new Set(),
 get=id=>{if(!base[id])base[id]=now[id]=fixed[id]||Math.round(500+Math.random()*2500);return now[id]};
 setInterval(()=>{if(document.hidden)return;for(const id in base){const b=base[id],v=now[id]+Math.round((Math.random()-.5)*b*.05);
  now[id]=Math.max(500,Math.round(b*.93),Math.min(Math.round(b*1.07),fixed[id]?v:Math.min(3000,v)))}subs.forEach(f=>f())},5000);
 return{get,sub:f=>(subs.add(f),()=>subs.delete(f))}})();
function PlayCount({id}){const[n,setN]=React.useState(()=>LIVE.get(id));
 React.useEffect(()=>LIVE.sub(()=>setN(LIVE.get(id))),[id]);
 return n<1000?n:(n/1000).toFixed(1)+'k'}
const GameCard=React.memo(({x,best,pl,onPick})=>html`<div class="card game" onClick=${()=>onPick(x.id)}><div class="art" dangerouslySetInnerHTML=${{__html:ART[x.id]}}></div><div class="grow"><h3>${x.name}</h3><span class="badge">${best?'★ '+best+' pts':'New'}</span></div>${x.top?html`<div class="pcount">🔥 Top Pick</div>`:null}<div class="mute gsub">${x.d}</div><button class="pri" style=${{width:'100%',marginTop:10}} onClick=${e=>{e.stopPropagation();onPick(x.id)}}>Play Now</button></div>`);

/* All Games page: search box + category buttons. A game can be in more than one category. */
const CATS=[['All'],['Racing',['moto','rival']],['Puzzle',['memory','g2048','chess','mines']],['Brain',['math','guess','stroop','memory','chess']],['Multiplayer',['ludo','ttt']],['Arcade',['snake','flappy','breakout','fruit']]];
function AllGames({best,onPick}){
 const[q,setQ]=React.useState(''),[cat,setCat]=React.useState('All'),ids=(CATS.find(c=>c[0]===cat)||[])[1],t=q.trim().toLowerCase(),
  list=GAMES.filter(x=>(!ids||ids.includes(x.id))&&x.name.toLowerCase().includes(t));
 return html`<div class="gbar"><h2>All games</h2>
 <input type="search" class="gsearch" placeholder="Search game..." aria-label="Search game" value=${q} onChange=${e=>setQ(e.target.value)}/></div>
 <div class="gcats">${CATS.map(([c])=>html`<button type="button" key=${c} class=${c===cat?'on':''} aria-pressed=${c===cat} onClick=${()=>setCat(c)}>${c}</button>`)}</div>
 ${list.length?html`<div class="ggrid allg">${list.map(x=>html`<${GameCard} key=${x.id} x=${x} best=${best?.[x.id]} onPick=${onPick}/>`)}</div>`:html`<div class="card center mute">No game found. Try another name or tap All.</div>`}`}
