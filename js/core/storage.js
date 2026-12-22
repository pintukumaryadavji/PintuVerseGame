/* PintuVerse - Core: local storage and shared constants */
/* ---------- Data layer (shared db when available, else local) ---------- */
let LSK='pv_me';
const lsGet=()=>{try{return JSON.parse(localStorage.getItem(LSK)||'null')}catch(e){return null}};
const lsSet=o=>{try{localStorage.setItem(LSK,JSON.stringify(o))}catch(e){}};

const AV=['🦊','🐼','🐯','🦁','🐲','🤖','👾','🥷','🧙','🦄','🐺','🦅'];
const BN=['linear-gradient(120deg,#6c3cf0,#e0287a)','linear-gradient(120deg,#0ea5e9,#2ee59d)','linear-gradient(120deg,#f59e0b,#ef4444)','linear-gradient(120deg,#111827,#6b21a8)','linear-gradient(120deg,#14b8a6,#3b82f6)','linear-gradient(120deg,#ec4899,#f97316)'];
const CH_T={moto:250,snake:80,memory:100,math:120,ttt:60,guess:50,rival:120,flappy:80,stroop:80,breakout:150,g2048:40,wordle:60,mines:60,ludo:40,fruit:100};
const today=()=>new Date().toISOString().slice(0,10);
const dayGame=()=>GAMES[Math.floor(Date.now()/864e5)%GAMES.length];
