/* PintuVerse - Feature: daily rewards and spin wheel */
const SPIN_PR=[{c:10,w:22},{c:150,w:3},{c:25,w:24},{c:100,w:8},{xp:40,w:10},{c:300,w:1},{c:50,w:20},{c:75,w:12}],SPIN_COL=['#7c3aed','#ec4899','#f59e0b','#10b981','#3b82f6','#ef4444','#14b8a6','#a855f7'];
function Rewards({me,claim,persist,setToast}){
 const[now,setNow]=useState(Date.now()),[rot,setRot]=useState(0),[busy,setBusy]=useState(false),[won,setWon]=useState(null);
 useEffect(()=>{const t=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(t)},[]);
 const k=new Date(now).toISOString().slice(0,10),y=new Date(now-864e5).toISOString().slice(0,10),claimed=me.lastClaim===k,alive=claimed||me.lastClaim===y,cur=alive?(me.streak||0):0;
 const nxt=claimed?cur:cur+1,today=claimed?0:Math.min(nxt,7),doneTo=claimed?Math.min(cur,7):Math.min(nxt,7)-1,amt=d=>50+d*10,spun=me.lastSpin===k;
 const d0=new Date(now),ms=Math.max(0,Date.UTC(d0.getUTCFullYear(),d0.getUTCMonth(),d0.getUTCDate()+1)-now),pad=n=>String(n).padStart(2,'0'),cd=pad(ms/36e5|0)+':'+pad(ms%36e5/6e4|0)+':'+pad(ms%6e4/1e3|0);
 const lab=p=>p.c?String(p.c):'+'+p.xp,sub=p=>p.c?'COINS':'XP';
 const qs=questsFor(me),claimQ=x=>{if(!x.done||x.claimed)return;const b=qBase(me.q),all=qs.every(z=>z.id===x.id||z.claimed),bonus=all?50:0;persist({...me,coins:(me.coins||0)+x.r+bonus,q:{...b,claimed:[...(b.claimed||[]),x.id]}});setToast('🎯 +'+(x.r+bonus)+' coins'+(bonus?' · all quests bonus!':''))};
 const spin=()=>{if(busy||spun)return;let r=Math.random()*100,i=0;for(;i<SPIN_PR.length-1;i++){r-=SPIN_PR[i].w;if(r<0)break}
  const pr=SPIN_PR[i],nr=rot+1800+((((-i*45-rot)%360)+360)%360)+(Math.random()*24-12);
  setBusy(true);setWon(null);setRot(nr);persist({...me,coins:(me.coins||0)+(pr.c||0),xp:(me.xp||0)+(pr.xp||0),lastSpin:k});
  setTimeout(()=>{setBusy(false);setWon(pr);setToast(pr.c?'🎡 You won '+pr.c+' coins!':'🎡 You won +'+pr.xp+' XP!')},4700)};
 const C=150,R=140,pt=(a,r)=>{const t=a*Math.PI/180;return[C+r*Math.sin(t),C-r*Math.cos(t)]},f=n=>n.toFixed(2);
 const path=i=>{const[x0,y0]=pt(i*45-22.5,R),[x1,y1]=pt(i*45+22.5,R);return'M'+C+','+C+' L'+f(x0)+','+f(y0)+' A'+R+','+R+' 0 0 1 '+f(x1)+','+f(y1)+' Z'};
 return html`<div class="rw">
  <div class="rw-hero"><div><h2>Rewards</h2><p>Claim your daily reward and spin the lucky wheel</p></div><div class="rw-bal"><span>Your coins</span><b><i class="coin"></i><${LbNum} v=${me.coins||0}/></b></div></div>
  <div class="rw-grid">
   <section class="rw-card"><div class="rw-ch"><h3>Daily Reward</h3><span class="rw-fire">🔥 ${cur} day${cur===1?'':'s'} streak</span></div>
    <div class="rw-days">${[1,2,3,4,5,6,7].map(d=>html`<div key=${d} class=${'rw-d'+(d<=doneTo?' done':'')+(d===today?' today':'')+(d===7?' big':'')}><small>Day ${d}</small><em>${d<=doneTo?'✓':d===7?'🎁':'🪙'}</em><b>+${amt(d)}</b></div>`)}</div>
    <button class="pri rw-cta" disabled=${claimed} onClick=${claim}>${claimed?'Claimed · next in '+cd:'Claim +'+amt(today)+' coins'}</button>
    <p class="rw-hint">${alive||!me.lastClaim?'Come back every day to keep your streak. Day 7 and beyond pays the maximum '+amt(7)+' coins.':'Your streak was reset. Claim today to start a new one.'}</p></section>
   <section class="rw-card"><div class="rw-ch"><h3>Lucky Spin</h3><span class="rw-fire">${spun?'Next spin in '+cd:'1 free spin today'}</span></div>
    <div class="rw-ww"><div class="rw-ptr"></div>
     <div class="rw-wheel" style=${{transform:'rotate('+rot+'deg)',transition:busy?'transform 4.6s cubic-bezier(.12,.72,.1,1)':'none'}}>
      <svg viewBox="0 0 300 300" role="img" aria-label="Lucky spin wheel"><circle cx="150" cy="150" r="149" fill="#1b1030" stroke="#ffb800" strokeWidth="2"/>
       ${SPIN_PR.map((pr,i)=>html`<g key=${i}><path d=${path(i)} fill=${SPIN_COL[i]} stroke="rgba(255,255,255,.35)" strokeWidth="1.5"/><g transform=${'rotate('+i*45+' 150 150)'}><text x="150" y="62" textAnchor="middle" fontSize="26" fontWeight="900" fill="#fff" stroke="rgba(0,0,0,.35)" strokeWidth=".8">${lab(pr)}</text><text x="150" y="80" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="rgba(255,255,255,.85)" letterSpacing="1.2">${sub(pr)}</text></g></g>`)}
       ${Array.from({length:16},(_,i)=>{const[a,b]=pt(i*22.5,144);return html`<circle key=${'l'+i} cx=${a} cy=${b} r="2.4" fill="#ffe27a"/>`})}
      </svg></div>
     <button class="rw-hub" disabled=${busy||spun} onClick=${spin} aria-label="Spin the wheel">${busy?'…':spun?'✓':'SPIN'}</button></div>
    <div class="rw-res" aria-live="polite">${won?html`<span class="rw-won">🎉 You won <b>${won.c?won.c+' coins':'+'+won.xp+' XP'}</b></span>`:spun&&!busy?html`<span class="mute">You already spun today. Come back tomorrow!</span>`:html`<span class="mute">Prizes: 10 to 300 coins or bonus XP</span>`}</div></section>
  </div>
  <section class="rw-card rw-q"><div class="rw-ch"><h3>Daily Quests</h3><span class="rw-fire">${qs.filter(z=>z.claimed).length}/${qs.length} claimed · all done bonus +50</span></div>
   <div class="qs">${qs.map(x=>html`<div key=${x.id} class=${'qs-r'+(x.done?' done':'')+(x.claimed?' got':'')}><div class="qs-m"><b>${x.t}</b><div class="qs-b"><i style=${{width:(x.val/x.goal*100)+'%'}}></i></div><small>${x.val.toLocaleString()} / ${x.goal.toLocaleString()}</small></div><button class=${x.done&&!x.claimed?'pri':''} disabled=${!x.done||x.claimed} onClick=${()=>claimQ(x)}>${x.claimed?'✓ Claimed':x.done?'Claim +'+x.r:'+'+x.r+' 🪙'}</button></div>`)}</div></section>
  <section class="rw-card"><h3>Ways to earn coins</h3><div class="rw-earn"><div><b>🎮 Play games</b><span>+1 coin for every 10 points</span></div><div><b>⚔️ Daily Challenge</b><span>+100 coins for a win</span></div><div><b>🔥 Daily reward</b><span>60 to 120 coins, grows with your streak</span></div><div><b>🎡 Lucky spin</b><span>Up to 300 coins every day</span></div></div></section>
 </div>`}
