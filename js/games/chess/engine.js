/* PintuVerse - Chess rules + computer player (self-contained so it can run in a Worker) */
function CHESS_ENGINE(){
 const N=[[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]],D=[[1,1],[1,-1],[-1,1],[-1,-1]],S=[[1,0],[-1,0],[0,1],[0,-1]],K=D.concat(S);
 const white=p=>p===p.toUpperCase(),on=(x,y)=>x>=0&&y>=0&&x<8&&y<8;
 const start=()=>({b:['r','n','b','q','k','b','n','r',...Array(8).fill('p'),...Array(32).fill(''),...Array(8).fill('P'),'R','N','B','Q','K','B','N','R'],w:true,c:'KQkq',ep:-1,h:0});
 function attacked(b,i,by){const x=i%8,y=i>>3,is=(X,Y,t)=>{if(!on(X,Y))return false;const p=b[Y*8+X];return p!==''&&white(p)===by&&t.includes(p.toLowerCase())};
  const py=y+(by?1:-1);if(is(x-1,py,'p')||is(x+1,py,'p'))return true;
  if(N.some(d=>is(x+d[0],y+d[1],'n'))||K.some(d=>is(x+d[0],y+d[1],'k')))return true;
  for(const[dirs,t]of[[D,'bq'],[S,'rq']])for(const[dx,dy]of dirs){let X=x+dx,Y=y+dy;while(on(X,Y)){if(b[Y*8+X]){if(is(X,Y,t))return true;break}X+=dx;Y+=dy}}
  return false}
 const inCheck=(s,w=s.w)=>attacked(s.b,s.b.indexOf(w?'K':'k'),!w);
 function pseudo(s){const b=s.b,o=[];
  for(let i=0;i<64;i++){const p=b[i];if(!p||white(p)!==s.w)continue;const t=p.toLowerCase(),x=i%8,y=i>>3,add=(to,f)=>o.push({f:i,t:to,p,x:b[to],...f});
   if(t==='p'){const d=s.w?-1:1,ny=y+d,last=ny===0||ny===7;
    if(!b[ny*8+x]){add(ny*8+x,{pr:last});if(y===(s.w?6:1)&&!b[(y+2*d)*8+x])add((y+2*d)*8+x,{dbl:1})}
    for(const dx of[-1,1]){if(!on(x+dx,ny))continue;const to=ny*8+x+dx;if(b[to]&&white(b[to])!==s.w)add(to,{pr:last});else if(to===s.ep)add(to,{ep:1,x:s.w?'p':'P'})}
    continue}
   const slide=t==='b'||t==='r'||t==='q';
   for(const[dx,dy]of(t==='n'?N:t==='b'?D:t==='r'?S:K)){let X=x+dx,Y=y+dy;while(on(X,Y)){const q=b[Y*8+X];if(!q||white(q)!==s.w)add(Y*8+X);if(q||!slide)break;X+=dx;Y+=dy}}
   if(t==='k'&&i===(s.w?60:4)){const R=s.w?'R':'r',e=!s.w,free=a=>a.every(j=>!b[j]),safe=a=>a.every(j=>!attacked(b,j,e));
    if(s.c.includes(s.w?'K':'k')&&b[i+3]===R&&free([i+1,i+2])&&safe([i,i+1,i+2]))add(i+2,{cs:1});
    if(s.c.includes(s.w?'Q':'q')&&b[i-4]===R&&free([i-1,i-2,i-3])&&safe([i,i-1,i-2]))add(i-2,{cs:2})}}
  return o}
 function make(s,m){const b=s.b.slice();b[m.t]=m.pr?(s.w?'Q':'q'):m.p;b[m.f]='';
  if(m.ep)b[m.t+(s.w?8:-8)]='';
  if(m.cs){const a=m.cs===1?m.f+3:m.f-4,z=m.cs===1?m.f+1:m.f-1;b[z]=b[a];b[a]=''}
  let c=s.c;for(const[sq,r]of[[60,'KQ'],[4,'kq'],[63,'K'],[56,'Q'],[7,'k'],[0,'q']])if(m.f===sq||m.t===sq)for(const ch of r)c=c.replace(ch,'');
  return{b,w:!s.w,c,ep:m.dbl?(m.f+m.t)/2:-1,h:m.x||m.p.toLowerCase()==='p'?0:s.h+1}}
 const legal=s=>pseudo(s).filter(m=>!inCheck(make(s,m),s.w));
 /* ---- computer ---- */
 const V={p:100,n:320,b:330,r:500,q:900,k:0};
 function evaluate(s){let v=0;for(let i=0;i<64;i++){const p=s.b[i];if(!p)continue;const t=p.toLowerCase(),w=white(p),x=i%8,y=i>>3,c=7-Math.abs(x-3.5)-Math.abs(y-3.5),adv=w?6-y:y-1;
   const pos=t==='p'?adv*8+(x>2&&x<5?adv*4:0):t==='n'?c*9:t==='b'?c*5:t==='k'?-c*6:c*2;v+=(w?1:-1)*(V[t]+pos)}
  return s.w?v:-v}
 const order=a=>a.sort((m,n)=>(n.x?10*V[n.x.toLowerCase()]-V[n.p.toLowerCase()]:0)-(m.x?10*V[m.x.toLowerCase()]-V[m.p.toLowerCase()]:0));
 let end=0;
 function search(s,d,a,z,ply){if(Date.now()>end)throw 0;
  if(d<=0){const v=evaluate(s);if(v>=z||d<-3)return v;if(v>a)a=v;
   for(const m of order(pseudo(s).filter(m=>m.x))){const n=make(s,m);if(inCheck(n,s.w))continue;const r=-search(n,d-1,-z,-a,ply+1);if(r>=z)return r;if(r>a)a=r}return a}
  let any=false;for(const m of order(pseudo(s))){const n=make(s,m);if(inCheck(n,s.w))continue;any=true;const r=-search(n,d-1,-z,-a,ply+1);if(r>=z)return r;if(r>a)a=r}
  return any?a:inCheck(s)?-1e5+ply:0}
 function best(s,lv){let list=order(legal(s));if(!list.length)return null;
  if(lv==='easy'&&Math.random()<.45)return list[Math.random()*list.length|0];
  const max={easy:1,medium:2,hard:5}[lv];let pick=list[0];end=Date.now()+(lv==='hard'?1800:3000);
  try{for(let d=1;d<=max;d++){let a=-1e9,top=pick;for(const m of list){const r=-search(make(s,m),d-1,-1e9,-a,1)+(lv==='hard'?0:Math.random()*12);if(r>a){a=r;top=m}}
    pick=top;list=[top,...list.filter(m=>m!==top)]}}catch(e){if(e!==0)throw e}
  return pick}
 return{start,legal,make,inCheck,best,white}}
