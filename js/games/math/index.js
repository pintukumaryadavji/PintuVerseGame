/* PintuVerse - Game: Math Blitz */
function MathGame({lv,onEnd}){
 const mk=()=>{const R={easy:10,medium:30,hard:80}[lv],a=1+Math.random()*R|0,b=1+Math.random()*R|0,ops=lv==='easy'?['+','-']:['+','-','×'],o=ops[Math.random()*ops.length|0];
  if(o=='×'){const M=lv=='hard'?15:9,x=1+Math.random()*M|0,y=1+Math.random()*M|0;return{q:x+' × '+y,a:x*y}}
  return o=='+'?{q:a+' + '+b,a:a+b}:{q:Math.max(a,b)+' − '+Math.min(a,b),a:Math.abs(a-b)}};
 const[q,setQ]=useState(mk),[v,setV]=useState(''),[t,setT]=useState(45),[sc,setSc]=useState(0),sr=useRef(0),[bad,setBad]=useState(false);const C=React.useContext(GC);useEffect(()=>{C.sc&&C.sc(sc)},[sc]);useEffect(()=>{C.tm&&C.tm(t)},[t]);
 useEffect(()=>{const c=setInterval(()=>setT(x=>x-1),1000);return()=>clearInterval(c)},[]);
 useEffect(()=>{if(t==0)onEnd(sr.current)},[t]);
 const sub=e=>{e.preventDefault();if(+v===q.a){sr.current+=10;setSc(sr.current);setBad(false)}else setBad(true);setV('');setQ(mk())};
 return html`<div class="center"><p>⏱ <b>${t}s</b> · Score: <b>${sc}</b></p><div class="big">${q.q} = ?</div>
 <form onSubmit=${sub} style=${{maxWidth:260,margin:'14px auto'}}><input type="number" autoFocus value=${v} onChange=${e=>setV(e.target.value)} placeholder="Type your answer and press Enter"/></form>
 ${bad&&html`<div class="mute">Previous answer was wrong ❌</div>`}</div>`;
}
