{const $=s=>document.querySelector(s),hero=$('#hero'),fly=$('#fly'),cap=$('#cap'),b=$('#go'),wait=ms=>new Promise(r=>setTimeout(r,ms));
const slow=matchMedia('(prefers-reduced-motion:reduce)').matches,mv=(e,k,d)=>e.animate(k,{duration:slow?1:d,fill:'forwards',easing:'ease-in-out'}).finished,t=(x,y,r=0)=>({transform:`translate(${x}px,${y}px) rotate(${r}deg)`});
const reset=()=>{for(const e of[hero,fly])e.getAnimations().forEach(a=>a.cancel());fly.setAttribute('transform','translate(330 190)');fly.style.opacity=1};reset();
b.onclick=async()=>{b.disabled=true;reset();
cap.textContent='One morning, a paper frog felt hungry.';await wait(1800);
cap.textContent='A fly! Quick, jump!';await Promise.all([mv(hero,[t(0,0),t(110,-90,-10),t(220,14)],900),mv(fly,[t(330,190),t(420,90),t(555,170)],900)]);await wait(900);
cap.textContent='Missed it. The frog took a deep breath.';await mv(hero,[t(220,14),t(220,22),t(220,14)],900);await wait(900);
cap.textContent='And made the biggest jump in pond history.';await mv(hero,[t(220,14),t(330,-130,-14),t(410,-14),t(440,0)],1300);fly.style.opacity=0;await wait(500);
cap.textContent='Gulp. The end. Ribbit!';b.disabled=false;b.textContent='Play it again'}}
