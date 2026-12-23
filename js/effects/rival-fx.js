/* PintuVerse - GSAP effects (Rider Pro Rivals + menu buttons). GSAP na ho to kuch nahi badalta. */
(()=>{const G=window.gsap;if(!G)return;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const BTN='button.pri,nav button,.gbar button,.fsbox button';
const hover=(e,s)=>{const b=e.target.closest&&e.target.closest(BTN);if(!b||calm||b.contains(e.relatedTarget))return;
 G.to(b,{scale:s,duration:.25,ease:'back.out(3)',overwrite:true,clearProps:s===1?'transform':''})};
document.addEventListener('pointerover',e=>hover(e,1.07));
document.addEventListener('pointerout',e=>hover(e,1));
const el=(p,css,text)=>{const d=document.createElement('div');d.style.cssText=css;if(text)d.textContent=text;p.appendChild(d);return d};
const F='font:italic 900 1em Impact,"Arial Black",system-ui;color:#fff;text-shadow:0 3px 0 #000,0 0 24px #ffb020;';
function tick(box,cv,s){
 let f=box.__fx;
 if(!f){const root=el(box,'position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:4');f=box.__fx={root}}
 const n=s.cd>0?Math.max(1,Math.min(3,Math.ceil(s.cd-.4))):s.go>0?0:null;
 if(n!==null){
  if(n)f.done=0;
  if(!f.names){f.names=el(f.root,'position:absolute;left:10px;top:42%;display:grid;gap:4px;font-size:14px');
   const items=s.names.map(t=>el(f.names,F+'padding:3px 12px;background:rgba(8,10,30,.75);border-left:4px solid #ffd23f;justify-self:start',t));
   G.timeline({onComplete:()=>f.names.remove()}).from(items,{x:-220,opacity:0,duration:.35,stagger:.18,ease:'back.out(1.7)'}).to(items,{x:-220,opacity:0,duration:.25,stagger:.04},'+=1')}
  if(f.n!==n){f.n=n;const d=el(f.root,F+'position:absolute;left:0;right:0;top:32%;text-align:center;font-size:110px',n>0?String(n):'GO!');
   G.timeline({onComplete:()=>d.remove()}).from(d,{scale:calm?1:3,opacity:0,duration:.35,ease:'back.out(2)'}).to(d,{opacity:0,scale:.7,duration:.25},'+=.3')}
 }
 if(s.over&&!f.done){f.done=1;
  const wrap=el(f.root,'position:absolute;left:0;right:0;top:8%;display:flex;justify-content:center');
  const d=el(wrap,F+'font-size:28px;text-align:center;padding:14px 26px;border-radius:18px;border:3px solid #ffd23f;background:rgba(20,12,48,.94)',s.rank===1?'🏆 WINNER!':'🏁 Winner: '+(s.win||'Rival'));
  G.timeline({onComplete:()=>wrap.remove()}).from(d,{y:-200,duration:.9,ease:'bounce.out'}).to(d,{opacity:0,duration:.4},'+=2.2')}
 /* tez speed par halka shake */
 const k=!calm&&s.cd<=0&&!s.over&&s.v>.85?Math.min(1,(s.v-.85)/.3):0;
 if(k){f.sh=1;G.set(cv,{x:(Math.random()-.5)*4*k,y:(Math.random()-.5)*3*k,scale:1.012})}
 else if(f.sh){f.sh=0;G.set(cv,{clearProps:'transform'})}
}
window.RVFX={tick};
})();
