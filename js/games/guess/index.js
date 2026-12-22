/* PintuVerse - Game: Number Detective */
function Guess({lv,onEnd}){
 const N={easy:50,medium:100,hard:500}[lv],T={easy:8,medium:8,hard:10}[lv];
 const[s]=useState(()=>1+Math.random()*N|0),[v,setV]=useState(''),[tr,setTr]=useState(0),[hint,setHint]=useState('I am thinking of a number between 1 and '+N+'…');
 const sub=e=>{e.preventDefault();const g=+v;if(!g)return;setV('');const t=tr+1;setTr(t);
  if(g===s)return onEnd((T-t+1)*10);if(t>=T)return onEnd(0);setHint(g<s?'⬆ Go higher':'⬇ Go lower')};
 return html`<div class="center"><p>Attempts: <b>${tr}/${T}</b> · Guess faster for more points!</p><div class="big" style=${{fontSize:24}}>${hint}</div>
 <form onSubmit=${sub} style=${{maxWidth:260,margin:'14px auto'}}><input type="number" autoFocus value=${v} onChange=${e=>setV(e.target.value)} placeholder="Enter your guess"/></form></div>`;
}
