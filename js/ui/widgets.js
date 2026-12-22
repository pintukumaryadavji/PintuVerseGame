/* PintuVerse - UI: shared widgets */
const lvlOf=v=>Math.floor(Math.sqrt(v/60))+1;
const rank=L=>['Rookie','Gamer','Pro','Elite','Legend'][Math.min(4,Math.floor((L-1)/3))];
function Count({v}){const[d,setD]=useState(v);useEffect(()=>{let f,s=d,t0=performance.now();const run=t=>{const p=Math.min(1,(t-t0)/700);setD(Math.round(s+(v-s)*p));if(p<1)f=requestAnimationFrame(run)};f=requestAnimationFrame(run);return()=>cancelAnimationFrame(f)},[v]);return d}
function Wallet({me,onClaim}){const xp=me.xp??me.total??0,L=lvlOf(xp),a=60*(L-1)**2,b=60*L*L,p=Math.round((xp-a)/(b-a)*100),can=me.lastClaim!==new Date().toISOString().slice(0,10);
 return html`<div class="wallet"><div class="lvl"><b>${L}</b><span>LEVEL</span></div><div style=${{flex:1,minWidth:160}}><div class="mute">${rank(L)} · XP ${xp} / ${b}</div><div class="bar"><i style=${{width:p+'%'}}></i></div></div>
 <div class="stat"><span class="mute">COINS</span><b><i class="coin"></i><${Count} v=${me.coins||0}/></b></div><div class="stat"><span class="mute">STREAK</span><b>${me.streak||0} days</b></div>
 <button class=${can?'pri':''} disabled=${!can} onClick=${onClaim}>${can?'Claim daily bonus':'Come back tomorrow'}</button></div>`}
