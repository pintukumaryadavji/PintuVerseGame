/* PintuVerse - UI: today strip */
function TodayStrip({me,go}){
 const k=qDay(),y=new Date(Date.now()-864e5).toISOString().slice(0,10),claimed=me.lastClaim===k,amt=50+Math.min((me.lastClaim===y?(me.streak||0):0)+1,7)*10,qs=questsFor(me),dn=qs.filter(x=>x.done).length,cl=qs.filter(x=>x.claimed).length,rdy=qs.filter(x=>x.done&&!x.claimed).length;
 const items=[['🔥','Daily Reward',claimed?'Claimed today ✓':'Claim +'+amt+' coins',!claimed],['🎡','Lucky Spin',me.lastSpin===k?'Spun today ✓':'1 free spin ready',me.lastSpin!==k],['🎯','Daily Quests',rdy?rdy+' ready to claim':cl===qs.length?'All done ✓':dn+'/'+qs.length+' completed',rdy>0]];
 return html`<div class="td">${items.map(([ic,t,sub,on])=>html`<button key=${t} class=${'td-c'+(on?' on':'')} onClick=${()=>go('rewards')}><span class="td-i">${ic}</span><span class="td-t"><b>${t}</b><small>${sub}</small></span>${on&&html`<i class="td-dot"></i>`}</button>`)}</div>`}
