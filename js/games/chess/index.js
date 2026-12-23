/* PintuVerse - Game: Chess */
const CE=CHESS_ENGINE();
const chArt=p=>`<svg viewBox="0 0 40 40">${CH_PIECES[p]}</svg>`;
const CH_TH={wood:['Royal Wood','#f0d9a8','#8a5a32','#3a2010'],marble:['Black Marble','#d9d9de','#4a4d57','#101116'],neon:['Neon','#8fe9ff','#5b2bb5','#0b0620']};
const CH_CSS=`.chx{width:100%;height:100%;container-type:size;background:radial-gradient(circle at 50% 30%,#24304a,#070a12);color:#fff;user-select:none;-webkit-user-select:none;position:relative}
.chw{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;padding:4px;box-sizing:border-box}
.chm{--s:min(calc(100cqw - 8px),calc(100cqh - 200px));display:flex;flex-direction:column;gap:5px;width:var(--s)}
.chs{display:flex;flex-direction:column;gap:5px;width:var(--s,100%);width:min(100%,520px);min-height:0}
@container (min-aspect-ratio:5/4){.chw{flex-direction:row;gap:12px}.chm{--s:min(calc(100cqh - 80px),calc(100cqw - 270px))}.chs{width:240px;align-self:stretch;justify-content:center}}
.chbd{width:var(--s);height:var(--s);display:grid;grid-template:repeat(8,1fr)/repeat(8,1fr);border:4px solid var(--e);border-radius:6px;box-sizing:border-box;box-shadow:0 10px 30px #000a,0 0 0 1px #d9b45b;touch-action:manipulation}
.chbd button{all:unset;position:relative;min-width:0;min-height:0;cursor:pointer;background:var(--l);box-sizing:border-box}
.chbd button.d{background:var(--d)}
.chbd button.last{box-shadow:inset 0 0 0 100px #ffd83d66}
.chbd button.sel{box-shadow:inset 0 0 0 100px #35d07f88}
.chbd button.hint{box-shadow:inset 0 0 0 4px #00e5ff}
.chbd button.chk{background:radial-gradient(circle,#ff1f1f 30%,#ff1f1fcc 55%,transparent 80%),var(--d)}
.chbd button.dot::after{content:'';position:absolute;inset:35%;border-radius:50%;background:#14b85a;box-shadow:0 0 6px #fff;z-index:2}
.chbd button.cap::after{inset:4%;background:none;border:4px solid #14b85a}
.chp{position:absolute;inset:2%;pointer-events:none;filter:drop-shadow(0 3px 2px #0009) drop-shadow(0 0 1px #fff9)}
.chp svg{width:100%;height:100%;display:block}
.chbar{display:flex;justify-content:space-between;align-items:center;gap:6px;background:#0009;border:1px solid #d9b45b55;border-radius:8px;padding:3px 8px;height:30px;font-size:13px}
.chbar.on{border-color:#ffd35c;box-shadow:0 0 10px #ffd35c88}
.chbar .cap{display:flex;flex:1;overflow:hidden}.chbar .cap i{width:17px;height:22px;flex:none;margin-right:-4px;filter:drop-shadow(0 0 1px #fff)}.chbar .cap svg{width:100%;height:100%}
.chc{display:flex;flex-wrap:wrap;gap:4px;justify-content:center}
.chx button.b{margin:0;padding:6px 9px;border-radius:8px;border:1px solid #d9b45b88;background:#111c33;color:#fff;font-weight:700;font-size:12px}
.chx button.b.on{background:#d9b45b;color:#111}
.chst{text-align:center;font-weight:800;color:#ffd97a;font-size:14px}
.chl{overflow:auto;max-height:44px;font-size:12px;text-align:center;color:#cdd8ee}
@container (min-aspect-ratio:5/4){.chl{max-height:40cqh}}
.cho{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:#0008;z-index:5}
.cho div{background:linear-gradient(160deg,#1b2a4a,#090f1f);border:2px solid #d9b45b;border-radius:20px;padding:22px;text-align:center;width:min(300px,90%);box-shadow:0 0 0 5px #090f1f,0 0 0 6px #d9b45b66,0 24px 60px #000c}
.cho h2{margin:4px 0 12px;font:700 28px Cinzel,serif;color:#ffd97a}.cho p{margin:8px 0}.cho p .b{width:100%;padding:11px}
.crown{display:block;width:76px;height:76px;margin:0 auto;filter:drop-shadow(0 0 10px #ffd35c)}.crown svg{width:100%;height:100%}
.fs:has(.chx){background:#070a12!important}
.fs:has(.chx) .fsbar{position:absolute;top:0;right:0;left:auto;width:auto;background:none;border:0;box-shadow:none;z-index:40;padding:calc(6px + env(safe-area-inset-top,0px)) 8px 0}
.fs:has(.chx) .fsname,.fs:has(.chx) .fsstat{display:none}
.chx{background:radial-gradient(ellipse at 50% 40%,#2b3b63,#0b1020 60%,#05070d)}
.chw{padding:calc(48px + env(safe-area-inset-top,0px)) 4px calc(4px + env(safe-area-inset-bottom,0px))}
.chm{--s:min(calc(100cqw - 8px),calc(100cqh - 260px))}
.chbd{border:9px solid transparent;border-radius:10px;background:linear-gradient(135deg,var(--e),#000 50%,var(--e)) border-box;box-shadow:0 0 0 2px #d9b45b,0 0 34px #d9b45b40,0 18px 45px #000c}
.chbd button{background-image:linear-gradient(135deg,#ffffff30,transparent 45%,#00000030)}
.chbd button.d{background-color:var(--d)}
.chbd em{position:absolute;font:700 10px/1 system-ui;font-style:normal;color:#000b;text-shadow:0 0 3px #fff;z-index:3;pointer-events:none}.chbd em.rk{left:2px;top:2px}.chbd em.fl{right:2px;bottom:2px}
.chp{z-index:1}.chp.go{animation:chgo .22s ease-out;z-index:4}@keyframes chgo{from{transform:translate(var(--x),var(--y))}}
.chbar{height:36px;border-radius:12px;background:linear-gradient(180deg,#1c2744,#0b1020)}
.chx button.b{background:linear-gradient(180deg,#223457,#0d1730);box-shadow:0 3px 8px #0008}.chx button.b.on{background:linear-gradient(180deg,#ffe29a,#c99a35)}
.chx button.b:disabled{opacity:.4}.chst{font-family:Cinzel,serif;font-size:16px}
.chg{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}
.chx .chg button.b{min-height:42px;font-size:14px;padding:6px 4px;border-radius:11px}
.chx .chst{background:linear-gradient(180deg,#24365c,#0c142a);border:1px solid #d9b45b;border-radius:13px;padding:7px;font-size:19px;box-shadow:0 0 16px #d9b45b33}
.chst small{display:block;font:600 12px system-ui;color:#cfdcf2}
.chx .chl{background:#0007;border:1px solid #d9b45b44;border-radius:11px;padding:7px;min-height:18px;font-size:14px}
.chx .chs{gap:7px;overflow:auto}
.chx .chm{--s:min(calc(100cqw - 8px),calc(100cqh - 325px))}
@container (min-aspect-ratio:5/4){
.chx .chw{--p:clamp(270px,32cqw,400px);--s:min(calc(100cqh - 12px),calc(100cqw - var(--p) - 30px));display:grid;grid-template-columns:var(--s) var(--p);grid-template-rows:auto minmax(0,1fr) auto;justify-content:center;align-content:center;column-gap:14px;row-gap:8px;padding:6px}
.chx .chm{display:contents;--s:inherit}
.chm>.chbd{grid-area:1/1/4/2}
.chm>.chbar{grid-column:2;grid-row:3;height:46px;font-size:15px}
.chm>.chbar:first-child{grid-row:1;margin-top:48px}
.chx .chs{grid-area:2/2;width:auto;background:none;border:0;padding:0;justify-content:flex-start;align-self:stretch}
.chx .chl{flex:1;max-height:none;min-height:50px;display:grid;grid-template-columns:1fr 1fr;align-content:start;gap:3px}
.chx .chg button.b{min-height:48px;font-size:15px}
.chx .chst{font-size:23px;padding:10px}}
@container (min-aspect-ratio:5/4) and (max-height:480px){.chm>.chbar{height:32px}.chx .chs{gap:4px}.chx .chg{gap:4px}.chx .chg button.b{min-height:30px;font-size:12px}.chx .chst{font-size:15px;padding:3px}.chx .chst small{display:none}.chx .chl{min-height:22px;padding:3px}}
@container (min-aspect-ratio:5/4){.chm{--s:min(calc(100cqh - 90px),calc(100cqw - 290px))}.chw{padding:4px}.chs{width:250px;background:#ffffff0a;border:1px solid #d9b45b44;border-radius:16px;padding:52px 8px 8px}}
@container (max-aspect-ratio:5/4) and (max-height:700px){.chx .chm{--s:min(calc(100cqw - 8px),calc(100cqh - 300px))}.chm>.chbar{height:30px}.chx .chw{gap:3px}.chx .chs{gap:4px}.chx .chg{gap:4px}.chx .chg button.b{min-height:32px;font-size:12px}.chx .chst{font-size:15px;padding:3px}.chx .chst small{display:none}.chx .chl{padding:3px;min-height:16px;max-height:30px;font-size:12px}}`;
let chAC;
function chSound(k){try{if(localStorage.getItem('pv_snd')==='0')return;chAC=chAC||new(window.AudioContext||window.webkitAudioContext)();chAC.resume();
 ({move:[[220,0]],cap:[[150,0],[90,.05]],check:[[660,0],[880,.12]],win:[[523,0],[659,.14],[784,.28],[1047,.42]]})[k].forEach(([f,d])=>{const o=chAC.createOscillator(),g=chAC.createGain(),t=chAC.currentTime+d;o.type=k==='move'||k==='cap'?'triangle':'sine';o.frequency.value=f;g.gain.setValueAtTime(.25,t);g.gain.exponentialRampToValueAtTime(.001,t+.18);o.connect(g);g.connect(chAC.destination);o.start(t);o.stop(t+.2)})}catch(e){}}
const chName=i=>'abcdefgh'[i%8]+(8-(i>>3));
function chSan(s,m,n){let t;
 if(m.cs)t=m.cs===1?'O-O':'O-O-O';
 else{const P=m.p.toUpperCase(),others=CE.legal(s).filter(o=>o.p===m.p&&o.t===m.t&&o.f!==m.f);
  let from=P==='P'?(m.x?chName(m.f)[0]:''):P;
  if(P!=='P'&&others.length)from+=others.every(o=>o.f%8!==m.f%8)?chName(m.f)[0]:others.every(o=>(o.f>>3)!==(m.f>>3))?chName(m.f)[1]:chName(m.f);
  t=from+(m.x?'x':'')+chName(m.t)+(m.pr?'=Q':'')}
 return t+(CE.inCheck(n)?(CE.legal(n).length?'+':'#'):'')}
const chKey=s=>s.b.map(p=>p||'.').join('')+s.w+s.c+s.ep;
function chResult(h){const s=h[h.length-1].s;
 if(!CE.legal(s).length)return CE.inCheck(s)?{w:s.w?'b':'w',t:'Checkmate!'}:{w:'',t:'Stalemate: draw'};
 const left=s.b.filter(p=>p&&p.toLowerCase()!=='k');
 if(!left.length||(left.length===1&&'bn'.includes(left[0].toLowerCase())))return{w:'',t:'Draw: not enough pieces'};
 if(s.h>=100)return{w:'',t:'Draw: 50-move rule'};
 const k=chKey(s);if(h.filter(x=>chKey(x.s)===k).length>=3)return{w:'',t:'Draw: same position 3 times'};
 return null}
function Chess({lv,onEnd}){
 const fresh=()=>[{s:CE.start()}];
 const[mode,setMode]=useState(null),[me,setMe]=useState(true),[h,setH]=useState(fresh),[sel,setSel]=useState(-1),[flip,setFlip]=useState(false),[th,setTh]=useState('wood'),[tm,setTm]=useState([600,600]),[hint,setHint]=useState(null),[flag,setFlag]=useState(null),[busy,setBusy]=useState(false);
 const job=useRef({}),sent=useRef(false),KEY='pv_chess_best_'+lv;
 const[best,setBest]=useState(()=>{try{return +localStorage.getItem(KEY)||0}catch(e){return 0}});
 const s=h[h.length-1].s,last=h[h.length-1].m,end=flag||chResult(h),ai=mode==='ai'&&s.w!==me&&!end;
 const moves=React.useMemo(()=>end?[]:CE.legal(s),[s,end&&end.t]);
 /* computer thinks in a Worker so the screen never freezes */
 const stop=()=>{const j=job.current;clearTimeout(j.t);if(j.w)j.w.terminate();job.current={};setBusy(false)};
 const think=(pos,level,cb)=>{stop();setBusy(true);const j=job.current,done=m=>{if(job.current!==j)return;stop();if(m)cb(m)},local=()=>{j.t=setTimeout(()=>done(CE.best(pos,level)),60)};
  try{const u=URL.createObjectURL(new Blob([`const E=(${CHESS_ENGINE})();onmessage=e=>postMessage(E.best(e.data[0],e.data[1]))`],{type:'text/javascript'}));j.w=new Worker(u);URL.revokeObjectURL(u);
   const t0=Date.now();j.w.onmessage=e=>{j.t=setTimeout(()=>done(e.data),Math.max(0,450-(Date.now()-t0)))};j.w.onerror=local;j.w.postMessage([pos,level])}catch(e){local()}};
 const play=m=>{const n=CE.make(s,m);setH(x=>[...x,{s:n,m,san:chSan(s,m,n)}]);setSel(-1);setHint(null);chSound(CE.inCheck(n)?'check':m.x?'cap':'move')};
 useEffect(()=>{if(ai)think(s,lv,play);return stop},[s,ai]);
 useEffect(()=>{if(!mode||end||h.length<2)return;const t=setInterval(()=>{if(document.querySelector('.fsov'))return;setTm(v=>{const i=s.w?0:1,n=v.slice();n[i]=Math.max(0,n[i]-1);if(!n[i])setFlag({w:s.w?'b':'w',t:'Time up!'});return n})},1000);return()=>clearInterval(t)},[s,mode,!!end]);
 const score=side=>h.reduce((a,x)=>a+(x.m&&x.m.x&&CE.white(x.m.p)===side?{p:1,n:3,b:3,r:5,q:9}[x.m.x.toLowerCase()]:0),0);
 const won=end&&(mode==='ai'?end.w===(me?'w':'b'):!!end.w);
 useEffect(()=>{if(!end||sent.current)return;sent.current=true;setSel(-1);if(won)chSound('win');
  if(mode!=='ai')return;
  if(won){window.dispatchEvent(new CustomEvent('pv-coins',{detail:50}));const n=Math.ceil((h.length-1)/2);if(!best||n<best){setBest(n);try{localStorage.setItem(KEY,n)}catch(e){}}}
  job.current.end=setTimeout(()=>onEnd(score(me)*5+(won?150:end.w?0:50)),4000)},[end&&end.t]);
 const restart=()=>{stop();sent.current=false;setH(fresh());setSel(-1);setHint(null);setFlag(null);setTm([600,600])};
 const undo=()=>{if(sent.current&&mode==='ai')return;stop();let n=h.length-1;if(!n)return;n--;if(mode==='ai')while(n>0&&h[n].s.w!==me)n--;sent.current=false;setFlag(null);setH(h.slice(0,n+1));setSel(-1);setHint(null)};
 const begin=white=>{restart();setMe(white);setFlip(!white);setMode('ai')};
 const full=()=>{try{const d=document,el=d.documentElement;d.fullscreenElement?d.exitFullscreen():el.requestFullscreen()}catch(e){}};
 const tap=i=>{if(end||ai)return;const m=moves.find(m=>m.f===sel&&m.t===i);if(m)return play(m);setSel(moves.some(m=>m.f===i)&&i!==sel?i:-1)};
 const t=CH_TH[th],clock=v=>(v/60|0)+':'+String(v%60).padStart(2,'0'),chk=CE.inCheck(s)?s.b.indexOf(s.w?'K':'k'):-1;
 const bar=side=>html`<div class=${'chbar'+(!end&&s.w===side?' on':'')}><b>${mode==='ai'?(side===me?'You':'Computer'):side?'White':'Black'}</b><span class="cap">${h.filter(x=>x.m&&x.m.x&&CE.white(x.m.p)===side).map((x,k)=>html`<i key=${k} dangerouslySetInnerHTML=${{__html:chArt(x.m.x)}}></i>`)}</span><span>+${score(side)}</span><b>⏱ ${clock(tm[side?0:1])}</b></div>`;
 return html`<div class="chx" style=${{'--l':t[1],'--d':t[2],'--e':t[3]}}><style>${CH_CSS}</style>
 <div class="chw"><div class="chm">${bar(flip)}
  <div class="chbd">${Array.from({length:64},(_,k)=>{const i=flip?63-k:k,p=s.b[i],dot=sel>=0&&moves.some(m=>m.f===sel&&m.t===i);
   return html`<button key=${i} aria-label=${chName(i)} onClick=${()=>tap(i)} class=${[((i%8)+(i>>3))%2?'d':'',last&&(last.f===i||last.t===i)?'last':'',sel===i?'sel':'',hint&&(hint.f===i||hint.t===i)?'hint':'',chk===i?'chk':'',dot?(p?'dot cap':'dot'):''].join(' ')}>${k%8===0&&html`<em class="rk">${8-(i>>3)}</em>`}${k>55&&html`<em class="fl">${'abcdefgh'[i%8]}</em>`}${p&&html`<span key=${last&&last.t===i?'m'+h.length:'p'} class=${'chp'+(last&&last.t===i?' go':'')} style=${last&&last.t===i?{'--x':((last.f%8)-(i%8))*(flip?-104:104)+'%','--y':((last.f>>3)-(i>>3))*(flip?-104:104)+'%'}:{}} dangerouslySetInnerHTML=${{__html:chArt(p)}}></span>`}</button>`})}</div>
  ${bar(!flip)}</div>
 <div class="chs"><div class="chst" aria-live="polite">${end?end.t:busy&&ai?'Computer is thinking…':(s.w?'White':'Black')+' to move'}${!end&&html`<small>${chk>=0?'Check! Protect the king':mode==='ai'?(s.w===me?'Your turn':'Please wait'):'Make your move'}</small>`}</div>
  <div class="chg"><button class="b" onClick=${undo}>↶ Undo</button><button class="b" onClick=${restart}>↻ Restart</button><button class="b" onClick=${()=>setFlip(!flip)}>⇅ Flip</button><button class="b" disabled=${!!end||ai||busy} onClick=${()=>think(s,'medium',setHint)}>💡 Hint</button><button class="b" onClick=${()=>{restart();setMode(null)}}>Menu</button><button class="b" onClick=${full}>⛶ Full screen</button></div>
  <div class="chg">${Object.keys(CH_TH).map(k=>html`<button key=${k} class=${'b'+(th===k?' on':'')} onClick=${()=>setTh(k)}>${CH_TH[k][0]}</button>`)}</div>
  <div class="chl">${h.length<2?'Your moves will appear here':h.slice(1).map((x,k)=>html`<span key=${k}>${(k%2?'':(k/2+1)+'. ')+x.san} </span>`)}${best?html`<div>Best win: ${best} moves</div>`:''}</div></div></div>
 ${!mode&&html`<div class="cho"><div><span class="crown" dangerouslySetInnerHTML=${{__html:chArt('K')}}></span><h2>Legend Chess</h2><p><button class="b on" onClick=${()=>begin(true)}>Play White vs Computer (${lv})</button></p><p><button class="b" onClick=${()=>begin(false)}>Play Black vs Computer (${lv})</button></p><p><button class="b" onClick=${()=>setMode('two')}>👥 2 Players, one screen</button></p><small>Pick Easy, Medium or Hard when you open the game</small></div></div>`}
 ${won&&html`<${Confetti}/>`}
 ${end&&mode==='two'&&html`<div class="cho"><div><h2>${end.t}</h2><p>${end.w?(end.w==='w'?'White':'Black')+' wins! 🏆':'It is a draw'}</p><button class="b" onClick=${restart}>New game</button></div></div>`}
 </div>`}
