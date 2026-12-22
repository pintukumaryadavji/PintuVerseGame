/* PintuVerse - Game: Ludo Star */
const LP=[[1,6],[2,6],[3,6],[4,6],[5,6],[6,5],[6,4],[6,3],[6,2],[6,1],[6,0],[7,0],[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[9,6],[10,6],[11,6],[12,6],[13,6],[14,6],[14,7],[14,8],[13,8],[12,8],[11,8],[10,8],[9,8],[8,9],[8,10],[8,11],[8,12],[8,13],[8,14],[7,14],[6,14],[6,13],[6,12],[6,11],[6,10],[6,9],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8],[0,7],[0,6]];
const LCOLS=['#e53935','#43a047','#1e88e5','#fbc02d'],LNAMES=['Red','Green','Blue','Yellow'],LSTART=[0,13,26,39],LSAFE=new Set([0,8,13,21,26,34,39,47]);
const LHOME=[[[1,7],[2,7],[3,7],[4,7],[5,7]],[[7,1],[7,2],[7,3],[7,4],[7,5]],[[13,7],[12,7],[11,7],[10,7],[9,7]],[[7,13],[7,12],[7,11],[7,10],[7,9]]];
const LCEN=[[6.85,7.5],[7.5,6.85],[8.15,7.5],[7.5,8.15]],LBASEC=[[3,3],[12,3],[12,12],[3,12]],LOFF=[[-1.15,-1.15],[1.15,-1.15],[-1.15,1.15],[1.15,1.15]];
const labs=(c,p)=>(LSTART[c]+p)%52;
const lpos=(c,p,i)=>{if(p<0)return[LBASEC[c][0]+LOFF[i][0],LBASEC[c][1]+LOFF[i][1]];if(p<=50){const k=LP[labs(c,p)];return[k[0]+.5,k[1]+.5]}if(p<56){const k=LHOME[c][p-51];return[k[0]+.5,k[1]+.5]}const o=(i-1.5)*.18;return c%2===0?[LCEN[c][0],LCEN[c][1]+o]:[LCEN[c][0]+o,LCEN[c][1]]};
function Dice3D({v,rolling}){
 const R={1:'rotateX(0deg) rotateY(0deg)',2:'rotateY(-90deg)',3:'rotateX(-90deg)',4:'rotateX(90deg)',5:'rotateY(90deg)',6:'rotateY(180deg)'},PP={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
 const f=(n,t)=>html`<div class="df" style=${{transform:t}}>${[...Array(9)].map((_,i)=>html`<i key=${i} class=${PP[n].includes(i)?'pip':''}></i>`)}</div>`;
 return html`<div class="dscene"><div class=${'dcube'+(rolling?' rolling':'')} style=${{transform:rolling?undefined:R[v||1]}}>${f(1,'translateZ(32px)')}${f(6,'rotateY(180deg) translateZ(32px)')}${f(2,'rotateY(90deg) translateZ(32px)')}${f(5,'rotateY(-90deg) translateZ(32px)')}${f(3,'rotateX(90deg) translateZ(32px)')}${f(4,'rotateX(-90deg) translateZ(32px)')}</div></div>`}
function LBoard({st,P,cur,mvIdx,onTok}){
 const toks=[];for(let c=0;c<4;c++)for(let i=0;i<4;i++){const p=st.t[c][i],[x,y]=lpos(c,p,i);toks.push({c,i,p,x,y,act:P.some(q=>q.c===c),can:c===cur&&mvIdx.includes(i)})}
 const grp={};toks.forEach(t=>{if(t.p>=0&&t.p<56){const k=t.x.toFixed(2)+','+t.y.toFixed(2);(grp[k]=grp[k]||[]).push(t)}});
 Object.values(grp).forEach(g=>{if(g.length>1)g.forEach((t,k)=>{const o=[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]][k%4];t.x+=o[0];t.y+=o[1];t.sm=true})});
 toks.sort((a,b)=>(a.can-b.can)||(a.y-b.y));
 return html`<svg viewBox="-.35 -.35 15.7 15.7" class="lboard"><defs><filter id="lsh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy=".2" stdDeviation=".2" floodColor="#000" floodOpacity=".5"/></filter></defs>
  <rect x="-.3" y="-.3" width="15.6" height="15.6" rx=".6" fill="#fff8e6" stroke="#5b3a1e" strokeWidth=".14" filter="url(#lsh)"/>
  ${[[0,0,0],[9,0,1],[9,9,2],[0,9,3]].map(([x,y,c])=>html`<g key=${c}><rect x=${x} y=${y} width="6" height="6" fill=${LCOLS[c]} stroke="rgba(0,0,0,.2)" strokeWidth=".05"/><circle cx=${x+3} cy=${y+3} r="2.4" fill="#fff" stroke="rgba(0,0,0,.25)" strokeWidth=".06"/>${LOFF.map((o,k)=>html`<circle key=${k} cx=${x+3+o[0]} cy=${y+3+o[1]} r=".62" fill=${LCOLS[c]} opacity=".85" stroke="rgba(0,0,0,.3)" strokeWidth=".05"/>`)}</g>`)}
  ${LP.map((k,i)=>{const sc=LSTART.indexOf(i);return html`<rect key=${i} x=${k[0]+.03} y=${k[1]+.03} width=".94" height=".94" rx=".06" fill=${sc>=0?LCOLS[sc]:'#fff'} stroke="#b9a37a" strokeWidth=".05"/>`})}
  ${LHOME.map((h,c)=>h.map((k,j)=>html`<rect key=${c+'-'+j} x=${k[0]+.03} y=${k[1]+.03} width=".94" height=".94" rx=".06" fill=${LCOLS[c]} stroke="rgba(0,0,0,.2)" strokeWidth=".05"/>`))}
  ${[0,8,13,21,26,34,39,47].map(i=>html`<text key=${'s'+i} x=${LP[i][0]+.5} y=${LP[i][1]+.8} fontSize=".8" textAnchor="middle" fill=${LSTART.includes(i)?'#fff':'#8d7b57'}>★</text>`)}
  <polygon points="0.22,7.22 0.78,7.5 0.22,7.78" fill=${LCOLS[0]}/><polygon points="7.22,0.22 7.78,0.22 7.5,0.78" fill=${LCOLS[1]}/><polygon points="14.78,7.22 14.22,7.5 14.78,7.78" fill=${LCOLS[2]}/><polygon points="7.22,14.78 7.78,14.78 7.5,14.22" fill=${LCOLS[3]}/>
  <polygon points="6,6 6,9 7.5,7.5" fill=${LCOLS[0]} stroke="#fff" strokeWidth=".06"/><polygon points="6,6 9,6 7.5,7.5" fill=${LCOLS[1]} stroke="#fff" strokeWidth=".06"/><polygon points="9,6 9,9 7.5,7.5" fill=${LCOLS[2]} stroke="#fff" strokeWidth=".06"/><polygon points="6,9 9,9 7.5,7.5" fill=${LCOLS[3]} stroke="#fff" strokeWidth=".06"/>
  ${toks.map(t=>{const sc=t.sm?.78:t.p===56?.62:1,col=LCOLS[t.c];return html`<g key=${t.c+'-'+t.i} style=${{transform:`translate(${t.x}px,${t.y}px)`,transition:'transform .18s linear',cursor:t.can?'pointer':'default',opacity:t.act?1:.38}} onClick=${()=>t.can&&onTok(t.i)}>
   ${t.can&&html`<circle r=".75" fill="transparent"/>`}
   <g style=${{transform:`scale(${sc})`}}><ellipse cx="0" cy=".3" rx=".36" ry=".14" fill="rgba(0,0,0,.4)"/>${t.can&&html`<circle r=".6" fill="none" stroke=${col} strokeWidth=".1" class="ring"/>`}
   <g class=${t.can?'hop':''}><circle r=".42" fill="#fff" stroke="rgba(0,0,0,.35)" strokeWidth=".05"/><circle r=".31" fill=${col} stroke="rgba(0,0,0,.25)" strokeWidth=".04"/><circle cx="-.1" cy="-.11" r=".1" fill="rgba(255,255,255,.65)"/></g></g></g>`})}
  ${st.fx.map(f=>html`<g key=${f.id} style=${{transform:`translate(${f.x}px,${f.y}px)`}}><circle r=".5" fill="none" stroke="#fff" strokeWidth=".14" class="burst"/><circle r=".5" fill="none" stroke="#ff5252" strokeWidth=".08" class="burst b2"/><text y="-.5" fontSize=".7" fontWeight="900" textAnchor="middle" fill="#fff" stroke="#c62828" strokeWidth=".05" class="cutup">CUT!</text></g>`)}
 </svg>`}
function LudoPlay({cfg,lv,onEnd}){
 const P=cfg.P,C=React.useContext(GC);
 const mk=()=>({t:[0,1,2,3].map(()=>[-1,-1,-1,-1]),ti:0,dice:0,phase:'roll',rolling:false,sixes:0,caps:0,over:false,fx:[],msg:'Roll the dice to start'});
 const[st,setSt]=useState(mk),S=useRef(st),Q=useRef({clock:0,items:[]});S.current=st;
 const later=(f,ms)=>{Q.current.items.push({at:Q.current.clock+ms,f})};
 useEffect(()=>{const id=setInterval(()=>{const q=Q.current;q.clock+=50;const due=q.items.filter(x=>x.at<=q.clock);q.items=q.items.filter(x=>x.at>q.clock);due.forEach(x=>x.f())},50);return()=>clearInterval(id)},[]);
 const cur=P[st.ti],c=cur.c;
 const mov=(s,r)=>{const cc=P[s.ti].c;return s.t[cc].map((p,i)=>(p===-1?r===6:p+r<=56)?i:-1).filter(i=>i>=0)};
 const fin=cc=>st.t[cc].filter(p=>p===56).length;
 const score=n=>(n.t[P[0].c].every(p=>p===56)?100:0)+n.t[P[0].c].filter(p=>p===56).length*25+n.caps*10;
 useEffect(()=>{C.sc&&C.sc(score(st))},[st.t,st.caps]);
 const next=()=>setSt(x=>({...x,ti:(x.ti+1)%P.length,phase:'roll',sixes:0,dice:x.dice,msg:''}));
 const land=(cc,i,r)=>{const s=S.current,np=s.t[cc][i],t=s.t.map(a=>[...a]),fx=[];let cap=0;
  if(np>=0&&np<=50&&!LSAFE.has(labs(cc,np))){const a=labs(cc,np);P.forEach(q=>{if(q.c===cc)return;t[q.c]=t[q.c].map((p,j)=>{if(p>=0&&p<=50&&labs(q.c,p)===a){cap++;const xy=lpos(q.c,p,j);fx.push({id:Math.random(),x:xy[0],y:xy[1]});return -1}return p})})}
  const isP1=s.ti===0,n={...s,t,caps:s.caps+(isP1?cap:0),fx:[...s.fx,...fx],phase:'roll'};
  if(cap)SFX.kill();
  if(t[cc].every(p=>p===56)){n.over=true;n.msg=P[s.ti].name+' wins! 🎉';setSt(n);if(isP1)WON.v=true;SFX.win();later(()=>onEnd(score(n)),2000);return}
  const extra=r===6||cap>0||np===56;
  if(!extra){n.ti=(s.ti+1)%P.length;n.sixes=0}else if(r!==6)n.sixes=0;
  n.msg=cap?'Cut! Roll again':r===6?'Six! Roll again':np===56?'Reached home! Roll again':'';
  setSt(n);if(fx.length)later(()=>setSt(x=>({...x,fx:x.fx.filter(f=>!fx.includes(f))})),900)};
 const doMove=i=>{const s=S.current;if(s.phase!=='move'||s.over)return;const cc=P[s.ti].c,r=s.dice,p0=s.t[cc][i],steps=p0===-1?1:r;setSt({...s,phase:'moving'});let k=0;
  const stp=()=>{k++;SFX.move();setSt(x=>{const t=x.t.map(a=>[...a]);t[cc][i]=p0===-1?0:p0+k;return{...x,t}});if(k<steps)later(stp,180);else later(()=>land(cc,i,r),240)};stp()};
 const roll=()=>{const s=S.current;if(s.phase!=='roll'||s.over||s.rolling)return;const r=1+Math.random()*6|0;SFX.dice();setSt({...s,rolling:true,msg:''});
  later(()=>{const s2=S.current,sixes=r===6?s2.sixes+1:0;
   if(r===6&&sixes>=3){setSt({...s2,dice:r,rolling:false,phase:'none',msg:'Three sixes in a row! Turn lost'});later(next,1100);return}
   const m=mov({...s2,dice:r},r);
   if(!m.length){setSt({...s2,dice:r,rolling:false,phase:'none',msg:'No move possible'});later(next,1000);return}
   setSt({...s2,dice:r,rolling:false,phase:'move',sixes,msg:cur.cpu?'':'Tap a glowing token'});
   if(m.length===1)later(()=>doMove(m[0]),600)},780)};
 useEffect(()=>{if(st.over||!cur.cpu)return;
  if(st.phase==='roll'&&!st.rolling)later(roll,900);
  if(st.phase==='move'){const m=mov(S.current,S.current.dice);if(m.length>1)later(()=>{const s=S.current,ms=mov(s,s.dice),cc=P[s.ti].c;let b=ms[0],bs=-1e9;
   ms.forEach(i=>{let v;if(lv==='easy')v=Math.random();else{const p0=s.t[cc][i],np=p0===-1?0:p0+s.dice;let cap=0;if(np<=50&&!LSAFE.has(labs(cc,np)))P.forEach(q=>{if(q.c!==cc)s.t[q.c].forEach(p=>{if(p>=0&&p<=50&&labs(q.c,p)===labs(cc,np))cap++})});v=cap*12+(np===56?9:0)+(p0===-1?7:0)+(np<=50&&LSAFE.has(labs(cc,np))?2:0)+np/12}if(v>bs){bs=v;b=i}});doMove(b)},900)}
 },[st.ti,st.phase,st.rolling,st.over]);
 const human=!cur.cpu,canRoll=st.phase==='roll'&&human&&!st.over&&!st.rolling,mvIdx=st.phase==='move'&&human?mov(st,st.dice):[];
 return html`<div class="lwrap">
  <div class="lturn" style=${{borderColor:LCOLS[c],boxShadow:'0 0 20px '+LCOLS[c]}}><span class="ldot" style=${{background:LCOLS[c]}}></span><b>${cur.name}'s Turn - ${LNAMES[c]}</b></div>
  <div class="lchips">${P.map((q,k)=>html`<div key=${k} class=${'lchip'+(k===st.ti?' on':'')} style=${{borderColor:LCOLS[q.c]}}><span class="ldot" style=${{background:LCOLS[q.c]}}></span>${q.name} <b>${st.t[q.c].filter(p=>p===56).length}/4</b></div>`)}</div>
  <${LBoard} st=${st} P=${P} cur=${c} mvIdx=${mvIdx} onTok=${doMove}/>
  <div class="lmsg">${st.msg||'\u00a0'}</div>
  <div class="lbar"><div class="linfo"><span class="mute">Player</span><b>${cur.name}</b><span style=${{color:LCOLS[c]}}>${LNAMES[c]} · Home ${st.t[c].filter(p=>p===56).length}/4</span></div><${Dice3D} v=${st.dice} rolling=${st.rolling}/><button class="pri lroll" disabled=${!canRoll} onClick=${roll}>${st.rolling?'Rolling…':'ROLL DICE'}</button></div></div>`}
function Ludo({lv,onEnd}){
 const C=React.useContext(GC),n0=(C.name||'Player').split(' ')[0],nm=n0.charAt(0).toUpperCase()+n0.slice(1).toLowerCase();
 const[stage,setStage]=useState('mode'),[mode,setMode]=useState('cpu'),[col,setCol]=useState(0),[cfg,setCfg]=useState(null),[cl,setCl]=useState(lv);
 const parts=()=>{const n=mode==='3p'?3:2;return[col,(col+1)%4,(col+3)%4].slice(0,n).map((c,k)=>({c,name:k===0?nm:mode==='cpu'?'Computer':'Player '+(k+1),cpu:mode==='cpu'&&k===1}))};
 if(stage==='play'&&cfg)return html`<${LudoPlay} cfg=${cfg} lv=${cl} onEnd=${onEnd}/>`;
 if(stage==='mode')return html`<div class="lsel"><h2>Ludo Star</h2><p class="mute">Choose a game mode</p>
  <button class="lopt" onClick=${()=>{setMode('2p');setStage('color')}}><b>2 Players - vs Friend</b><span>Same phone · Player 1 = Red, Player 2 = Green</span></button>
  <button class="lopt" onClick=${()=>{setMode('3p');setStage('color')}}><b>3 Players - vs Friends</b><span>Red + Green + Yellow</span></button>
  <button class="lopt" onClick=${()=>{setMode('cpu');setStage('color')}}><b>vs Computer</b><span>1 Player vs CPU · You = Red, CPU = Green</span></button></div>`;
 const pr=parts();
 return html`<div class="lsel"><h2>Choose Your Color</h2><div class="lcols">${[0,1,3,2].map(c=>html`<button key=${c} class=${'lcol'+(col===c?' on':'')} style=${{background:LCOLS[c]}} aria-label=${LNAMES[c]} onClick=${()=>setCol(c)}><span>${LNAMES[c]}</span></button>`)}</div>
  <div class="lprev">${pr.map((q,k)=>html`<div key=${k}><span class="ldot" style=${{background:LCOLS[q.c]}}></span>${k===0?'You':q.name} <b>${LNAMES[q.c]}</b>${q.cpu?' (CPU)':''}</div>`)}</div>
  ${mode==='cpu'&&html`<div class="tabs" style=${{justifyContent:'center'}}>${['easy','medium','hard'].map(k=>html`<button key=${k} class=${cl===k?'on':''} onClick=${()=>setCl(k)}>CPU ${k}</button>`)}</div>`}
  <button class="pri lstart" onClick=${()=>{setCfg({P:pr});setStage('play')}}>Start Game</button><button onClick=${()=>setStage('mode')}>← Back</button></div>`;
}
