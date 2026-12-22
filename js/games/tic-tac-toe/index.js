/* PintuVerse - Game: Tic-Tac-Toe */
function TicTac({lv,onEnd}){
 const C=React.useContext(GC);
 const L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
 const win=b=>{for(const[a,c,d]of L)if(b[a]&&b[a]==b[c]&&b[a]==b[d])return b[a];return b.every(Boolean)?'D':null};
 const mm=(b,p)=>{const w=win(b);if(w=='O')return 1;if(w=='X')return -1;if(w=='D')return 0;let best=p=='O'?-2:2;b.forEach((v,i)=>{if(!v){b[i]=p;const s=mm(b,p=='O'?'X':'O');b[i]=null;best=p=='O'?Math.max(best,s):Math.min(best,s)}});return best};
 const cpu=b=>{const e=b.map((v,i)=>v?-1:i).filter(i=>i>=0),rnd=()=>e[Math.random()*e.length|0];
  if(lv==='easy')return rnd();
  const tryP=p=>e.find(i=>{b[i]=p;const w=win(b)==p;b[i]=null;return w});
  if(lv==='medium'){const m=tryP('O');if(m!=null)return m;const k=tryP('X');return k!=null?k:rnd()}
  if(Math.random()<.2)return rnd();
  let bi=e[0],bs=-2;e.forEach(i=>{b[i]='O';const s=mm(b,'X');b[i]=null;if(s>bs){bs=s;bi=i}});return bi};
 const[b,setB]=useState(Array(9).fill(null)),[r,setR]=useState(1),[sc,setSc]=useState(0),[st,setSt]=useState({w:0,d:0,l:0}),[turn,setTurn]=useState('X'),[th,setTh]=useState(0),[lim,setLim]=useState(0),[tk,setTk]=useState(0),[wl,setWl]=useState(null),[msg,setMsg]=useState(''),[nt,setNt]=useState(''),[last,setLast]=useState(-1),[pvp,setPvp]=useState(false),[stk,setStk]=useState(0);
 const lock=useRef(false),S=useRef(0),B=useRef(b),T=useRef([]),R=useRef(1),PV=useRef(false),ST=useRef({w:0,d:0,l:0}),K=useRef(0),pt=useRef(0),api=useRef({});PV.current=pvp;
 useEffect(()=>()=>T.current.forEach(clearTimeout),[]);
 useEffect(()=>{const kd=e=>{if(/^[1-9]$/.test(e.key)&&!PVT.paused)api.current.play(+e.key-1)};window.addEventListener('keydown',kd);return()=>window.removeEventListener('keydown',kd)},[]);
 useEffect(()=>{if(pvp){clearTimeout(pt.current);setLim(0)}else if(!lock.current&&B.current.every(v=>!v))startTimer()},[pvp]);
 const later=(fn,ms)=>{const t=setTimeout(fn,ms);T.current.push(t);return t},note=m=>{setNt(m);later(()=>setNt(''),1700)};
 const line=bb=>{for(const[a,c,d]of L)if(bb[a]&&bb[a]==bb[c]&&bb[a]==bb[d])return[a,c,d];return null};
 const LIM=({easy:10,medium:8,hard:6})[lv]||8;
 const startTimer=()=>{if(PV.current)return;setLim(LIM*1000);setTk(q=>q+1);clearTimeout(pt.current);pt.current=later(()=>api.current.timeout(),LIM*1000)};
 const cpuTurn=()=>{lock.current=true;setTurn('O');setLim(0);const ms=900+(Math.random()*200|0);setTh(ms);later(()=>api.current.cpuMove(),ms)};
 const startRound=()=>{B.current=Array(9).fill(null);setB(B.current);setWl(null);setMsg('');setLast(-1);if(!PV.current&&R.current%2===0){note('🤖 CPU starts this round');cpuTurn()}else{setTurn('X');lock.current=false;startTimer()}};
 const finish=(nb,res)=>{clearTimeout(pt.current);lock.current=true;setTh(0);setLim(0);setWl(line(nb));const o=ST.current;if(res=='X')o.w++;else if(res=='D')o.d++;else o.l++;setSt({...o});
  let pts=res=='X'?20:res=='D'?5:0;if(res=='X'){K.current++;if(K.current>1){pts+=(K.current-1)*10;note('🔥 Streak x'+K.current+' +'+(K.current-1)*10)}}else if(res=='O')K.current=0;setStk(K.current);
  const fin=R.current>=5;if(fin&&o.w>=3){pts+=50;note('🏆 Challenge complete +50')}
  S.current+=pts;setSc(S.current);try{C&&C.sc&&C.sc(S.current)}catch(e){}
  setMsg(res=='X'?(PV.current?'Player 1 wins! 🎉':'You win! 🎉'):res=='D'?'Draw 🤝':(PV.current?'Player 2 wins! ⭕':'CPU wins 🤖'));
  later(()=>{if(fin){onEnd(S.current);return}R.current++;setR(R.current);startRound()},2200)};
 const play=i=>{if(lock.current||B.current[i])return;clearTimeout(pt.current);setLim(0);const nb=[...B.current],me=PV.current?turn:'X';nb[i]=me;B.current=nb;setB(nb);setLast(i);const w=win(nb);
  if(w){finish(nb,w);return}if(PV.current){setTurn(me==='X'?'O':'X');return}cpuTurn()};
 const cpuMove=()=>{const n2=[...B.current],ci=cpu(n2);n2[ci]='O';B.current=n2;setB(n2);setLast(ci);const w2=win(n2);if(w2){finish(n2,w2);return}setTh(0);setTurn('X');lock.current=false;startTimer()};
 const timeout=()=>{if(lock.current)return;const e=B.current.map((v,i)=>v?-1:i).filter(i=>i>=0);if(!e.length)return;note('⏰ Time up — random move!');api.current.play(e[Math.random()*e.length|0])};
 api.current={play,cpuMove,timeout};
 const cX=i=>124+(i%3)*176,cY=i=>226+((i/3)|0)*176;
 const defs='<defs><linearGradient id="wf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a5a32"/><stop offset=".5" stop-color="#5a351b"/><stop offset="1" stop-color="#2f1a0d"/></linearGradient><linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7b4e2b"/><stop offset="1" stop-color="#4f2f18"/></linearGradient><linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><radialGradient id="aC"><stop offset="0" stop-color="#3ad7ff" stop-opacity=".5"/><stop offset="1" stop-color="#3ad7ff" stop-opacity="0"/></radialGradient><radialGradient id="aP"><stop offset="0" stop-color="#ff3fa4" stop-opacity=".5"/><stop offset="1" stop-color="#ff3fa4" stop-opacity="0"/></radialGradient><radialGradient id="gd" cx=".35" cy=".3"><stop offset="0" stop-color="#ffe9a8"/><stop offset="1" stop-color="#8a6420"/></radialGradient><filter id="gr" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.015 0.45" numOctaves="3" seed="7"/><feColorMatrix values="0 0 0 0 .12 0 0 0 0 .06 0 0 0 0 .02 0 0 0 1.2 -.3"/></filter><filter id="bv" x="0" y="0" width="100%" height="100%"><feGaussianBlur in="SourceAlpha" stdDeviation="3" result="bl"/><feSpecularLighting in="bl" surfaceScale="4" specularConstant=".8" specularExponent="22" lighting-color="#ffe6c4" result="sp"><feDistantLight azimuth="235" elevation="48"/></feSpecularLighting><feComposite in="sp" in2="SourceAlpha" operator="in" result="s2"/><feComposite in="SourceGraphic" in2="s2" operator="arithmetic" k1="0" k2="1" k3=".55" k4="0"/></filter><filter id="gb" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter><filter id="g2" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="14"/></filter></defs>';
 const mk=(v,i,an)=>{const x=cX(i),y=cY(i),c=an?'dr':'',col=v=='X'?'#3ad7ff':'#ff3fa4',cr=v=='X'?'#e6fbff':'#ffe0f1';let L1,ln;
  if(v=='X'){const d=['M'+(x-42)+' '+(y-42)+'L'+(x+42)+' '+(y+42),'M'+(x+42)+' '+(y-42)+'L'+(x-42)+' '+(y+42)];ln=(cl,w)=>d.map((p,j)=>`<path class="${c}${j?' b':''}" pathLength="100" d="${p}" stroke="${cl}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`).join('')}
  else ln=(cl,w)=>`<circle class="${c}" pathLength="100" cx="${x}" cy="${y}" r="42" stroke="${cl}" stroke-width="${w}" fill="none" transform="rotate(-90 ${x} ${y})"/>`;
  return `<g filter="url(#g2)" opacity=".7">${ln(col,30)}</g><g filter="url(#gb)">${ln(col,16)}</g>${ln(cr,6)}${an?`<circle class="rp" cx="${x}" cy="${y}" r="30" fill="none" stroke="${col}" stroke-width="4"/>`:''}`};
 const svg=()=>{let t=`<svg viewBox="0 106 600 604" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" shape-rendering="geometricPrecision">${defs}<g class="amb"><circle cx="20" cy="360" r="300" fill="url(#aC)"/><circle cx="580" cy="460" r="300" fill="url(#aP)"/></g><ellipse cx="300" cy="694" rx="270" ry="14" fill="rgba(0,0,0,.55)"/><rect x="14" y="116" width="572" height="572" rx="34" fill="url(#wf)"/><rect x="14" y="116" width="572" height="572" rx="34" filter="url(#gr)" opacity=".75"/><rect x="15.5" y="117.5" width="569" height="569" rx="33" fill="none" stroke="rgba(255,225,180,.4)" stroke-width="3"/><rect x="30" y="132" width="540" height="540" rx="24" fill="#1d1008" stroke="rgba(0,0,0,.6)" stroke-width="4"/>${[[34,136],[566,136],[34,668],[566,668]].map(([a,c])=>`<circle cx="${a}" cy="${c}" r="8" fill="url(#gd)"/>`).join('')}`;
  b.forEach((v,i)=>{const x=cX(i)-82,y=cY(i)-82;t+=`<g class="tl" data-i="${i}"><rect x="${x}" y="${y}" width="164" height="164" rx="14" fill="url(#wt)" filter="url(#bv)"/><rect x="${x}" y="${y}" width="164" height="164" rx="14" filter="url(#gr)" opacity=".8"/><rect x="${x}" y="${y}" width="164" height="82" rx="14" fill="url(#sh)"/><rect x="${x+2}" y="${y+2}" width="160" height="160" rx="12" fill="none" stroke="rgba(255,255,255,.16)" stroke-width="2"/>${wl&&wl.includes(i)?`<rect x="${x}" y="${y}" width="164" height="164" rx="14" fill="rgba(255,210,63,.22)" class="wn"/>`:''}${v?mk(v,i,i===last):`<g class="gh"><path d="M${cX(i)-30} ${cY(i)-30}L${cX(i)+30} ${cY(i)+30}M${cX(i)+30} ${cY(i)-30}L${cX(i)-30} ${cY(i)+30}" stroke="#3ad7ff" stroke-width="10" stroke-linecap="round" fill="none"/></g>`}</g>`});
  if(wl){const[a,,d]=wl,x1=cX(a),y1=cY(a),x2=cX(d),y2=cY(d),l=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/l*52,uy=(y2-y1)/l*52,ln=(col,w)=>`<line class="dr" pathLength="100" x1="${x1-ux}" y1="${y1-uy}" x2="${x2+ux}" y2="${y2+uy}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;t+=`<g filter="url(#g2)">${ln('#ffd23f',34)}</g><g filter="url(#gb)">${ln('#ffd23f',14)}</g>${ln('#fff6c8',5)}`;
   for(let q=0;q<22;q++)t+=`<circle class="cf" cx="${40+(q*53)%520}" cy="${560+(q*37)%110}" r="${3+q%4}" fill="${['#ffd23f','#3ad7ff','#ff3fa4','#2ee59d'][q%4]}" style="animation-delay:${(q%7)*.12}s"/>`}
  return t+'</svg>'};
 return html`<div class=${'ttx'+(lock.current?' lk':'')}><div class="hd"><div class=${'pl x'+(!msg&&turn==='X'?' on':'')}>❌ ${pvp?'P1':'YOU'}<small>${st.w} wins</small></div><div class="ct">ROUND<b>${r}/5</b>Score ${sc}</div><div class=${'pl o'+(!msg&&turn==='O'?' on':'')}>⭕ ${pvp?'P2':'CPU'}<small>${st.l} wins</small></div></div>
 <div class="chs"><span>🎯 Win 3 of 5 → +50</span><span>⏱ ${pvp?'no timer':LIM+'s / move'}</span><span>🔥 Streak ${stk}</span></div>
 <div dangerouslySetInnerHTML=${{__html:svg()}} onClick=${e=>{const q=e.target.closest&&e.target.closest('[data-i]');if(q)play(+q.dataset.i)}}></div>
 <div class="st">${msg||(th?html`CPU is thinking<span class="dots"><i>.</i><i>.</i><i>.</i></span>`:(pvp?(turn==='X'?'Player 1 — your turn ❌':'Player 2 — your turn ⭕'):'Your turn ❌ — tap a square'))}</div>
 ${lim&&turn==='X'&&!msg?html`<div class="bar pt"><i key=${tk} style=${{animationDuration:lim+'ms'}}></i></div>`:th?html`<div class="bar"><i style=${{animationDuration:th+'ms'}}></i></div>`:null}
 ${nt?html`<div class="nt">${nt}</div>`:null}
 ${r===1&&b.every(v=>!v)?html`<div class="ct" style=${{marginTop:8}}><button onClick=${()=>setPvp(p=>!p)}>${pvp?'Mode: 2 Players':'Mode: vs Computer'} (tap to switch)</button></div>`:null}</div>`;
}
