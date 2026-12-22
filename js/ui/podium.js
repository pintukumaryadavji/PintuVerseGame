/* PintuVerse - UI: podium */
function Podium({rows,uid}){
 const top=[...rows].sort((a,b)=>(b.total||0)-(a.total||0)).filter(r=>(r.total||0)>0).slice(0,3),cl=['#facc15','#cbd5e1','#d38b4a'],nm=['Gold','Silver','Bronze'];
 if(!top.length)return html`<div class="card center mute">No players yet. Play a game to claim the top spot!</div>`;
 return html`<div class="podium">${top.map((r,i)=>html`<div key=${r.id} class=${'pod p'+i} style=${{borderColor:cl[i]}}><div class="rk" style=${{background:cl[i]}}>${i+1}</div><${Av} u=${r} size=${56}/><div class="pn">${r.name}${r.id===uid?' (you)':''}</div><div class="ps">${r.total||0} pts</div><div class="mute" style=${{fontSize:11}}>${nm[i]}</div></div>`)}</div>`}
