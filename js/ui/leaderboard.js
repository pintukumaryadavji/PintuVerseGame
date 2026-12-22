/* PintuVerse - UI: leaderboard */
function LbAv({u,size}){return html`<${Av} u=${u} size=${size} cls="lbp-av"/>`}
function LbNum({v}){const n=useCount(v,900);return html`<span>${n.toLocaleString()}</span>`}
function LbDetail({u,me,self,onBeat}){
 const gs=GAMES.filter(g=>u.best?.[g.id]);
 if(!gs.length)return html`<div class="lbp-det"><span class="mute">No game scores yet.</span></div>`;
 return html`<div class="lbp-det">${!self&&me&&html`<div class="lbp-vs"><span class="a">You</span><span>vs</span><span class="b">${u.dn||u.name}</span></div>`}
  ${gs.map(g=>{const a=u.best[g.id]||0,m=me?.best?.[g.id]||0,mx=Math.max(a,m,1);return html`<div class="lbp-g" key=${g.id}><div class="lbp-gh"><b>${g.ic||'🎮'} ${g.name}</b>${!self&&html`<button class="lbp-beat" onClick=${e=>{e.stopPropagation();onBeat(u,g.id)}}>Beat ${a.toLocaleString()}</button>`}</div>
   ${!self&&me&&html`<div class="lbp-bar mine"><i style=${{width:(m/mx*100)+'%'}}></i><em>${m.toLocaleString()}</em></div>`}
   <div class="lbp-bar"><i style=${{width:(a/mx*100)+'%'}}></i><em>${a.toLocaleString()}</em></div></div>`})}</div>`}
function Board({rows,uid,onBeat,online}){
 const[tab,setTab]=useState('total'),[q,setQ]=useState(''),[sel,setSel]=useState(null),[lim,setLim]=useState(25);
 const val=r=>!r?0:tab==='total'?(r.total||0):tab==='coins'?(r.coins||0):(r.best?.[tab]||0);
 const base=[...rows].sort((a,b)=>val(b)-val(a)),pos=new Map(base.map((r,i)=>[r.id,i+1])),ranked=base.filter(r=>val(r)>0),qq=q.trim().toLowerCase();
 const hit=qq?base.filter(r=>(r.name||'').toLowerCase().includes(qq)||(r.dn||'').toLowerCase().includes(qq)||String(r.id).toLowerCase().includes(qq)):null;
 const top=qq?[]:ranked.slice(0,3),rest=qq?hit:ranked.slice(3),shown=rest.slice(0,lim);
 const mx=Math.max(1,val(ranked[0])),meR=rows.find(r=>r.id===uid),mp=meR?pos.get(uid):0,unit=tab==='coins'?'coins':'pts';
 const above=mp>1?base[mp-2]:null,nxt=mp===1?base[1]:null,mv=val(meR);
 const gap=!meR?'':mv<=0?'Play to get on the board':above?(val(above)-mv+1).toLocaleString()+' '+unit+' to pass '+(above.dn||above.name):nxt?'You lead by '+(mv-val(nxt)).toLocaleString()+' '+unit:'You are #1';
 const TABS=[['total','🏆','Overall'],['coins','🪙','Coins'],...GAMES.map(g=>[g.id,g.ic||'🎮',g.name])];
 const find=()=>{setQ('');setLim(1e4);setTimeout(()=>{const el=document.querySelector('.lbp-row.me,.lbp-pc.me');el&&el.scrollIntoView({behavior:'smooth',block:'center'})},60)};
 const tg=id=>setSel(sel===id?null:id),selR=sel&&rows.find(r=>r.id===sel);
 return html`<div class="lbp">
  <div class="lbp-hero" style=${{backgroundImage:`url(${IMG_HERO})`}}><div class="lbp-ht"><h2>Leaderboard</h2><p>Top players of PintuVerse</p></div>
   <div class="lbp-pills"><span><b>${rows.length}</b>Players</span>${online&&html`<span><b>🟢 ${online.size}</b>Online now</span>`}<span><b>${ranked.length?mx.toLocaleString():'—'}</b>Top score</span>${mp>0&&mv>0&&html`<span><b>#${mp}</b>Your rank</span>`}${mp>0&&mv>0&&html`<span><b>Top ${Math.max(1,Math.ceil(mp/rows.length*100))}%</b>Percentile</span>`}</div></div>
  <div class="lbp-tabs" role="tablist">${TABS.map(([k,ic,n])=>html`<button key=${k} role="tab" aria-selected=${tab===k} class=${tab===k?'on':''} onClick=${()=>{setTab(k);setSel(null);setLim(25)}}><span>${ic}</span>${n}</button>`)}</div>
  <div class="lbp-sw"><span aria-hidden="true">🔍</span><input class="lbp-search" value=${q} onChange=${e=>{setQ(e.target.value);setLim(25)}} placeholder="Search by name or Player ID"/></div>
  <div class="lbp-note">${tab==='total'?'Total points (sum of all games)':tab==='coins'?'Total coins collected':'Best single-run score in this game'} · tap a player to compare</div>
  <div key=${tab+'|'+qq}>
  ${top.length>0&&html`<${LbPodium} top=${top} val=${val} uid=${uid} unit=${unit} onPick=${tg}/>`}
  ${selR&&top.some(t=>t.id===sel)&&html`<div class="lbp-podet"><${LbDetail} u=${selR} me=${meR} self=${sel===uid} onBeat=${onBeat}/></div>`}
  <div class="lbp-list">${shown.length?shown.map((r,i)=>{const L=lvlOf(r.xp??r.total??0),isMe=r.id===uid,open=sel===r.id;return html`<div key=${r.id}>
   <div class=${'lbp-row'+(isMe?' me':'')+(open?' open':'')} style=${{'--i':Math.min(i,12)}} role="button" tabIndex="0" onClick=${()=>tg(r.id)} onKeyDown=${e=>{if(e.key==='Enter')tg(r.id)}}>
    <span class="lbp-rk">${pos.get(r.id)}</span><${LbAv} u=${r} size=${46}/>
    <div class="lbp-mid"><div class="lbp-nm"><b>${r.dn||r.name}</b>${online?.has(r.id)&&html`<i class="lbp-on" title="Online"></i>`}${isMe&&html`<em class="lbp-yt">YOU</em>`}<small>Lv ${L} · ${rank(L)}</small></div><div class="lbp-pb"><i style=${{width:Math.max(2,val(r)/mx*100)+'%'}}></i></div></div>
    <div class="lbp-val">${val(r).toLocaleString()}<small>${unit}</small></div></div>
   ${open&&html`<${LbDetail} u=${r} me=${meR} self=${isMe} onBeat=${onBeat}/>`}</div>`})
   :html`<div class="lbp-empty">${qq?'No player found with that name.':ranked.length?'':'No scores yet. Be the first player!'}</div>`}</div>
  ${rest.length>lim&&html`<button class="lbp-more" onClick=${()=>setLim(lim+25)}>Show more (${rest.length-lim})</button>`}</div>
  ${meR&&mv>0&&html`<button class="lbp-you" onClick=${find}><span class="rk">#${mp}</span><${LbAv} u=${meR} size=${38}/><span class="mid"><b>${meR.dn||meR.name}</b><small>${gap}</small></span><span class="v">${mv.toLocaleString()}<small>${unit}</small></span></button>`}
 </div>`}
function LbPodium({top,val,uid,unit,onPick}){
 return html`<div class="lbp-pod">${[1,0,2].filter(i=>top[i]).map(i=>{const r=top[i],p=i+1;return html`<div key=${r.id} class=${'lbp-pc p'+p+(r.id===uid?' me':'')} onClick=${()=>onPick(r.id)} role="button" tabIndex="0" onKeyDown=${e=>{if(e.key==='Enter')onPick(r.id)}}>
  ${p===1&&html`<div class="lbp-crown">👑</div>`}
  <div class="lbp-ava"><${LbAv} u=${r} size=${p===1?98:76}/><span class="lbp-medal">${['🥇','🥈','🥉'][i]}</span></div>
  <div class="lbp-pn">${r.dn||r.name}</div><div class="lbp-pv"><${LbNum} v=${val(r)}/><small>${unit}</small></div>
  <div class="lbp-ped"><b>${p}</b></div></div>`})}</div>`}
