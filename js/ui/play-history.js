/* PintuVerse - UI: Play History (play time is saved on this device) */
const PH={
 key:n=>'pv_hist_'+(n||'Guest'),
 day:(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),
 load(n){const e={days:{},plays:{},hours:{},longest:0};try{return Object.assign(e,JSON.parse(localStorage.getItem(PH.key(n))))}catch(x){return e}},
 /* one second of real play; sec = length of the current session */
 tick(n,id,sec){const h=PH.load(n),d=PH.day(),hr=new Date().getHours();
  (h.days[d]=h.days[d]||{})[id]=(h.days[d][id]||0)+1;h.hours[hr]=(h.hours[hr]||0)+1;
  if(sec===1)h.plays[d]=(h.plays[d]||0)+1;if(sec>h.longest)h.longest=sec;
  try{localStorage.setItem(PH.key(n),JSON.stringify(h))}catch(x){}}};
const PH_CATS=[['Puzzle',['memory','g2048','mines'],'#38d6ff'],['Board',['chess','ludo','ttt'],'#ff8a3d'],['Brain',['math','guess','stroop'],'#9d6bff'],['Racing',['moto','rival'],'#ff3fa4'],['Arcade',['snake','flappy','breakout','fruit'],'#4ee27a']];
const PH_CSS=`.phx{max-width:900px;margin:0 auto;padding:12px;color:#fff;display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))}
.phx .w{grid-column:1/-1}.phx h2{margin:0;font:700 26px Cinzel,serif;color:#ffd97a;text-align:center}
.phc{background:linear-gradient(160deg,#171b2e,#0a0c17);border:1px solid #ffffff1f;border-radius:22px;padding:16px;box-shadow:0 12px 30px #0008}
.phc.phtop{border:2px solid #56c8ff;box-shadow:0 0 26px #38b6ff55}.phc h3{margin:0 0 8px;font-size:15px;color:#cfd6ea}
.phbig{font:800 44px/1.1 system-ui;color:#48d8ff}.phc small{color:#9aa4c0}
.phtabs{display:flex;gap:8px;justify-content:center}.phx button{border-radius:20px;border:1px solid #ffffff33;background:#111528;color:#fff;padding:8px 16px;font-weight:700}.phx button.on{background:linear-gradient(90deg,#38d6ff,#9d6bff);color:#08101f}
.phbars{display:flex;gap:6px;align-items:flex-end;height:150px}.phbars div{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;height:100%;font-size:11px;color:#9aa4c0;gap:3px}
.phbars i{width:12px;min-height:6px;border-radius:8px;background:linear-gradient(#48e0ff,#2f6bff);box-shadow:0 0 10px #38d6ff88}.phbars.p i{background:linear-gradient(#c28bff,#6b3bd6);box-shadow:0 0 10px #9d6bff88}
.phdo{display:flex;align-items:center;gap:18px;flex-wrap:wrap}.phring{width:130px;height:130px;border-radius:50%;display:grid;place-items:center}.phring span{width:88px;height:88px;border-radius:50%;background:#0f1222;display:grid;place-items:center;font-weight:800}
.phleg div{font-size:13px;margin:3px 0}.phleg b{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:7px}
.phg{margin:10px 0}.phg p{display:flex;justify-content:space-between;margin:0 0 4px;font-size:14px}.phg s{display:block;height:9px;border-radius:6px;background:#ffffff14;text-decoration:none}.phg s i{display:block;height:100%;border-radius:6px}`;
function PlayHistory({name}){
 const[h,setH]=useState(()=>PH.load(name)),[range,setRange]=useState(7),[ask,setAsk]=useState(false);
 const fmt=s=>s<60?s+'s':s<3600?Math.floor(s/60)+'m '+(s%60)+'s':Math.floor(s/3600)+'h '+Math.floor(s%3600/60)+'m';
 const back=i=>{const d=new Date();d.setDate(d.getDate()-i);return d};
 const total=d=>Object.values(h.days[d]||{}).reduce((a,b)=>a+b,0);
 const keys=range?Array.from({length:range},(_,i)=>PH.day(back(i))):Object.keys(h.days);
 const per={};keys.forEach(d=>Object.entries(h.days[d]||{}).forEach(([g,s])=>per[g]=(per[g]||0)+s));
 const list=Object.entries(per).sort((a,b)=>b[1]-a[1]),sum=list.reduce((a,x)=>a+x[1],0),plays=keys.reduce((a,d)=>a+(h.plays[d]||0),0);
 const cats=PH_CATS.map(([n,ids,c])=>({n,c,s:ids.reduce((a,i)=>a+(per[i]||0),0)})).filter(x=>x.s).sort((a,b)=>b.s-a.s);
 let at=0;const ring=cats.length?'conic-gradient('+cats.map(x=>{const a=at;at+=x.s/sum*100;return x.c+' '+a+'% '+at+'%'}).join()+')':'#222842';
 const week=Array.from({length:7},(_,i)=>back(6-i)).map(d=>({l:d.toLocaleDateString('en',{weekday:'short'}),t:total(PH.day(d)),p:h.plays[PH.day(d)]||0}));
 const chart=(k,f,cls)=>{const m=Math.max(1,...week.map(x=>x[k]));return html`<div class=${'phbars '+cls}>${week.map((x,i)=>html`<div key=${i}><i style=${{height:x[k]/m*68+'%'}}></i><span>${x[k]?f(x[k]):'0'}</span><span>${x.l}</span></div>`)}</div>`};
 let best=0,run=0,prev=null;Object.keys(h.days).sort().forEach(d=>{const t=new Date(d+'T12:00');run=prev&&Math.round((t-prev)/864e5)===1?run+1:1;prev=t;best=Math.max(best,run)});
 const top=Object.entries(h.hours).sort((a,b)=>b[1]-a[1])[0],hr=top?+top[0]:-1,when=hr<0?'--':hr<5?'Late night':hr<12?'Morning':hr<17?'Afternoon':hr<21?'Evening':'Night';
 const color=g=>(PH_CATS.find(c=>c[1].includes(g))||[0,0,'#888'])[2];
 const tile=(t,v)=>html`<div class="phc"><h3>${t}</h3><div class="phbig" style=${{fontSize:28}}>${v}</div></div>`;
 return html`<div class="phx"><style>${PH_CSS}</style><h2 class="w">Play History</h2>
 <div class="phtabs w">${[[7,'7 days'],[30,'30 days'],[0,'All time']].map(([r,l])=>html`<button key=${r} class=${range===r?'on':''} onClick=${()=>setRange(r)}>${l}</button>`)}</div>
 <div class="phc phtop w"><h3>Play time</h3><div class="phbig">${fmt(sum)}</div><small>${plays} games played · ${list.length} different games</small></div>
 ${!Object.keys(h.days).length&&html`<div class="phc w">No play time yet. Play any game and it will show up here.</div>`}
 <div class="phc"><h3>Play time, last 7 days</h3>${chart('t',s=>s<60?s+'s':Math.round(s/60)+'m','')}</div>
 <div class="phc"><h3>Games played, last 7 days</h3>${chart('p',v=>v,'p')}</div>
 <div class="phc"><h3>Most played category</h3><div class="phdo"><div class="phring" style=${{background:ring}}><span>${cats[0]?.n||'--'}</span></div><div class="phleg">${cats.map(x=>html`<div key=${x.n}><b style=${{background:x.c}}></b>${x.n} ${Math.round(x.s/sum*100)}%</div>`)}</div></div></div>
 <div class="phc"><h3>Time per game</h3>${list.length?list.map(([g,s])=>html`<div class="phg" key=${g}><p><span>${gname(g)}</span><span>${fmt(s)}</span></p><s><i style=${{width:s/list[0][1]*100+'%',background:color(g)}}></i></s></div>`):html`<small>Nothing in this period.</small>`}</div>
 ${tile('Longest streak',best+(best===1?' day':' days'))}${tile('Most play time in one day',fmt(Math.max(0,...Object.keys(h.days).map(total))))}${tile('Longest play session',fmt(h.longest))}${tile('Favourite time of day',when)}
 <div class="w" style=${{textAlign:'center'}}><button onClick=${()=>{if(!ask)return setAsk(true);try{localStorage.removeItem(PH.key(name))}catch(e){}setH(PH.load(name));setAsk(false)}}>${ask?'Tap again to delete all history':'Clear history'}</button></div></div>`}
