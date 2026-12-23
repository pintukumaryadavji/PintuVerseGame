/* PintuVerse - App: root component */
/* Home banner: corner button cycles the artwork; 0 = original image */
const BANNERS=9;
function HomeBanner({onPlay}){
 const[n,setN]=React.useState(()=>{try{return (Number(localStorage.getItem('pv_banner'))|0)%BANNERS||0}catch(e){return 0}});
 const[open,setOpen]=React.useState(false);
 const choose=v=>{setOpen(false);setN(v);try{localStorage.setItem('pv_banner',v)}catch(e){}};
 return html`<section class=${'hero2 xban'+(n?' xb'+n:'')} aria-label="PintuVerse - Game Hub by Pintu Kumar"><button type="button" class="xswap" onClick=${()=>setOpen(!open)} title="Theme badlo" aria-label="Theme badlo" aria-expanded=${open}>🎨</button>${open&&html`<div class="xpick">${['🎄','🐉','🍭','👑','⚓','🌌','✨','🔔','🎮'].map((e,i)=>html`<button type="button" key=${i} class=${i===n?'on':''} aria-label=${'Theme '+(i+1)} onClick=${()=>choose(i)}>${e}</button>`)}</div>`}<button class="pri glow xplay" onClick=${onPlay}>▶ Play Now</button></section>`;
}

function App(){
 const[boot,setBoot]=useState(false),[shared,setShared]=useState(false),[uid,setUid]=useState('local'),[me,setMe]=useState(null),
  [authed,setAuthed]=useState(false),[view,setView]=useState('home'),[game,setGame]=useState(null),[lv,setLv]=useState(null),
  [res,setRes]=useState(null),[run,setRun]=useState(0),[rows,setRows]=useState([]),[onl,setOnl]=useState(null),[nm,setNm]=useState(''),[err,setErr]=useState(''),[mode,setMode]=useState('login'),[owner,setOwner]=useState(false),[toast,setToast]=useState(''),
  [chm,setChm]=useState(false),[duel,setDuel]=useState(null),[sure,setSure]=useState(false),[dnIn,setDnIn]=useState(''),[base,setBase]=useState('home'),[delAsk,setDelAsk]=useState(false),[howOn,setHowOn]=useState(true),[hm,setHm]=useState(null),[dd,setDd]=useState(false),[mn,setMn]=useState(false),[ddPos,setDdPos]=useState({top:70,left:12,width:300}),[lgChk,setLgChk]=useState(false),[lgDone,setLgDone]=useState(false),[edName,setEdName]=useState(''),[edAv,setEdAv]=useState(0);
 const dbR=useRef(null),G=useRef({});G.current={me,game,lv,uid,chm,duel};
 const isM=view==='pick'||view==='play'||view==='result',pv=isM?base:view;
 useEffect(()=>{window.scrollTo({top:0,behavior:'smooth'})},[pv]);
 useEffect(()=>{const o=isM||hm;document.body.style.overflow=o?'hidden':'';if(!o)return;const k=e=>{if(e.key==='Escape'){hm?setHm(null):closeGame()}};window.addEventListener('keydown',k);return()=>window.removeEventListener('keydown',k)},[isM,base,hm]);
 useEffect(()=>{const f=()=>{if(!document.fullscreenElement&&FS.on){FS.on=false;setView(v=>v==='pick'||v==='play'||v==='result'?base:v)}};document.addEventListener('fullscreenchange',f);return()=>document.removeEventListener('fullscreenchange',f)},[base]);
 useEffect(()=>{if(!dd)return;const c=()=>setDd(false);document.addEventListener('click',c);return()=>document.removeEventListener('click',c)},[dd]);

 useEffect(()=>{const localBoot=()=>{let n=null;try{n=localStorage.getItem('pintuverse_user')}catch(e){}
  if(n){LSK='pv_u_'+n.toLowerCase();let m=lsGet();if(!m){try{const l=JSON.parse(localStorage.getItem('pv_me')||'null');if(l&&(l.name||'').toLowerCase()===n.toLowerCase())m=l}catch(e){}}
   setMe({...(m||{total:0,best:{},plays:0,coins:0,xp:0,dn:'',av:0,bn:0}),name:n,id:'local'});setNm(n);setAuthed(true)}
  setBoot(true)};
  pvInit().then(ok=>{if(!ok)return localBoot();PVDB.auth.onAuthStateChanged(async u=>{if(!u){setAuthed(false);setBoot(true);return}
   const name=(u.displayName||PVDB.pending||'Player').slice(0,24);
   try{LSK='pv_u_'+name.toLowerCase();let m=null;const ref=PVDB.db.collection('scores').doc(u.uid),d=await ref.get();m=d.exists?d.data():null;
    if(!m){m=lsGet()||{total:0,best:{},plays:0,coins:0,xp:0,dn:'',av:0,bn:0};await ref.set({...m,name})}
    dbR.current=PVDB.db;setShared(true);setUid(u.uid);setMe({...m,name,id:u.uid});setNm(name);setOwner(name.toLowerCase()===PV_CONFIG.ownerName.toLowerCase());setErr('');setBase('home');setView('home');setAuthed(true)}
   catch(e){setErr('Could not load your data: '+e.message)}
   setBoot(true)})}).catch(localBoot)},[]);
 useEffect(()=>{if(!shared||!authed||uid==='local')return;const db=dbR.current,u1=db.collection('scores').orderBy('total','desc').limit(200).onSnapshot(q=>setRows(q.docs.map(d=>({...d.data(),id:d.id}))),()=>{}),
  beat=()=>db.collection('presence').doc(uid).set({name:G.current.me?.name||'',t:Date.now()}).catch(()=>{}),hb=setInterval(beat,30000);beat();
  let pr=[];const calc=()=>setOnl(new Set(pr.filter(x=>Date.now()-x.t<75000).map(x=>x.id))),u2=db.collection('presence').limit(300).onSnapshot(q=>{pr=q.docs.map(d=>({id:d.id,t:d.data().t}));calc()},()=>{}),tk=setInterval(calc,15000);
  return()=>{u1();u2();clearInterval(hb);clearInterval(tk)}},[shared,authed,uid]);
 useEffect(()=>{if(!shared)setRows(me?[{...me,id:'local'}]:[])},[me,shared]);
 useEffect(()=>{if(toast){const t=setTimeout(()=>setToast(''),3500);return()=>clearTimeout(t)}},[toast]);
 useEffect(()=>{const f=()=>{try{window.__fs().catch(()=>{})}catch(e){}},ev=['click','pointerup','touchend'];ev.forEach(n=>window.addEventListener(n,f,true));return()=>{ev.forEach(n=>window.removeEventListener(n,f,true))}},[]);
 const pick=React.useCallback(id=>{enterFs();setGame(id);if(id==='ludo'){setDuel(null);setChm(false);start('medium',true)}else setView('pick')},[]);

 const persist=async o=>{setMe(o);const {id,...data}=o;lsSet(data);try{dbR.current?await dbR.current.collection('scores').doc(uid).set(data):lsSet(data)}catch(e){setErr('Could not save score, please try again')}};
 const meR=React.useRef();meR.current=me;window.__pvCoins=me?.coins||0;React.useEffect(()=>{const h=e=>{const m=meR.current;if(m)persist({...m,coins:(m.coins||0)+e.detail})};window.addEventListener('pv-coins',h);return()=>window.removeEventListener('pv-coins',h)},[]);
 const doLogin=(raw,kind)=>{console.log('Login clicked',raw,kind);
  try{let n=(raw==null?'':String(raw)).trim().slice(0,24);if(kind==='guest')n='Guest_'+(1000+Math.random()*9000|0);if(!n)n='Guest';console.log('Login clicked',n);
   LSK='pv_u_'+n.toLowerCase();try{localStorage.setItem('pintuverse_user',n)}catch(e){}
   let m=lsGet();if(!m){try{const l=JSON.parse(localStorage.getItem('pv_me')||'null');if(l&&(l.name||'').toLowerCase()===n.toLowerCase())m=l}catch(e){}}
   const o={...(m||{total:0,best:{},plays:0,coins:0,xp:0,dn:'',av:0,bn:0}),name:n};lsSet(o);
   dbR.current=null;setShared(false);setOwner(false);setUid('local');setMe({...o,id:'local'});setErr('');setBase('home');setView('home');setAuthed(true);
   setToast(kind==='create'?'Account created! Welcome '+n+'!':'Welcome, '+n+'!')}
  catch(e){console.error(e);setMe({total:0,best:{},plays:0,coins:0,xp:0,dn:'',av:0,bn:0,name:'Guest',id:'local'});setAuthed(true);setView('home')}};

 const finish=async raw=>{const{me,game,lv,chm,duel}=G.current,pts=raw*LV[lv].m,td=today(),
  earn=Math.ceil(pts/10),xp0=me.xp??me.total??0,xp=xp0+pts,l0=lvlOf(xp0),l1=lvlOf(xp),bonus=l1>l0?25*l1:0,
  chWin=chm&&me.ch?.d!==td&&raw>=CH_T[game],duelWin=!!duel&&duel.g===game&&pts>duel.t,extra=(chWin?100:0)+(duelWin?50:0),
  o={...me,total:(me.total||0)+pts,xp,coins:(me.coins||0)+earn+bonus+extra+XM_BONUS.take(),plays:(me.plays||0)+1,best:{...(me.best||{}),[game]:Math.max(me.best?.[game]||0,pts)},ch:chWin?{d:td,done:1}:me.ch,chWins:(me.chWins||0)+(chWin?1:0),q:qUp(me.q,pts,game)};
  setRes({raw,pts,game,lv,earn,bonus,chWin,duelWin,duel,lvUp:l1>l0?l1:0,newBest:pts>(me.best?.[game]||0)});setDuel(null);setView('result');await persist(o);
  try{const hd=dbR.current?.collection('history').doc(G.current.uid);if(hd){const p=(await hd.get()).data()?.p||[];await hd.set({name:me.name,p:[{game,lv,pts,ts:Date.now()},...p].slice(0,200)})}}catch(e){}};
 const claim=async()=>{const d=new Date(),k=dayKey(d),y=dayKey(d-864e5);if(me.lastClaim===k)return;const st=me.lastClaim===y?(me.streak||0)+1:1,amt=50+Math.min(st,7)*10;setToast('+'+amt+' coins daily bonus! Streak: '+st+' days');await persist({...me,coins:(me.coins||0)+amt,streak:st,lastClaim:k})};
 const start=(l,keep)=>{enterFs();setHowOn(!keep);setRun(x=>x+1);setLv(l);setRes(null);setView('play')};
 const go=v=>{setView(v);if(v!=='pick'&&v!=='play'&&v!=='result'){setBase(v);setDuel(null);setChm(false)}};
 const beat=(u,gid)=>{enterFs();setDuel({n:u.name,g:gid,t:u.best[gid]});setChm(false);setGame(gid);setView('pick')};
 const closeGame=()=>{exitFs();setView(base)};
 const guest=()=>{try{const o={total:0,best:{},plays:0,coins:0,xp:0,dn:'',av:0,bn:0,id:uid,name:'Guest'+(100+Math.random()*900|0)};setMe(o);try{lsSet({...o})}catch(e){}setErr('');setAuthed(true);setView('home')}catch(e){setErr('Guest login failed: '+e.message)}};
 const logout=()=>{try{localStorage.removeItem('pintuverse_user')}catch(e){}if(shared&&PVDB.auth){try{PVDB.db.collection('presence').doc(uid).delete()}catch(e){}PVDB.auth.signOut()}setAuthed(false);go('home');setNm(me?.name||'')};
 const delAcct=async()=>{try{const d=dbR.current;if(d){await d.collection('scores').doc(uid).delete();try{await d.collection('history').doc(uid).delete()}catch(e){}try{await d.collection('presence').doc(uid).delete()}catch(e){}if(PVDB.auth?.currentUser){try{await PVDB.auth.currentUser.delete()}catch(e){}}}}catch(e){setErr('Could not delete the account, please try again');return}
  try{localStorage.removeItem(LSK);localStorage.removeItem('pv_pin_'+LSK.slice(5));localStorage.removeItem('pintuverse_user');localStorage.removeItem('pv_me')}catch(e){}
  setMe(null);setAuthed(false);setDelAsk(false);setView('home');setBase('home');setMode('new');setNm('');setErr('')};

 if(!boot)return html`<div class="center card">Loading PintuVerse…</div>`;

 if(!authed)return html`<${LoginScreen} nm=${nm} setNm=${setNm} doLogin=${doLogin} rows=${rows} remote=${PVDB.ready}/>`;

 const g=GAMES.find(x=>x.id===game),Play=game&&COMP[game],dg=dayGame(),done=me.ch?.d===today();
 const ChCard=()=>html`<div class="card"><div class="art" style=${{marginBottom:12,maxWidth:420}} dangerouslySetInnerHTML=${{__html:ART[dg.id]}}></div><h2>Today's Challenge</h2>
  <p>${dg.name} · Medium level · Target: in-game score of <b>${CH_T[dg.id]}</b></p><p class="mute">Reach it to earn 100 bonus coins. A new game every day!</p>
  ${done?html`<p><b>Today's challenge is complete ✔</b></p>`:html`<button class="pri" onClick=${()=>{setGame(dg.id);setDuel(null);setChm(true);start('medium')}}>Start challenge</button>`}
  <p class="mute">Challenges won: ${me.chWins||0}</p></div>`;
 const ranked=[...rows].sort((a,b)=>(b.total||0)-(a.total||0)).slice(0,3);
 const dn=me.dn||(owner?'PINTU KUMAR':(me.name||'').toUpperCase());
 const pc={};GAMES.forEach(g=>{pc[g.id]=rows.filter(r=>(r.best?.[g.id]||0)>0).length});const VIRAL=['ludo','flappy','g2048','fruit','ttt'].map(id=>GAMES.find(g=>g.id===id));const TOP5=['rival','snake','moto','ludo','memory'].map(id=>GAMES.find(g=>g.id===id));
 const xpv=me.xp??me.total??0,Lv=lvlOf(xpv),nx=60*Lv*Lv,closeHm=()=>setHm(null);
 const askLogout=()=>{setDd(false);setLgChk(false);setLgDone(false);setHm('logout')};
 const openDd=e=>{e.stopPropagation();if(dd){setDd(false);return}const r=e.currentTarget.getBoundingClientRect(),w=Math.min(320,window.innerWidth-24);setDdPos({top:r.bottom+8,left:Math.min(Math.max(12,r.right-w),window.innerWidth-w-12),width:w});setDd(true)};
 const viewProfile=()=>{setDd(false);go('profile');window.scrollTo({top:0,behavior:'smooth'})};
 const openEdit=()=>{setDd(false);setEdName(dn);setEdAv(me.av||0);setHm('edit')};
 const saveEdit=()=>{persist({...me,dn:edName.trim(),av:edAv});setHm(null);setToast('Profile updated')};
 const earnNow=()=>{setHm(null);pick(GAMES[0].id)};
 const doLogout=()=>{setLgDone(true);setTimeout(()=>{setHm(null);setLgDone(false);setLgChk(false);logout()},1300)};
 const best=Object.values(me.best||{});
 const ACH=[['First Game','Play your first game',(me.plays||0)>=1],['Getting Hooked','Play 10 games',(me.plays||0)>=10],['Explorer','Set a best score in 5 different games',Object.keys(me.best||{}).length>=5],['Century','Score 100+ points in one game',Math.max(0,...best)>=100],['Rich','Collect 500 coins',(me.coins||0)>=500],['Challenger','Win a Daily Challenge',(me.chWins||0)>=1],['On Fire','Reach a 3-day streak',(me.streak||0)>=3],['Pro Player','Reach Level 5',Lv>=5]];
 const _dk=qDay(),rdot=!!me&&(me.lastClaim!==_dk||me.lastSpin!==_dk||questsFor(me).some(x=>x.done&&!x.claimed));
 const nav=[['home','Home'],['games','Games'],['board','Leaderboard'],...(shared?[['online','Play Online']]:[]),['history','Play History'],['rewards','Rewards'],['profile','Profile']];
 return html`<div>
 <header><div style=${{display:'flex',alignItems:'center',gap:10,cursor:'pointer'}} onClick=${()=>go('home')}><img src=${IMG_LOGO} alt="" style=${{width:42,height:42,borderRadius:12}}/><div class="logo">PintuVerse<small>BY PINTU KUMAR</small></div></div>
  <nav id="mainnav" class=${mn?'open':''}>${nav.map(([k,l])=>html`<button key=${k} class=${pv===k?'on':''} onClick=${()=>{setMn(false);go(k)}}>${l}${k==='rewards'&&rdot&&html`<i class="nvdot"></i>`}</button>`)}${owner&&html`<button class=${pv==='admin'?'on':''} onClick=${()=>{setMn(false);go('admin')}}>Admin</button>`}
  <button class="mlogout" onClick=${()=>{setMn(false);askLogout()}}>Logout</button></nav>
  <div class="hright"><button class="chip cbtn" aria-label="My coins" onClick=${()=>{setDd(false);setMn(false);setHm('coins')}}><i class="coin"></i> <${Count} v=${me.coins||0}/></button><button class="cbtn avbtn" aria-label="Account menu" title=${dn} onClick=${e=>{setMn(false);openDd(e)}}><${Av} u=${me} size=${30} cls="mini"/></button><button class="hlogout" onClick=${askLogout}>Logout</button><button class="burger" aria-label="Menu" aria-expanded=${mn} aria-controls="mainnav" onClick=${()=>{setDd(false);setMn(!mn)}}>${mn?'✕':'☰'}${rdot&&!mn&&html`<i class="nvdot"></i>`}</button></div></header>
 ${err&&html`<p style=${{color:'var(--b)'}}>${err}</p>`}
 ${pv==='home'&&html`<${HomeBanner} onPlay=${()=>pick('rival')}/>
  <${XmasFest} me=${me} persist=${persist} setToast=${setToast}/>
  <${TodayStrip} me=${me} go=${go}/>
  <${Wallet} me=${me} onClaim=${claim}/>
  <div class="card chal"><div><b>Today's Challenge: ${dg.name}</b><div class="mute">${done?'Completed ✔':'Target '+CH_T[dg.id]+' · 100 bonus coins'}</div></div><button class="pri" onClick=${()=>go('challenge')}>${done?'View':'Play'}</button></div>
  <h2 class="sec">🔥 Top 5 Games</h2><div class="ggrid">${TOP5.map(x=>html`<${GameCard} key=${x.id} x=${x} best=${me.best?.[x.id]} pl=${pc[x.id]} onPick=${pick}/>`)}</div><p class="center"><button onClick=${()=>go('games')}>View all ${GAMES.length} games</button></p>
  <h2 class="sec">Viral Games</h2><div class="ggrid">${VIRAL.map(x=>html`<${GameCard} key=${x.id} x=${x} best=${me.best?.[x.id]} pl=${pc[x.id]} onPick=${pick}/>`)}</div>
  <h2 class="sec">Top Players</h2><${Podium} rows=${rows} uid=${uid}/><p class="center"><button onClick=${()=>go('board')}>Full leaderboard</button></p>
  <h2 class="sec" id="profile-sec">Your Profile</h2><${ProfileMini} me=${me} dn=${dn} owner=${owner} onOpen=${()=>go('profile')}/>`}
 ${pv==='games'&&html`<${AllGames} best=${me.best} onPick=${pick}/>`}
 ${pv==='challenge'&&html`<${ChCard}/>`}
 ${pv==='history'&&html`<${PlayHistory} name=${me.name}/>`}
 ${view==='pick'&&g&&html`<${Pick} g=${g} duel=${duel} onStart=${k=>start(k)} onClose=${closeGame}/>`}
 ${view==='play'&&g&&html`<${GameShell} key=${run} g=${g} lv=${lv} chm=${chm} me=${me} howOn=${howOn} Play=${Play} onEnd=${finish} onExit=${closeGame} onRestart=${()=>start(lv,true)}/>`}
 ${view==='result'&&res&&html`<${Over} res=${res} me=${me} onAgain=${()=>start(res.lv,true)} onLevel=${()=>setView('pick')} onHome=${closeGame}/>`}
 ${pv==='board'&&html`<${Board} rows=${rows} uid=${uid} onBeat=${beat} online=${onl}/>`}
 ${pv==='online'&&shared&&html`<${OnlineTTT} me=${me} uid=${uid} db=${dbR.current} onWin=${()=>{persist({...G.current.me,coins:(G.current.me.coins||0)+50});setToast('🏆 You won! +50 coins')}}/>`}
 ${pv==='rewards'&&html`<${Rewards} me=${me} claim=${claim} persist=${persist} setToast=${setToast}/>`}
 ${pv==='profile'&&html`<div class="pfx-page"><${ProfileHero} me=${me} dn=${dn} owner=${owner} full=${true} pos=${[...rows].sort((a,b)=>(b.total||0)-(a.total||0)).findIndex(r=>r.name===me.name)} tot=${rows.length} onEdit=${openEdit}/>
  <div class="card" style=${{marginTop:12}}><div style=${{display:'flex',justifyContent:'space-between',alignItems:'baseline',gap:8,flexWrap:'wrap'}}><h3 style=${{margin:0}}>Achievements</h3><span class="mute">${ACH.filter(a=>a[2]).length} of ${ACH.length} unlocked</span></div><div class="pfx-badges">${ACH.map((a,i)=>html`<div key=${a[0]} class=${'pfx-b'+(a[2]?' on':'')} title=${a[1]}><span>${['🎮','🎣','🧭','💯','💰','⚔️','🔥','👑'][i]}</span><b>${a[0]}</b><small>${a[1]}</small></div>`)}</div></div>
  <div class="card" style=${{marginTop:12}}><div style=${{display:'flex',justifyContent:'space-between',alignItems:'baseline',gap:8,flexWrap:'wrap'}}><h3 style=${{margin:0}}>Skill radar</h3><span class="mute">Your best vs top player in each game</span></div><${Radar} me=${me} rows=${rows}/></div>
  <div class="card" style=${{marginTop:12}}><h3>Display name</h3><div style=${{display:'flex',gap:8,flexWrap:'wrap'}}><input value=${dnIn} onChange=${e=>setDnIn(e.target.value)} placeholder=${dn} maxLength="24" style=${{flex:1,minWidth:160}}/><button class="pri" onClick=${()=>{persist({...me,dn:dnIn.trim()});setDnIn('');setToast('Display name saved')}}>Save</button></div><p class="mute" style=${{marginBottom:0}}>Your username stays <b>@${me.name}</b>. Display name is shown on your profile.</p></div>
  <div class="card" style=${{marginTop:12}}><h3>Choose avatar</h3><div class="tabs">${AV.map((a,i)=>html`<button key=${i} class=${'pk'+((me.av||0)===i?' on':'')} onClick=${()=>persist({...me,av:i})}>${i===0?html`<img src=${IMG_BOY} alt="" style=${{width:30,height:30,borderRadius:'50%',objectFit:'cover',verticalAlign:'middle'}}/>`:a}</button>`)}</div>
  <h3>Choose banner</h3><div class="tabs">${BN.map((b,i)=>html`<button key=${i} class="sw" style=${{background:b,borderColor:(me.bn||0)===i?'#fff':'transparent'}} onClick=${()=>persist({...me,bn:i})}></button>`)}</div></div>
  <div class="card" style=${{marginTop:12}}><h3>Your best scores</h3>${GAMES.filter(x=>me.best?.[x.id]).length?html`<div class="pfx-bs">${GAMES.filter(x=>me.best?.[x.id]).sort((p,q)=>me.best[q.id]-me.best[p.id]).map(x=>html`<div key=${x.id}><span>${x.name}</span><b>${me.best[x.id]}</b></div>`)}</div>`:html`<p class="mute">No scores yet. Play a game to set your first best.</p>`}
  <p class="mute">Clearing game history resets your best scores, plays, level progress and today's challenge. Your points, coins, avatar and banner are kept.</p>
  <button onClick=${()=>{if(sure){persist({...me,best:{},plays:0,xp:0,ch:null,chWins:0});setSure(false);setToast('Game history cleared')}else setSure(true)}}>${sure?'Sure? Tap again':'Clear game history'}</button></div>
  <div class="card" style=${{marginTop:12,borderColor:'#ef4444'}}><h3>Delete account</h3><p class="mute">Permanently deletes your account, scores, coins and game history. This cannot be undone.</p>${delAsk?html`<button style=${{background:'#ef4444',color:'#fff',border:0}} onClick=${delAcct}>Yes, delete my account</button> <button onClick=${()=>setDelAsk(false)}>Cancel</button>`:html`<button onClick=${()=>setDelAsk(true)}>Delete account</button>`}</div></div>`}
 ${pv==='admin'&&owner&&html`<${Admin} rows=${rows} db=${dbR.current} onDel=${id=>dbR.current.collection('scores').doc(id).delete().catch(()=>setErr('Delete failed'))}/>`}
 ${dd&&html`<div class="dd" style=${{top:ddPos.top,left:ddPos.left,width:ddPos.width}} onClick=${e=>e.stopPropagation()}>
  <div class="ddh"><${Av} u=${me} size=${48}/><div style=${{minWidth:0}}><div class="pn">${dn}</div><div class="mute" style=${{fontSize:12}}>@${me.name}</div></div></div>
  <div class="ddl"><span>Name</span><b>${dn}</b><span>Level</span><b>${Lv}</b><span>Coins</span><b>${me.coins||0}</b><span>XP</span><b>${xpv} / ${nx}</b></div>
  <button class="ddb" onClick=${viewProfile}>View Profile</button><button class="ddb" onClick=${openEdit}>Edit Profile</button><button class="ddb" onClick=${()=>{setDd(false);setHm('ach')}}>My Achievements</button></div>`}
 ${hm&&html`<div class="modal" onClick=${e=>{if(e.target===e.currentTarget)closeHm()}}><div class="mbox sm"><button class="mx" aria-label="Close" onClick=${closeHm}>✕</button>
  ${hm==='coins'&&html`<div class="card center"><h2>My Coins</h2><div class="big" style=${{color:'#facc15'}}><i class="coin" style=${{width:30,height:30,verticalAlign:'middle'}}></i> <${Count} v=${me.coins||0}/></div><p>Total Coins: <b>${me.coins||0}</b></p>
   <h3 style=${{textAlign:'left'}}>How to earn</h3><ul class="earn"><li>Play games: +1 coin for every 10 points</li><li>Win Daily Challenge: +100 coins</li><li>Daily bonus: +60 coins and up (grows with your streak)</li></ul>
   <div class="row"><button class="pri" onClick=${earnNow}>Earn Coins - Play Now</button><button onClick=${closeHm}>Close</button></div></div>`}
  ${hm==='edit'&&html`<div class="card"><h2>Edit Profile</h2><div class="mute">Display name</div><input value=${edName} onChange=${e=>setEdName(e.target.value)} maxLength="24" style=${{marginTop:6}}/>
   <h3>Avatar</h3><div class="tabs">${AV.map((a,i)=>html`<button key=${i} class=${'pk'+(edAv===i?' on':'')} onClick=${()=>setEdAv(i)}>${i===0?html`<img src=${IMG_BOY} alt="" style=${{width:30,height:30,borderRadius:'50%',objectFit:'cover',verticalAlign:'middle'}}/>`:a}</button>`)}</div>
   <div class="row"><button class="pri" onClick=${saveEdit}>Save</button><button onClick=${closeHm}>Cancel</button></div></div>`}
  ${hm==='ach'&&html`<div class="card"><h2>My Achievements</h2><p class="mute">${ACH.filter(a=>a[2]).length} of ${ACH.length} unlocked</p>${ACH.map(a=>html`<div key=${a[0]} class=${'ach'+(a[2]?' on':'')}><span class="aic">${a[2]?'✔':'🔒'}</span><div><b>${a[0]}</b><div class="mute" style=${{fontSize:13}}>${a[1]}</div></div></div>`)}<div class="row"><button onClick=${closeHm}>Close</button></div></div>`}
  ${hm==='logout'&&html`<div class="card"><h2>Logout</h2><p><b>Do you want to log out?</b></p><label class="chk"><input type="checkbox" checked=${lgChk} disabled=${lgDone} onChange=${e=>setLgChk(e.target.checked)}/> Yes, I want to logout</label>
   <div class="row"><button class=${'lg'+(lgChk?' on':'')} disabled=${!lgChk||lgDone} onClick=${doLogout}>Logout</button><button disabled=${lgDone} onClick=${closeHm}>Cancel</button></div>
   ${lgDone&&html`<p class="okmsg">✔ Logged out successfully</p>`}</div>`}
 </div></div>`}
 ${toast&&html`<div class="toast">${toast}</div>`}
 <footer class="foot">PintuVerse - Made with Love</footer></div>`;
}
