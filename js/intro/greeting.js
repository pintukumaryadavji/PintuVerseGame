/* PintuVerse - Intro: seasonal greeting */
(()=>{const e=document.getElementById('fsxc'),d=new Date(),m=d.getMonth(),n=d.getDate();let t='Season of sweet wins';if(m===11)t=n<25?(25-n===1?'Christmas Eve · 1 day to go':(25-n)+' days to Christmas'):n===25?'Merry Christmas':'Happy Holidays';else if(m===0&&n<=5)t='Happy New Year';e.textContent=t})();
