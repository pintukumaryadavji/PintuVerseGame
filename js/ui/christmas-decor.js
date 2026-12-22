/* PintuVerse - UI: Christmas and candy decorations */
const CANDY=[['🍭', 6, 40, -2, 13], ['🍬', 18, 28, -6, 11], ['🍩', 30, 36, -9, 15], ['🧁', 44, 32, -4, 12], ['🍓', 56, 26, -11, 10], ['⭐', 68, 24, -7, 14], ['💖', 80, 34, -3, 9], ['🍪', 90, 30, -12, 16], ['🍒', 12, 24, -13, 12], ['🎀', 36, 26, -1, 17], ['🍰', 62, 34, -8, 13], ['✨', 50, 22, -5, 9], ['🍡', 76, 28, -10, 15], ['🧸', 24, 36, -14, 18]];
const Candy=()=>html`<div class="cdy" aria-hidden="true">${CANDY.map((c,i)=>html`<i key=${i} style=${{left:c[1]+'%',fontSize:c[2]+'px',animationDelay:c[3]+'s',animationDuration:c[4]+'s'}}>${c[0]}</i>`)}</div>`;
function xmasInfo(){const d=new Date(),m=d.getMonth(),n=d.getDate();if(m===11){if(n<25){const k=25-n;return{msg:k===1?'Christmas Eve! 1 day to go':k+' days to Christmas'}}if(n===25)return{msg:'Merry Christmas! 🎉'};return{msg:'Happy Holidays! ✨'}}if(m===0&&n<=5)return{msg:'Happy New Year! 🎆'};return null}
const XC=['#e8334a','#ff5fa8','#e8334a','#ff5fa8','#e8334a','#1f9d63','#3fcf9e','#1f9d63','#3fcf9e','#1f9d63'],BULB=['#ff4d6d','#ffd23f','#3fcf9e','#4aa8ff','#ff9ad0'],XCANDY=[['🍭',8,36,-2,15],['🎁',22,30,-7,13],['🍬',38,26,-4,17],['🔔',52,28,-10,14],['🍪',66,30,-6,16],['🧦',80,28,-12,18],['🍩',92,32,-9,15],['⭐',46,22,-1,12]];
function XDecor(){return html`<div class="xdec" aria-hidden="true">
  <div class="cdy">${XCANDY.map((c,i)=>html`<i key=${i} style=${{left:c[1]+'%',fontSize:c[2]+'px',animationDelay:c[3]+'s',animationDuration:c[4]+'s'}}>${c[0]}</i>`)}</div>
  <div class="snw">${Array.from({length:28},(_,i)=>html`<i key=${i} class=${i%3?'dot':'fl'} style=${{left:((i*37)%100)+'%','--s':(i%3?5+(i*7)%7:14+(i*5)%12)+'px','--t':(9+(i*5)%9)+'s','--d':-((i*3)%13)+'s','--x':((i%2?1:-1)*(20+(i*11)%50))+'px'}}>${i%3?'':'❄'}</i>`)}</div>
  <div class="gar">${Array.from({length:16},(_,i)=>html`<i key=${i} style=${{left:(1+i*6.2)+'%',top:(i%2?14:4)+'px',color:BULB[i%5],animationDelay:(i%5)*.35+'s'}}></i>`)}</div>
  <div class="gnd"><b>🎄</b><b>☃️</b><b>🎁</b></div></div>`}
