/* PintuVerse - Core: framework bindings, game catalog and levels */
/* ---------- 1. Framework bindings, catalog and game helpers ---------- */
const {useState,useEffect,useRef}=React;
const html=htm.bind(React.createElement);

const GAMES=[
 {id:'ludo',name:'Ludo Star',ic:'🎲',top:1,d:'Classic dice game: 2-3 players or vs computer'},
 {id:'snake',top:1,name:'Snake Rush',ic:'🐍',d:'Guide the black cobra across the grass, eat apples, pass through walls, avoid your tail'},
 {id:'moto',name:'Moto Rider Pro',ic:'',top:1,d:'Highway bike racing: hold to speed up, tilt to steer, dodge traffic'},
 {id:'memory',top:1,name:'Cricket Stars Memory',ic:'',d:'PRO night match: flip cards and pair the cricket stars'},
 {id:'math',name:'Math Blitz',ic:'➕',d:'Solve as many sums as you can in 45 seconds'},
 {id:'ttt',name:'Tic-Tac-Toe',ic:'❌',d:'5 rounds against the CPU, win to score'},
 {id:'guess',name:'Number Detective',ic:'🔍',d:'Find the hidden number in few attempts'},
 {id:'rival',name:'Rider Pro Rivals',ic:'🏁',top:1,d:'Grand Prix vs 5-11 rivals: dodge obstacles, fire missiles, hit speed pads, side-crash rivals (you crash too), burn nitro; every lap gets harder'},
 {id:'flappy',name:'Sky Flap',ic:'🐤',d:'Fly the bird through the pipes'},
 {id:'stroop',name:'Color Trick',ic:'🎨',d:'Does the word match its color?'},
 {id:'breakout',name:'Brick Breaker',ic:'🧱',d:'6 levels, power-ups, combos & lives'},
 {id:'g2048',name:'2048 Merge',ic:'🔢',d:'Slide and merge tiles to build the biggest number'},
 {id:'chess',name:'Chess',ic:'♛',d:'Legend chess: beat the computer or play a friend'},
 {id:'mines',name:'Minesweeper',ic:'💣',d:'Clear the field without hitting a mine'},
 {id:'fruit',name:'Fruit Slash',ic:'🍉',d:'Swipe or use arrow keys to slice fruits, dodge the bombs'}];
const LV={easy:{l:'Easy 😊',m:1},medium:{l:'Medium 😎',m:2},hard:{l:'Hard 🔥',m:3},legend:{l:'Legend 👑',m:4}};
const gname=id=>GAMES.find(g=>g.id===id)?.name||id;
