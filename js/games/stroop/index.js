/* PintuVerse - Game: Color Trick */
function Stroop({lv,onEnd}){
 const W=[['RED','#ff3b5c'],['BLUE','#3b82f6'],['GREEN','#22c55e'],['YELLOW','#facc15']],n={easy:3,medium:4,hard:4}[lv];
 const mk=()=>{const a=Math.random()*n|0,m=Math.random()<.5,b=m?a:(a+1+(Math.random()*(n-1)|0))%n;return{w:W[a][0],c:W[b][1],ok:m}};
 const[q,setQ]=useState(mk),[t,setT]=useState(lv==='hard'?20:30),[sc,setSc]=useState(0),r=useRef(0);
 useEffect(()=>{const c=setInterval(()=>setT(x=>x-1),1000);return()=>clearInterval(c)},[]);
 useEffect(()=>{if(t==0)onEnd(r.current)},[t]);
 const ans=y=>{r.current=Math.max(0,r.current+(y===q.ok?10:-5));setSc(r.current);setQ(mk())};
 return html`<div class="center"><p>⏱ <b>${t}s</b> · Score: <b>${sc}</b></p><p class="mute">Does the word match its ink color?</p>
 <div class="big" style=${{color:q.c,margin:'18px 0'}}>${q.w}</div>
 <button class="pri" style=${{padding:'14px 30px',marginRight:10}} onClick=${()=>ans(true)}>Match ✔</button><button style=${{padding:'14px 30px'}} onClick=${()=>ans(false)}>No match ✘</button></div>`;
}
