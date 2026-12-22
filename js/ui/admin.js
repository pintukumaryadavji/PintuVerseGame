/* PintuVerse - UI: admin panel */
function Admin({rows,db,onDel}){
 const[h,setH]=useState([]),[msg,setMsg]=useState(''),[sure,setSure]=useState(null);
 useEffect(()=>{db&&db.collection('history').limit(500).get().then(s=>setH(s.docs.flatMap(d=>(d.data().p||[]).map(x=>({...x,name:d.data().name}))).sort((a,b)=>b.ts-a.ts))).catch(()=>setMsg('Could not read history'))},[]);
 const csv=()=>{const e=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
  const a=['PLAYERS','id,name,total,plays,'+GAMES.map(g=>g.id).join(',')].concat(rows.map(r=>[r.id,r.name,r.total,r.plays,...GAMES.map(g=>r.best?.[g.id]||0)].map(e).join(',')));
  const b=['','HISTORY','time,name,game,level,points'].concat(h.map(x=>[new Date(x.ts).toISOString(),x.name,x.game,x.lv,x.pts].map(e).join(',')));
  claude.use('downloads').then(d=>d?d.save({filename:'pintuverse-data.csv',data:a.concat(b).join('\n')}).then(()=>setMsg('Saved ✅')):setMsg('Download not available')).catch(()=>setMsg('Download cancelled or failed'))};
 return html`<div class="card"><h2>👑 Admin – All data</h2><div class="mute">Total players: ${rows.length} · Game records: ${h.length}</div>
 <p><button class="pri" onClick=${csv}>⬇ CSV download</button> ${msg}</p>
 <div class="scroll"><table><thead><tr><th>Player</th><th>Points</th><th>Plays</th><th></th></tr></thead><tbody>${rows.map(r=>html`<tr key=${r.id}><td>${r.name}</td><td>${r.total||0}</td><td>${r.plays||0}</td><td><button onClick=${()=>sure===r.id?(onDel(r.id),setSure(null)):setSure(r.id)}>${sure===r.id?'Sure?':'🗑'}</button></td></tr>`)}</tbody></table></div>
 <h3>Recent games</h3><div class="scroll"><table><tbody>${h.slice(0,30).map((x,i)=>html`<tr key=${i}><td>${new Date(x.ts).toLocaleString()}</td><td>${x.name}</td><td>${gname(x.game)}</td><td>${x.lv}</td><td>+${x.pts}</td></tr>`)}</tbody></table></div></div>`;
}
