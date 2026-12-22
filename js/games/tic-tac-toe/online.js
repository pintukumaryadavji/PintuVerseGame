/* PintuVerse - Game: online Tic-Tac-Toe */
const WINL=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function OnlineTTT({me,uid,db,onWin}){
 const[code,setCode]=useState(''),[inp,setInp]=useState(''),[r,setR]=useState(null),[msg,setMsg]=useState(''),paid=useRef('');
 useEffect(()=>{if(!code)return;return db.collection('rooms').doc(code).onSnapshot(d=>setR(d.exists?d.data():null),()=>{})},[code]);
 const mine=r?(r.x===uid?'X':r.o===uid?'O':''):'';
 useEffect(()=>{if(r&&r.st==='done'&&r.w&&r.w!=='-'&&r.w===mine){const k=code+'|'+(r.rn||0);if(paid.current!==k){paid.current=k;onWin()}}},[r]);
 const mk=async()=>{const c=mkCap().slice(0,4);try{await db.collection('rooms').doc(c).set({b:'.........',t:'X',x:uid,xn:me.name,o:'',on:'',st:'wait',w:'',rn:0,ts:Date.now()});setCode(c);setMsg('')}catch(e){setMsg('Could not create a room')}};
 const join=async()=>{const c=inp.trim().toUpperCase();if(c.length!==4)return setMsg('Enter the 4-character room code');try{await db.runTransaction(async tx=>{const ref=db.collection('rooms').doc(c),d=await tx.get(ref);if(!d.exists)throw Error('Room not found');const v=d.data();if(v.x===uid||v.o===uid)return;if(v.o)throw Error('Room is full');tx.update(ref,{o:uid,on:me.name,st:'play'})});setCode(c);setMsg('')}catch(e){setMsg(e.message)}};
 const move=async i=>{try{await db.runTransaction(async tx=>{const ref=db.collection('rooms').doc(code),v=(await tx.get(ref)).data();if(v.st!=='play'||v[v.t.toLowerCase()]!==uid||v.b[i]!=='.')return;const b=v.b.slice(0,i)+v.t+v.b.slice(i+1),w=WINL.some(l=>l.every(k=>b[k]===v.t));tx.update(ref,{b,t:v.t==='X'?'O':'X',...(w?{st:'done',w:v.t}:b.includes('.')?{}:{st:'done',w:'-'})})})}catch(e){}};
 const again=()=>db.collection('rooms').doc(code).update({b:'.........',t:'X',st:'play',w:'',rn:(r.rn||0)+1});
 const st=!r?'':r.st==='wait'?'Waiting for an opponent. Share the room code.':r.st==='done'?(r.w==='-'?'Draw!':r.w===mine?'🏆 You win! +50 coins':'You lost. Try again!'):r.t===mine?'Your turn ('+mine+')':(r.t==='X'?r.xn:r.on)+' is playing…';
 return html`<div class="otx"><h2>🌐 Play Online · Tic-Tac-Toe</h2>
  ${!code?html`<div class="card"><p class="mute">Play live against another player. One creates a room, the other joins with the code.</p>
   <button class="pri" onClick=${mk}>Create room</button>
   <div class="otj"><input class="lgin" value=${inp} onChange=${e=>setInp(e.target.value.toUpperCase().slice(0,4))} placeholder="Room code" maxLength="4" aria-label="Room code"/><button onClick=${join}>Join room</button></div>
   ${msg&&html`<p class="lgerr" role="alert">${msg}</p>`}</div>`
  :html`<div class="card center"><p>Room code: <b class="otcode">${code}</b></p>
   ${r&&html`<p class="mute">${r.xn} (X) vs ${r.on||'…'} (O)</p><div class="otb">${[...r.b].map((c,i)=>html`<button key=${i} class=${'otc '+c} disabled=${r.st!=='play'||r.t!==mine||c!=='.'} onClick=${()=>move(i)} aria-label=${'Cell '+(i+1)}>${c==='.'?'':c}</button>`)}</div><p class="otst" aria-live="polite"><b>${st}</b></p>
   ${r.st==='done'&&html`<button class="pri" onClick=${again}>Play again</button>`}`}
   ${!r&&html`<p class="mute">Loading room…</p>`}
   <button onClick=${()=>{setCode('');setR(null)}}>Leave room</button></div>`}
  </div>`}
