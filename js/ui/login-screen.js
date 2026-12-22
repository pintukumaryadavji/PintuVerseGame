/* PintuVerse - UI: login screen */
function LoginScreen({nm,setNm,doLogin,rows,remote}){
 const[xm]=useState(xmasInfo),[pin,setPin]=useState(''),[cap,setCap]=useState(''),[code,setCode]=useState(mkCap),[err,setErr]=useState(''),[fl,setFl]=useState({n:0,until:0}),cv=useRef(null);
 useEffect(()=>{if(cv.current)drawCap(cv.current,code)},[code]);
 const refresh=()=>{setCode(mkCap());setCap('')},fail=m=>{setErr(m);refresh()};
 const submit=kind=>{
  const n=nm.trim(),now=Date.now();
  if(now<fl.until)return setErr('Too many wrong attempts. Please wait '+Math.ceil((fl.until-now)/1000)+' seconds.');
  if(!n)return fail('Please enter your name.');
  if(kind==='create'){
   if(n.length<3)return fail('Name must be at least 3 characters.');
   if(!/^[\p{L}\p{N} _.\-]+$/u.test(n))return fail('Use only letters, numbers, spaces and _ . -');
   if(/^guest/i.test(n))return fail('Names starting with "Guest" are reserved. Please choose another name.');
  }
  if(!/^\d{4}$/.test(pin))return fail('PIN must be exactly 4 digits.');
  if(cap.trim().toUpperCase()!==code)return fail('Captcha is wrong. Please try the new one.');
  if(remote){PVDB.pending=n;PVDB.go(kind,n,pin).catch(e=>{const c=e.code||'';if(c==='auth/email-already-in-use')return fail('This name is already taken. Please choose another name.');if(/invalid-credential|wrong-password|user-not-found|invalid-login/.test(c)){const k=fl.n+1;setFl(k>=5?{n:0,until:Date.now()+30000}:{n:k,until:0});return fail(k>=5?'Too many wrong attempts. Please wait 30 seconds.':'Wrong name or PIN.')}if(c==='auth/too-many-requests')return fail('Too many tries. Please wait a few minutes.');if(c==='auth/operation-not-allowed')return fail('Turn on Email/Password sign-in in your Firebase project.');fail(e.message||'Login failed')});return}
  const exist=findAcct(n);
  if(kind==='create'){
   if(exist||rows.some(r=>(r.name||'').toLowerCase()===n.toLowerCase()))return fail('This name is already taken. Please choose another name.');
   try{localStorage.setItem(PIN_K(n),pinHash(n,pin))}catch(e){}
   return doLogin(n,'create');
  }
  if(!exist)return fail('No account found with this name. Tap Create Account to make one.');
  let st=null;try{st=localStorage.getItem(PIN_K(exist))}catch(e){}
  if(st&&st!==pinHash(exist,pin)){const c=fl.n+1;setFl(c>=5?{n:0,until:Date.now()+30000}:{n:c,until:0});return fail(c>=5?'Too many wrong attempts. Please wait 30 seconds.':'Wrong name or PIN.')}
  if(!st){try{localStorage.setItem(PIN_K(exist),pinHash(exist,pin))}catch(e){}}
  setFl({n:0,until:0});doLogin(exist,'login')};
 const enter=e=>{if(e.key==='Enter')submit('login')};
 return html`<div class=${'lgx'+(xm?' xm':'')}>${xm?html`<${XDecor}/>`:html`<${Candy}/>`}<div class="lgbox"><div class="lgmas">${xm?'🎄🎮🎅':'🎮'}</div><div class="logo">${xm?[...'PintuVerse'].map((c,i)=>html`<span key=${i} style=${{color:XC[i]}}>${c}</span>`):'PintuVerse'}<br/><small>${xm?'🎄 PINTU KUMAR GAMING HUB 🎄':'🍭 PINTU KUMAR GAMING HUB 🍭'}</small></div>${xm&&html`<div class="xbn">🎅 ${xm.msg} 🎄</div>`}
  <p class="lgh">Enter Your Name</p>
  <input class="lgin" type="text" value=${nm} onChange=${e=>{setNm(e.target.value);setErr('')}} onKeyDown=${enter} placeholder="Enter Your Name" maxLength="24" autoComplete="off"/>
  <input class="lgin" type="password" inputMode="numeric" pattern="[0-9]*" value=${pin} onChange=${e=>{setPin(e.target.value.replace(/\D/g,'').slice(0,4));setErr('')}} onKeyDown=${enter} placeholder="4-digit PIN" maxLength="4" autoComplete="off" aria-label="4-digit PIN"/>
  <div class="lgcapr"><canvas class="lgcap" ref=${cv} role="img" aria-label="Captcha image"></canvas><button type="button" class="lgrf" onClick=${refresh} aria-label="Get a new captcha" title="New captcha">↻</button></div>
  <input class="lgin" type="text" value=${cap} onChange=${e=>{setCap(e.target.value.slice(0,5));setErr('')}} onKeyDown=${enter} placeholder="Type the characters above" maxLength="5" autoCapitalize="characters" autoComplete="off" aria-label="Captcha"/>
  ${err&&html`<p class="lgerr" role="alert">${err}</p>`}
  <button type="button" class="pri lgb" onClick=${()=>submit('login')}>Login</button>
  <button type="button" class="pri lgb alt" onClick=${()=>submit('create')}>Create Account</button>
  <button type="button" class="lgb ghost" onClick=${()=>doLogin('','guest')}>Play as Guest</button>
  <p class="lghint">New here? Pick a name nobody has used, set a 4-digit PIN and tap Create Account. Older accounts: enter a new PIN once and it will be saved.</p></div></div>`}
