/* PintuVerse - UI: quests and player widgets */
function Av({u,size=56,cls='pav'}){const a=u.av||0;return a===0?html`<img class=${cls} src=${IMG_BOY} alt="" style=${{width:size,height:size}}/>`:html`<div class=${cls} style=${{width:size,height:size,fontSize:size*.55}}>${AV[a]}</div>`}
function Banner({u,dn}){const L=lvlOf(u.xp??u.total??0),big=dn||u.dn||u.name;
 return html`<div class="ban" style=${{background:BN[u.bn||0]}}><${Av} u=${u} size=${64} cls="av"/><div><div style=${{fontSize:22,fontWeight:800}}>${big}</div><div style=${{opacity:.9,fontSize:13}}>@${u.name} · ${rank(L)} · Level ${L} · ${u.total||0} pts</div></div></div>`}

function PlayerCard({u,self,onBeat}){
 return html`<div style=${{marginTop:16}}><${Banner} u=${u}/><div class="grid" style=${{marginTop:10}}>${GAMES.filter(g=>u.best?.[g.id]).map(g=>html`<div key=${g.id} class="card"><b>${g.name}</b><div class="mute">Best: ${u.best[g.id]}</div>${!self&&html`<button style=${{marginTop:6}} onClick=${()=>onBeat(u,g.id)}>Beat this score</button>`}</div>`)}</div></div>`}

const QPOOL=[[{id:'p3',t:'Play 3 games',goal:3,r:40,k:'plays'},{id:'p5',t:'Play 5 games',goal:5,r:70,k:'plays'}],[{id:'k2',t:'Try 2 different games',goal:2,r:40,k:'kinds'},{id:'k3',t:'Try 3 different games',goal:3,r:60,k:'kinds'}],[{id:'s100',t:'Score 100 in a single game',goal:100,r:50,k:'best'},{id:'s300',t:'Score 300 in a single game',goal:300,r:80,k:'best'},{id:'t500',t:'Earn 500 points today',goal:500,r:70,k:'pts'}]];
const qDay=()=>new Date().toISOString().slice(0,10);
const qBase=q=>q&&q.d===qDay()?q:{d:qDay(),plays:0,pts:0,best:0,kinds:[],claimed:[]};
function questsFor(me){const b=qBase(me&&me.q),h=[...b.d].reduce((a,c)=>(a*31+c.charCodeAt(0))|0,7);return QPOOL.map((g,i)=>{const d=g[Math.abs(h+i*7)%g.length],v=d.k==='kinds'?b.kinds.length:(b[d.k]||0);return{...d,val:Math.min(v,d.goal),done:v>=d.goal,claimed:(b.claimed||[]).includes(d.id)}})}
function qUp(q,pts,game){const b=qBase(q);return{...b,plays:b.plays+1,pts:b.pts+pts,best:Math.max(b.best,pts),kinds:b.kinds.includes(game)?b.kinds:[...b.kinds,game]}}
