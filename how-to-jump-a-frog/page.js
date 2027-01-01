{const $=s=>document.querySelector(s),b=$('#bar b'),frog=$('#jf'),u=$('#jfu'),hold=$('#hold');let t0=0,raf,best=0,busy=0;
$('#marks').innerHTML=[20,40,60,80,100].map(c=>`<text x="${56+c*5}" y="160">${c} cm</text>`).join('');
try{best=+localStorage.getItem('ff.jump')||0}catch{}
const say=t=>$('#res').textContent=t;if(best)say(`Your best: ${best} cm.`);
const pow=()=>Math.min(1,(performance.now()-t0)/1500);
const step=()=>{const p=pow();b.style.width=p*100+'%';u.style.transform=`translateY(${p*30}px) scaleY(${1-p*.21})`;if(p<1)raf=requestAnimationFrame(step);else go()};
const start=()=>{if(busy||t0)return;t0=performance.now();raf=requestAnimationFrame(step)};
const go=()=>{if(!t0)return;const p=pow();t0=0;cancelAnimationFrame(raf);u.style.transform='';busy=1;
 const q=p>=1?.08:Math.max(.05,1-Math.abs(p-.8)/.8),cm=Math.round(q*100),x=cm*5;
 const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const a=frog.animate([{transform:'none'},{transform:`translate(${x/2}px,${-20-q*45}px) rotate(-8deg)`,easing:'ease-in'},{transform:`translate(${x}px,0)`}],{duration:calm?1:750,fill:'forwards',easing:'ease-out'});
 a.onfinish=()=>{if(cm>best){best=cm;try{localStorage.setItem('ff.jump',best)}catch{}}say(`${p>=1?'Slipped! ':q>.95?'Perfect jump! ':''}${cm} cm. Your best: ${best} cm.`);setTimeout(()=>{a.cancel();b.style.width=0;busy=0},900)}};
hold.addEventListener('pointerdown',start);for(const e of['pointerup','pointercancel'])addEventListener(e,go);hold.addEventListener('contextmenu',e=>e.preventDefault());
hold.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();start()}});hold.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter')go()});}
