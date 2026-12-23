/* PintuVerse - Game: Math Blitz */
const MB_CSS=`.fs:has(.mbx){background:#060516!important}
.fs:has(.mbx) .fsbar{position:absolute;top:0;right:0;left:auto;width:auto;background:none;border:0;box-shadow:none;z-index:40;padding:calc(6px + env(safe-area-inset-top,0px)) 8px 0}
.fs:has(.mbx) .fsname,.fs:has(.mbx) .fsstat{display:none}
.mbx{width:100%;height:100%;container-type:size;color:#fff;text-align:center;user-select:none;-webkit-user-select:none;background:radial-gradient(ellipse at 50% 10%,#3b2a86,#120d33 55%,#050412)}
.mbw{height:100%;box-sizing:border-box;overflow:auto;max-width:460px;margin:0 auto;display:flex;flex-direction:column;justify-content:center;gap:9px;padding:calc(52px + env(safe-area-inset-top,0px)) 10px 10px}
.mbw>div{display:flex;flex-direction:column;gap:9px}
.mbx .mbst{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.mbst span{background:#0007;border:1px solid #ffd35c66;border-radius:12px;padding:5px 0;font:800 19px system-ui;color:#ffd97a}.mbst small{display:block;font:500 11px system-ui;color:#c5bdf0}
.mbt{height:12px;border-radius:8px;background:#ffffff1f;overflow:hidden}.mbt i{display:block;height:100%;transition:width 1s linear;background:linear-gradient(90deg,#2ee6a6,#ffd35c)}.mbt.low i{background:#ff3b5c}
.mbq{border:2px solid #ffd35c;border-radius:20px;background:linear-gradient(160deg,#1d1650,#0b0826);box-shadow:0 0 30px #7b5cff66;padding:14px 8px}
.mbq.boss{border-color:#ff3b5c;box-shadow:0 0 34px #ff3b5c99}.mbq.ok{background:#0f5a3c}.mbq.no{background:#6d1426}
.mbq b{display:block;font:900 clamp(34px,11cqw,52px)/1.25 system-ui}.mbq small{display:block;color:#c5bdf0;min-height:17px}
.mbv{font:800 30px/1.4 system-ui;letter-spacing:3px;background:#0008;border-radius:12px;border:1px solid #ffffff33}
.mbk{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}
.mbx button{margin:0;min-height:48px;border-radius:13px;border:1px solid #9d86ff88;background:linear-gradient(180deg,#342a78,#19123f);color:#fff;font:800 21px system-ui;cursor:pointer;touch-action:manipulation}
.mbx button.go{background:linear-gradient(180deg,#ffe29a,#d39b25);color:#1a1208}.mbx button:disabled{opacity:.35}.mbx .mbp button{font-size:13px;min-height:40px}
@container (max-height:700px) and (max-aspect-ratio:5/4){.mbw{gap:6px}.mbw>div{gap:6px}.mbx button{min-height:40px}.mbq{padding:6px}}
.mbx{position:relative}.mbq{position:relative;overflow:hidden}
.mbrank{display:flex;justify-content:space-between;align-items:center;font:700 13px system-ui;color:#ffd97a}
.mbpop{position:absolute;right:12px;top:30%;font:900 30px system-ui;color:#4dffb0;text-shadow:0 0 12px #000;animation:mbup .8s ease-out forwards;pointer-events:none}@keyframes mbup{from{opacity:1;transform:translateY(20px)}to{opacity:0;transform:translateY(-40px)}}
.mbsum{font:600 14px system-ui;color:#c5bdf0}
@container (min-aspect-ratio:5/4){
.mbw{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);grid-template-rows:minmax(0,1fr);max-width:none;width:100%;gap:2cqw;padding:54px 2cqw 2cqh}
.mbw>div{min-height:0;gap:1.6cqh}
.mbst span{font-size:clamp(18px,4.4cqh,40px);padding:1cqh 0}.mbst small{font-size:clamp(11px,1.8cqh,16px)}
.mbt{height:2cqh;flex:none}.mbrank{font-size:clamp(13px,2.4cqh,20px)}
.mbq{flex:1;display:flex;flex-direction:column;justify-content:center;border-width:3px;border-radius:28px;min-height:0}
.mbq b{font-size:min(17cqh,8cqw)}.mbq small{font-size:clamp(13px,2.8cqh,24px)}
.mbv{font-size:clamp(24px,6cqh,56px)}
.mbk{gap:1.4cqh}.mbw>div>.mbk:not(.mbp){flex:1;min-height:0;grid-template-rows:repeat(4,minmax(0,1fr))}
.mbx .mbk:not(.mbp) button{min-height:0;font-size:clamp(17px,5.5cqh,44px)}
.mbx .mbp button{min-height:clamp(30px,7cqh,64px);font-size:clamp(12px,2.2cqh,19px)}}
@container (min-aspect-ratio:5/4) and (max-height:480px){.mbw{padding-top:50px;gap:8px}.mbw>div{gap:4px}.mbk{gap:4px}.mbrank{display:none}}`;
function mbSound(f){try{if(localStorage.getItem('pv_snd')==='0')return;const a=mbSound.a||(mbSound.a=new(window.AudioContext||window.webkitAudioContext)());a.resume();f.forEach((hz,i)=>{const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+i*.08;o.frequency.value=hz;g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.001,t+.13);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+.15)})}catch(e){}}
function mbMake(lv,n){const R={easy:10,medium:30,hard:80}[lv]+(n/5|0)*3,r=m=>1+Math.floor(Math.random()*m),boss=n%10===9;
 const ops=lv==='easy'?['+','-']:['+','-','×','÷'];if(n>=5)ops.push('?');const o=ops[r(ops.length)-1],M=lv==='hard'?15:9;let q,a;
 if(o==='×'){const x=r(M),y=r(M);q=x+' × '+y;a=x*y}
 else if(o==='÷'){const x=r(M),y=r(M);q=x*y+' ÷ '+y;a=x}
 else if(o==='?'){const x=r(R),y=r(R);q='? + '+y+' = '+(x+y);a=x}
 else if(o==='+'){const x=r(R),y=r(R);q=x+' + '+y;a=x+y}
 else{const x=r(R),y=r(R);q=Math.max(x,y)+' − '+Math.min(x,y);a=Math.abs(x-y)}
 if(boss){const k=r(M);q='('+q.replace(/ = .*/,'')+') + '+k;if(o==='?'){const x=r(R),y=r(R);q='('+x+' + '+y+') + '+k;a=x+y}a+=k}
 return{q,a,boss}}
function MathGame({lv,onEnd}){
 const KEY='pv_mb_'+lv;
 const[n,setN]=useState(0),[q,setQ]=useState(()=>mbMake(lv,0)),[v,setV]=useState(''),[t,setT]=useState(45),[sc,setSc]=useState(0),[combo,setCombo]=useState(0),[fx,setFx]=useState(''),[msg,setMsg]=useState('Solve fast to build your combo'),[pw,setPw]=useState({freeze:1,skip:2,dbl:1}),[frz,setFrz]=useState(0),[dbl,setDbl]=useState(0),[over,setOver]=useState(false);
 const[best]=useState(()=>{try{return +localStorage.getItem(KEY)||0}catch(e){return 0}});
 const end=useRef(0),C=React.useContext(GC);
 useEffect(()=>{C.sc&&C.sc(sc)},[sc]);useEffect(()=>{C.tm&&C.tm(t)},[t]);
 useEffect(()=>{if(over)return;const c=setTimeout(()=>{if(document.querySelector('.fsov'))return setFrz(f=>f+.001);if(frz>=1)setFrz(Math.floor(frz)-1);else setT(x=>Math.max(0,x-1))},1000);return()=>clearTimeout(c)},[t,frz,over]);
 useEffect(()=>{if(t||over)return;setOver(true);mbSound([523,659,784,1047]);if(sc>best)try{localStorage.setItem(KEY,sc)}catch(e){}end.current=setTimeout(()=>onEnd(sc),4000)},[t]);
 useEffect(()=>()=>clearTimeout(end.current),[]);
 const stat=useRef({ok:0,bad:0,max:0}),[pop,setPop]=useState(0);
 const[rank,from,to]=[['Bronze',0,100],['Silver',100,250],['Gold',250,500],['Diamond',500,900],['Legend',900,900]].filter(r=>sc>=r[1]).pop();
 const next=()=>{setN(n+1);setQ(mbMake(lv,n+1));setV('')};
 const right=()=>{const c=combo+1,mult=c>=10?3:c>=5?2:1,got=10*mult*(q.boss?2:1)*(dbl>0?2:1),bonus=c%5===0?3:0;
  stat.current.ok++;stat.current.max=Math.max(stat.current.max,c);setPop(got);setCombo(c);setSc(sc+got);if(bonus)setT(t+bonus);if(dbl>0)setDbl(dbl-1);setFx('ok');setMsg('+'+got+(bonus?' · +3 seconds!':''));mbSound([660+Math.min(c,10)*40,990]);next()};
 const wrong=()=>{stat.current.bad++;setPop(0);setCombo(0);setT(Math.max(0,t-2));setFx('no');setMsg('Wrong! The answer was '+q.a+' (−2s)');mbSound([200,140]);next()};
 const press=k=>{if(over)return;if(k==='⌫')return setV(v.slice(0,-1));if(k==='OK')return v&&(+v===q.a?right():wrong());if(v.length>4)return;const x=v+k;if(+x===q.a)right();else setV(x)};
 const key=useRef();key.current=e=>{if(document.querySelector('.fsov'))return;if(/^\d$/.test(e.key))press(e.key);else if(e.key==='Backspace')press('⌫');else if(e.key==='Enter'){e.preventDefault();press('OK')}};
 useEffect(()=>{const f=e=>key.current(e);window.addEventListener('keydown',f);return()=>window.removeEventListener('keydown',f)},[]);
 const use=(k,fn)=>{if(over||!pw[k])return;setPw({...pw,[k]:pw[k]-1});fn()};
 return html`<div class="mbx"><style>${MB_CSS}</style><div class="mbw">
 <div><div class="mbst"><span><small>Score</small>${sc}</span><span><small>Time</small>${t}s${frz>=1?' ❄':''}</span><span><small>Combo</small>${combo} 🔥</span><span><small>Best</small>${Math.max(best,sc)}</span></div>
  <div class="mbrank"><span>🏅 ${rank} rank</span><span>${to>from?(to-sc)+' points to next rank':'Top rank reached!'}</span></div>
  <div class=${'mbt'+(t<=10?' low':'')}><i style=${{width:Math.min(100,t/45*100)+'%'}}></i></div>
  <div class=${'mbq '+(q.boss?'boss ':'')+fx}><small>${over?'Time up!':q.boss?'👑 BOSS question: double points':'Question '+(n+1)+' · Level '+((n/5|0)+1)}</small><b>${over?(sc>best?'New record! 🏆':'Score '+sc):q.q}</b><small aria-live="polite">${dbl>0?'⚡ Double points x'+dbl+' · ':''}${msg}</small>${pop>0&&!over&&html`<span class="mbpop" key=${n}>+${pop}</span>`}${over&&html`<div class="mbsum">Correct ${stat.current.ok} · Wrong ${stat.current.bad} · Accuracy ${Math.round(stat.current.ok/Math.max(1,stat.current.ok+stat.current.bad)*100)}% · Best combo ${stat.current.max}</div>`}</div></div>
 <div><div class="mbv">${v||'?'}</div>
  <div class="mbk">${['1','2','3','4','5','6','7','8','9','⌫','0','OK'].map(k=>html`<button key=${k} class=${k==='OK'?'go':''} disabled=${over} onPointerDown=${e=>e.preventDefault()} onClick=${()=>press(k)}>${k}</button>`)}</div>
  <div class="mbk mbp"><button disabled=${!pw.freeze||over} onClick=${()=>use('freeze',()=>setFrz(6))}>❄ Freeze ${pw.freeze}</button><button disabled=${!pw.skip||over} onClick=${()=>use('skip',next)}>⏭ Skip ${pw.skip}</button><button disabled=${!pw.dbl||over} onClick=${()=>use('dbl',()=>setDbl(3))}>⚡ Double ${pw.dbl}</button></div></div>
 </div>${over&&sc>best&&html`<${Confetti}/>`}</div>`}
