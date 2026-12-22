/* PintuVerse - Service: Firebase configuration and helpers */
/* ===== DATABASE (Firebase) – paste your Firebase web config below. Leave null to run offline/local. ===== */
const PV_CONFIG={firebase:null,/* e.g. {apiKey:"...",authDomain:"...",projectId:"...",appId:"..."} */ownerName:'Pintu Kumar'};
const PVDB={ready:false,db:null,auth:null,pending:''};
const pvLoad=u=>new Promise((r,j)=>{const e=document.createElement('script');e.src=u;e.onload=r;e.onerror=j;document.head.appendChild(e)});
async function pvInit(){const c=PV_CONFIG.firebase;if(!c||!c.apiKey)return false;try{if(!window.firebase)for(const n of['app','auth','firestore'])await pvLoad('https://www.gstatic.com/firebasejs/10.12.2/firebase-'+n+'-compat.js');if(!firebase.apps.length)firebase.initializeApp(c);PVDB.auth=firebase.auth();PVDB.db=firebase.firestore();PVDB.ready=true;return true}catch(e){console.error('Firebase failed, using local mode',e);return false}}
async function pvEmail(n){const t=n.trim().toLowerCase();let h;try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('pv:'+t));h=[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){h=pinHash(t,'a')+pinHash(t,'b')}return h.slice(0,40)+'@pintuverse.app'}
const pvPw=pw=>'pv-'+pw+'-k9';
PVDB.go=async(kind,n,pin)=>{const em=await pvEmail(n),pw=pvPw(pin);if(kind==='create'){const c=await PVDB.auth.createUserWithEmailAndPassword(em,pw);await c.user.updateProfile({displayName:n.trim()})}else await PVDB.auth.signInWithEmailAndPassword(em,pw)};
