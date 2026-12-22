/* PintuVerse - Game: Word Guess */
const W5='about above actor adult after again agree alarm album alert alive angry apple arrow aside audio avoid award beach beard begin black blame blind block board brain bread brick bring brown build cable candy chair charm chase cheap check chess chest child clean clear climb clock cloud coach coast count crazy cream crowd dance dream drink drive earth eight email enjoy equal event every faith field fight final first flame flash floor focus force frame fresh front fruit funny ghost giant glass globe grace grand grape grass green group guard guess guide happy heart heavy honey horse hotel house human image juice knife laugh learn light lemon level lucky magic major march match media money month mouse movie music night noise ocean olive other paint panel paper party peace phone photo piano pilot pizza plane plant plate point power price pride queen quick quiet radio river robot round royal salad scale scene score sense shape share sharp sheep shirt shoes short sight skill sleep smart smile smoke snake solid sound space speed sport staff stage start state steel stone storm story sugar sweet table taste teach thank their there thing think three tiger title today tooth topic total touch tower track trade train trust truth uncle under union until upper urban usual value video virus visit voice watch water wheel where which while white whole woman world worry young youth'.split(' ').filter(w=>w.length==5);
function Wordle({lv,onEnd}){
 const T={easy:8,medium:6,hard:5}[lv]||6,[w]=useState(()=>W5[Math.random()*W5.length|0]),[gs,setGs]=useState([]),[cur,setCur]=useState(''),[fr,setFr]=useState(-1),[kn,setKn]=useState(0),[msg,setMsg]=useState(null),[shk,setShk]=useState(false);
 const won=gs[gs.length-1]===w,over=won||gs.length>=T,busy=fr>=0,tm=useRef([]);
 useEffect(()=>()=>tm.current.forEach(clearTimeout),[]);
 const later=(f,ms)=>{tm.current.push(setTimeout(f,ms))};
 const toast=(t,ms=1400)=>{setMsg(t);later(()=>setMsg(null),ms)};
 const score=g=>{const r=Array(5).fill(0),u={};[...w].forEach((c,i)=>{if(g[i]==c)r[i]=2;else u[c]=(u[c]||0)+1});[...g].forEach((c,i)=>{if(r[i]!=2&&u[c]>0){r[i]=1;u[c]--}});return r};
 const sub=()=>{if(cur.length<5){setShk(true);later(()=>setShk(false),500);toast('Not enough letters');return}
  const n=[...gs,cur];setGs(n);setCur('');setFr(n.length-1);later(()=>{setFr(-1);setKn(n.length)},1750);
  if(cur===w){later(()=>toast(['Genius!','Magnificent!','Impressive!','Splendid!','Great!','Phew!'][Math.min(n.length-1,5)],1800),1750);later(()=>onEnd((T-n.length+1)*20),3200)}
  else if(n.length>=T){later(()=>toast('The word was '+w.toUpperCase(),2600),1800);later(()=>onEnd(0),4200)}};
 const type=k=>{if(over||busy)return;if(k==='ENTER')sub();else if(k==='DEL')setCur(c=>c.slice(0,-1));else setCur(c=>c.length<5?c+k:c)};
 useEffect(()=>{const key=e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key;if(k==='Enter')type('ENTER');else if(k==='Backspace')type('DEL');else if(/^[a-z]$/i.test(k))type(k.toLowerCase())};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)});
 const stt={};gs.slice(0,kn).forEach(g=>score(g).forEach((v,i)=>{stt[g[i]]=Math.max(stt[g[i]]??-1,v)}));
 return html`<div class="wdl" style=${{'--T':T}}>
  <div class="wdh"><b>WORD GUESS</b><span>${over?(won?'SOLVED':'GAME OVER'):(T-gs.length)+' TRIES LEFT'}</span></div>
  ${msg&&html`<div class="wts">${msg}</div>`}
  <div class="wdb">${[...Array(T)].map((_,r)=>{const g=gs[r],act=r===gs.length&&!over,txt=g||(act?cur.padEnd(5):'     '),sc=g?score(g):null;
   return html`<div key=${r} class=${'wr'+(act&&shk?' shk':'')+(won&&r===gs.length-1&&fr<0?' win':'')}>${[...txt].map((ch,i)=>{const q=ch.trim();return html`<div key=${i} class=${'wt'+(q?' f':'')+(sc?' s s'+sc[i]+(r===fr?' fl':''):'')} style=${{'--d':(i*.28)+'s'}}>${q.toUpperCase()}</div>`})}</div>`})}</div>
  <div class="wkb">${[[...'qwertyuiop'],[...'asdfghjkl'],['ENTER',...'zxcvbnm','DEL']].map((row,i)=>html`<div key=${i} class="wkr">${row.map(k=>html`<button key=${k} class=${'wk'+(k.length>1?' w':'')+(stt[k]!==undefined?' k'+stt[k]:'')} onClick=${()=>type(k)} aria-label=${k}>${k==='DEL'?'⌫':k}</button>`)}</div>`)}</div></div>`;
}
