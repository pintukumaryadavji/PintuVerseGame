/* PintuVerse - Game: Number Detective */
const ND_CSS=`.fs:has(.ndx){background:#0b0906!important}
.fs:has(.ndx) .fsbar{position:absolute;top:0;right:0;left:auto;width:auto;background:none;border:0;box-shadow:none;z-index:40;padding:calc(6px + env(safe-area-inset-top,0px)) 8px 0}
.fs:has(.ndx) .fsname,.fs:has(.ndx) .fsstat{display:none}
.ndx{width:100%;height:100%;container-type:size;color:#f6ead0;text-align:center;user-select:none;-webkit-user-select:none;background:radial-gradient(ellipse at 50% 15%,#4a3718,#16100a 55%,#070503);position:relative}
.ndw{height:100%;box-sizing:border-box;overflow:auto;display:flex;flex-direction:column;gap:9px;max-width:460px;margin:0 auto;padding:calc(52px + env(safe-area-inset-top,0px)) 10px 10px}
.ndx h2{margin:0;font:700 25px Cinzel,serif;color:#ffd97a}
.ndc{background:#00000080;border:1px solid #d9b45b88;border-radius:16px;padding:10px;box-shadow:0 8px 24px #0009}
.ndst{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;font:800 18px system-ui;color:#ffd97a}.ndst small{display:block;font:500 11px system-ui;color:#c9b88f}
.ndmsg{font:800 22px system-ui;min-height:28px}
.ndbar{position:relative;height:14px;border-radius:9px;background:#ffffff1a;margin:8px 0 3px;overflow:hidden}.ndbar i{position:absolute;top:0;bottom:0;background:linear-gradient(90deg,#c99a35,#ffe29a);transition:.4s}
.ndr{display:flex;justify-content:space-between;font-size:13px;color:#c9b88f}
.ndh{display:flex;flex-wrap:wrap;gap:5px;justify-content:center;min-height:28px}.ndh b{border-radius:8px;padding:4px 9px;font-size:14px;color:#fff}
.ndno{font:800 34px/1.3 system-ui;letter-spacing:4px;background:#000a;border:2px solid #d9b45b;border-radius:12px}
.ndk{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}
.ndx button{margin:0;min-height:46px;border-radius:12px;border:1px solid #d9b45b88;background:linear-gradient(180deg,#3a2d17,#1a130a);color:#fff;font:800 20px system-ui;cursor:pointer;touch-action:manipulation}
.ndx button.go{background:linear-gradient(180deg,#ffe29a,#c99a35);color:#1a1208}.ndx button:disabled{opacity:.4}
.ndx .ndcl button{font-size:13px}
.ndm{display:flex;align-items:center;gap:8px;font-size:12px;color:#c9b88f;margin-top:6px}.ndm s{flex:1;height:10px;border-radius:6px;background:#ffffff1a;text-decoration:none;overflow:hidden}.ndm s i{display:block;height:100%;background:linear-gradient(90deg,#2a6fd0,#e8b21e,#e0302a);transition:.4s}
.ndrank{font-weight:700;color:#ffd97a;font-size:13px}
@container (min-aspect-ratio:5/4){
.ndw{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);grid-template-rows:minmax(0,1fr);max-width:none;width:100%;gap:2cqw;padding:54px 2cqw 2cqh}
.ndw>div{display:flex;flex-direction:column;gap:1.6cqh;min-height:0;overflow:auto}
.ndx h2{font-size:clamp(24px,5cqh,46px)}.ndrank{font-size:clamp(13px,2.4cqh,20px)}
.ndst{font-size:clamp(18px,4.4cqh,40px)}.ndst small{font-size:clamp(11px,1.8cqh,16px)}
.ndw>div>.ndmain{flex:1;display:flex;flex-direction:column;justify-content:center;min-height:max-content}.ndmsg{font-size:clamp(22px,6cqh,56px)}
.ndbar{height:3cqh}.ndr,.ndm{font-size:clamp(13px,2.4cqh,20px)}.ndh b{font-size:clamp(14px,2.8cqh,24px)}
.ndno{font-size:clamp(34px,8cqh,76px)}.ndw>div>.ndk:not(.ndcl){flex:1;min-height:0;grid-template-rows:repeat(4,minmax(0,1fr))}
.ndx .ndk:not(.ndcl) button{min-height:0;font-size:clamp(18px,5.5cqh,44px)}.ndx .ndcl button{min-height:clamp(36px,7cqh,64px);font-size:clamp(13px,2.1cqh,18px)}}
@container (min-aspect-ratio:5/4) and (max-height:480px){.ndw{padding-top:50px;gap:8px}.ndw>div{gap:4px}.ndx h2,.ndrank{display:none}.ndk{gap:4px}.ndx .ndcl button{min-height:30px;font-size:11px}.ndc{padding:4px}.ndmsg{font-size:18px}.ndst{font-size:16px}.ndbar{height:8px;margin:3px 0}.ndno{font-size:22px}}
@container (max-aspect-ratio:5/4) and (max-height:700px){.ndw{gap:4px;padding-bottom:4px}.ndx h2{font-size:19px}.ndrank{display:none}.ndc{padding:3px 8px}.ndst{font-size:15px}.ndmsg{font-size:16px;min-height:20px}.ndbar{height:8px;margin:3px 0}.ndm{margin-top:2px}.ndx button{min-height:34px;font-size:17px}.ndx .ndcl button{min-height:32px;font-size:11px}.ndk{gap:4px}.ndno{font-size:22px}.ndh{min-height:0}}`;
function ndSound(f){try{if(localStorage.getItem('pv_snd')==='0')return;const a=ndSound.a||(ndSound.a=new(window.AudioContext||window.webkitAudioContext)());a.resume();f.forEach((hz,i)=>{const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+i*.11;o.frequency.value=hz;g.gain.setValueAtTime(.2,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+.18)})}catch(e){}}
function Guess({lv,onEnd}){
 const N={easy:50,medium:100,hard:500}[lv],T={easy:8,medium:8,hard:10}[lv],KEY='pv_nd_'+lv;
 const[s]=useState(()=>1+Math.floor(Math.random()*N));
 const[save]=useState(()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}});
 const[v,setV]=useState(''),[hs,setHs]=useState([]),[lo,setLo]=useState(1),[hi,setHi]=useState(N),[msg,setMsg]=useState('A secret number is hiding. Find it!'),[clues,setClues]=useState([]),[over,setOver]=useState(0),[tool,setTool]=useState({radar:1,extra:1}),[near,setNear]=useState(0);
 const max=T+1-tool.extra,used=2-tool.radar-tool.extra,wins=save.wins||0,rank=['Rookie','Inspector','Detective','Chief','Legend'][Math.min(4,wins/3|0)];
 const timer=useRef(0);useEffect(()=>()=>clearTimeout(timer.current),[]);
 const finish=(win,tries)=>{setOver(win?1:2);ndSound(win?[523,659,784,1047]:[300,220,150]);
  const n={streak:win?(save.streak||0)+1:0,best:win?Math.min(save.best||99,tries):save.best||0,wins:wins+(win?1:0)};try{localStorage.setItem(KEY,JSON.stringify(n))}catch(e){}
  timer.current=setTimeout(()=>onEnd(win?Math.max(10,(T-tries+1-clues.length-used)*10):0),2800)};
 const submit=()=>{if(over)return;const g=+v;setV('');if(!v)return;
  if(g<1||g>N)return setMsg('Pick a number from 1 to '+N);
  if(hs.some(h=>h.g===g))return setMsg('You already tried '+g);
  const d=Math.abs(g-s)/N,heat=d<=.02?['Burning hot','#e0302a']:d<=.08?['Hot','#e8741e']:d<=.2?['Warm','#b98a12']:['Cold','#2a6fd0'],list=[...hs,{g,c:heat[1],up:g<s}];setHs(list);setNear(Math.round((1-Math.sqrt(d))*100));
  if(g===s){setMsg('Case solved!');return finish(true,list.length)}
  if(g<s)setLo(Math.max(lo,g+1));else setHi(Math.min(hi,g-1));
  setMsg(heat[0]+'! Go '+(g<s?'higher ⬆':'lower ⬇'));ndSound([g<s?620:330]);
  if(list.length>=max)finish(false,list.length)};
 const CL=[['Odd / even',()=>'The number is '+(s%2?'odd':'even')],['Digit sum',()=>'Its digits add up to '+String(s).split('').reduce((a,d)=>a+ +d,0)],['Divisible',()=>{const d=[3,5,7].filter(k=>s%k===0);return d.length?'It divides by '+d.join(' and '):'It does not divide by 3, 5 or 7'}]];
 const radar=()=>{const m=(lo+hi)>>1,low=s<=m;if(low)setHi(m);else setLo(m+1);setTool({...tool,radar:0});setMsg('Radar: it is between '+(low?lo+' and '+m:(m+1)+' and '+hi));ndSound([500,700,900])};
 const press=k=>{if(over)return;if(k==='⌫')setV(v.slice(0,-1));else if(k==='OK')submit();else if(v.length<String(N).length)setV(v+k)};
 const key=useRef();key.current=e=>{if(document.querySelector('.fsov'))return;if(/^\d$/.test(e.key))press(e.key);else if(e.key==='Backspace')press('⌫');else if(e.key==='Enter'){e.preventDefault();press('OK')}};
 useEffect(()=>{const f=e=>key.current(e);window.addEventListener('keydown',f);return()=>window.removeEventListener('keydown',f)},[]);
 return html`<div class="ndx"><style>${ND_CSS}</style><div class="ndw">
 <div><h2>🕵️ Number Detective</h2><div class="ndrank">Rank: ${rank} · ${wins} cases solved</div>
  <div class="ndc ndst"><div><small>Attempts left</small>${max-hs.length}</div><div><small>Range</small>1-${N}</div><div><small>Best solve</small>${save.best||'--'}</div><div><small>Streak</small>${save.streak||0} 🔥</div></div>
  <div class="ndc ndmain"><div class="ndmsg" aria-live="polite">${msg}</div><div class="ndbar"><i style=${{left:(lo-1)/N*100+'%',width:(hi-lo+1)/N*100+'%'}}></i></div><div class="ndr"><span>Lowest possible: ${lo}</span><span>Highest: ${hi}</span></div><div class="ndm"><span>Closeness</span><s><i style=${{width:near+'%'}}></i></s><span>${near}%</span></div></div>
  <div class="ndh">${hs.map(h=>html`<b key=${h.g} style=${{background:h.c}}>${h.g} ${h.g===s?'✓':h.up?'↑':'↓'}</b>`)}</div>
  ${clues.map(i=>html`<div class="ndc" key=${i}>🔎 ${CL[i][1]()}</div>`)}</div>
 <div><div class="ndno">${over===2?s:v||'?'}</div>
  <div class="ndk">${['1','2','3','4','5','6','7','8','9','⌫','0','OK'].map(k=>html`<button key=${k} class=${k==='OK'?'go':''} disabled=${!!over} onPointerDown=${e=>e.preventDefault()} onClick=${()=>press(k)}>${k}</button>`)}</div>
  <div class="ndk ndcl">${CL.map((c,i)=>html`<button key=${i} disabled=${!!over||clues.includes(i)} onClick=${()=>setClues([...clues,i])}>${c[0]} (-10)</button>`)}</div>
  <div class="ndk ndcl"><button disabled=${!!over||!tool.radar||hi-lo<2} onClick=${radar}>📡 Radar: halve range (-10)</button><button disabled=${!!over||!tool.extra} onClick=${()=>setTool({...tool,extra:0})}>➕ Extra try (-10)</button><button onClick=${()=>{try{const d=document;d.fullscreenElement?d.exitFullscreen():d.documentElement.requestFullscreen()}catch(e){}}}>⛶ Full screen</button></div>
  ${over?html`<div class="ndc ndmsg">${over===1?'🏆 Solved in '+hs.length:'The number was '+s}<div class="ndrank">Case report: ${hs.length} guesses · ${clues.length} clues · ${used} tools</div></div>`:''}</div>
 </div>${over===1&&html`<${Confetti}/>`}</div>`}
