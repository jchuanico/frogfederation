/* Home page: sideways slider, hopping menu frog, quiz. Needs shared/ff-site.js. */
{
const $=s=>document.querySelector(s);
const track=$('#track'),secs=[...document.querySelectorAll('section')],N=secs.length;
const calm=matchMedia('(prefers-reduced-motion:reduce)');
const mem=[['prodigyking','Leader'],['sharkyking','Peterborough leader, seller'],['monkeyoink','Perth leader'],['oink','Windsor leader, seller'],['gojo','Norwood leader'],['mrmonkey','Admin'],['better_stronger_faster_monke','Admin'],['birdie.io','Joiner'],['fortnitebasketballpro','Joiner']];
$('.mem').innerHTML=mem.map(([n,r],i)=>`<li><svg aria-hidden="true" style="${FF_FROG(i)}"><use href="#frog"/></svg><div><a href="users/#${n}">${n.replace(/_/g,'_<wbr>')}</a><span>${r}</span></div></li>`).join('');
// quiz: one real question from each worksheet
const Q=[['12 + 3 = ?',15n],['165 + 465 = ?',165n+465n],['7828844 − 4399665 = ?',7828844n-4399665n],['8 × 12 = ?',96n],['7983 × 99943987 = ?',7983n*99943987n],['frog × frog = 7744. What is frog?',88n]];
let g=0;$('.pick').innerHTML=Q.map((_,i)=>`<button type="button" aria-label="Grade ${i+1}">${i+1}</button>`).join('');
const grades=[...document.querySelectorAll('.pick button')],setG=i=>{g=i;grades.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));$('#q').textContent=Q[i][0];$('#ans').value='';$('#say').textContent=''};
grades.forEach((b,i)=>b.onclick=()=>setG(i));setG(0);
$('#quiz').onsubmit=e=>{e.preventDefault();const v=$('#ans').value.replace(/[\s,]/g,'');$('#say').textContent=!v?'Type your answer first.':v===String(Q[g][1])?(g<5?'Ribbit! That’s right. Try the next grade.':'Ribbit! You are officially a smart person.'):'Not quite. Have another go.'};
// big frog
const bf=$('#bigfrog'),leap=()=>{bf.classList.remove('jump');bf.offsetWidth;bf.classList.add('jump')};bf.onclick=leap;
// sliding
const sky=[[255,217,138],[158,220,238],[186,232,214],[255,180,120],[74,62,122],[15,26,66]],sunC=[[255,244,190],[255,240,150],[255,246,170],[255,226,120],[250,160,110],[250,244,220]],mix=(A,p)=>{const i=Math.min(N-2,Math.floor(p)),f=p-i;return`rgb(${A[i].map((c,k)=>Math.round(c+(A[i+1][k]-c)*f))})`};
const pads=[...document.querySelectorAll('nav a')],hop=$('#hop'),sun=$('#sun');let now=-1,tick=0;
function draw(){tick=0;const W=track.clientWidth,H=innerHeight,p=Math.max(0,Math.min(N-1,track.scrollLeft/W)),u=p/(N-1),move=calm.matches?0:1;
 const s=mix(sky,p);$('#scene').style.background=s;document.documentElement.style.setProperty('--sky',s);
 sun.style.background=mix(sunC,p);sun.style.transform=`translate(${W*(.43+.3*Math.min(1,p)+.025*Math.max(0,p-1))}px,${H*(.17-.1*Math.sin(Math.PI*u))}px)`;
 $('#far').style.transform=`translateX(${-.7*W*u*move}px)`;$('#near').style.transform=`translateX(${-1.4*W*u*move}px)`;$('#pond').style.transform=`translateX(${-2*W*u*move}px)`;
 const n=Math.max(0,Math.min(1,p-3));$('#shade').style.opacity=n*.52+Math.max(0,p-4)*.14;$('#stars').style.opacity=Math.max(0,p-3.4)/1.6;
 secs.forEach((e,i)=>e.style.setProperty('--d',Math.max(-1,Math.min(1,i-p)).toFixed(4)));
 const w=hop.parentNode.clientWidth-12,x=6+w*(p+.5)/N,f=p%1;hop.style.transform=`translate(${x}px,${-Math.sin(Math.PI*f)*34*move}px) rotate(${-Math.sin(2*Math.PI*f)*20*move}deg)`;
 document.body.classList.toggle('night',p>3.5);
 const k=Math.round(p);if(k!==now){now=k;pads.forEach((a,i)=>i===k?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}}
const ask=()=>{tick||=requestAnimationFrame(draw)};track.addEventListener('scroll',ask,{passive:true});
let aim=0,settle;
const go=(i,jump)=>{aim=Math.max(0,Math.min(N-1,i));track.scrollTo({left:aim*track.clientWidth,behavior:jump||calm.matches?'instant':'smooth'})};
track.addEventListener('scroll',()=>{clearTimeout(settle);settle=setTimeout(()=>{aim=Math.round(track.scrollLeft/track.clientWidth);if('#'+secs[aim].id!==location.hash&&(aim||location.hash))try{history.replaceState(null,'','#'+secs[aim].id)}catch{}},140)},{passive:true});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const i=secs.findIndex(s=>'#'+s.id===a.getAttribute('href'));if(i>=0){e.preventDefault();secs[i].scrollTop=0;go(i)}});
addEventListener('keydown',e=>{if(e.target.matches('input'))return;const d={ArrowRight:1,PageDown:1,ArrowLeft:-1,PageUp:-1}[e.key];if(d){e.preventDefault();go(aim+d)}});
let rest=0;track.addEventListener('wheel',e=>{if(e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;const s=secs[aim],down=e.deltaY>0,room=down?s.scrollTop+s.clientHeight<s.scrollHeight-2:s.scrollTop>1;const t=e.timeStamp;if(room&&t-rest>200){return}e.preventDefault();if(t-rest>200&&Math.abs(e.deltaY)>8&&!track.dataset.busy){track.dataset.busy=1;setTimeout(()=>delete track.dataset.busy,750);go(aim+(down?1:-1))}rest=t},{passive:false});
const byHash=()=>secs.findIndex(s=>'#'+s.id===location.hash);
addEventListener('hashchange',()=>{const i=byHash();if(i>=0)go(i)});
addEventListener('resize',()=>{go(aim,true);ask()});
go(Math.max(0,byHash()),true);draw();
if(!calm.matches)setTimeout(leap,700);
}
