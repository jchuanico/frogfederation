/* Frog Federation scenery + lily pad menu, shared by the home page and every site page.
   Load it first thing in <body>. data-k on <body> says which lily pad the page belongs to (0-5). */
(() => {
const root = new URL('..', document.currentScript.src).href;
const body = document.body, k = +body.dataset.k || 0, home = body.id === 'top';
const names = ['Home', 'Frogs', 'Learn', 'Games', 'Club', 'More'], ids = ['home', 'frogs', 'learn', 'games', 'club', 'more'];
body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<symbol id="frog" viewBox="0 0 200 150">
 <polygon points="118,84 150,80 148,140 128,140" fill="var(--c4,#1b5c30)"/>
 <polygon points="22,96 70,40 128,30 158,88 104,126 50,128" fill="var(--c2,#35a04f)"/>
 <polygon points="22,96 70,40 96,82" fill="var(--c1,#5cc46b)"/>
 <polygon points="70,40 128,30 96,82" fill="var(--c0,#86dc86)"/>
 <polygon points="96,82 158,88 104,126" fill="var(--c5,#e9f3c4)"/>
 <polygon points="112,34 146,20 194,56 160,88 126,82" fill="var(--c1,#5cc46b)"/>
 <polygon points="112,34 146,20 194,56 138,56" fill="var(--c0,#86dc86)"/>
 <polygon points="126,82 160,88 194,56 138,64" fill="var(--c5,#e9f3c4)"/>
 <polygon points="128,28 136,4 158,6 162,30 144,38" fill="var(--c2,#35a04f)"/>
 <circle cx="147" cy="19" r="9" fill="#fff"/><circle cx="150" cy="19" r="4.6" fill="#12312b"/>
 <polygon points="12,132 28,74 84,72 100,112 62,136" fill="var(--c3,#24803e)"/>
 <polygon points="28,74 84,72 58,106" fill="var(--c1,#5cc46b)"/>
 <polygon points="12,132 58,106 62,136" fill="var(--c4,#1b5c30)"/>
 <polygon points="8,142 60,124 112,142" fill="var(--c2,#35a04f)"/>
 <polygon points="140,142 158,86 172,142" fill="var(--c2,#35a04f)"/><polygon points="132,144 156,130 184,144" fill="var(--c1,#5cc46b)"/>
</symbol>
<symbol id="pad" viewBox="0 0 80 28"><ellipse cx="40" cy="17" rx="38" ry="10" fill="#1b5c30"/><path d="M40 14 78 10A38 10 0 1 0 74 18Z" fill="#6ac46a"/><path d="M40 14 6 9M40 14 20 22M40 14 48 23" stroke="#35a04f" stroke-width="1.6"/></symbol>
</defs></svg>
<div id="scene" aria-hidden="true"><svg id="stars"></svg>
<svg class="hill" id="far" viewBox="0 0 1700 400" preserveAspectRatio="none"><path fill="#8cc9a0" d="M0 400V210L180 90 330 190 520 60 760 230 930 120 1120 220 1330 70 1520 190 1700 110V400Z"/><path fill="#76b98e" d="M180 90 330 190 250 400H60ZM520 60 760 230 640 400H400ZM930 120 1120 220 1040 400H860ZM1330 70 1520 190 1420 400H1230Z"/></svg>
 <svg class="hill" id="near" viewBox="0 0 2400 300" preserveAspectRatio="none"><path fill="#3f9a5f" d="M0 300V150L220 70 470 170 700 60 1010 180 1270 80 1540 170 1830 50 2100 160 2400 80V300Z"/><path fill="#34855a" d="M220 70 470 170 380 300H120ZM700 60 1010 180 900 300H580ZM1270 80 1540 170 1440 300H1160ZM1830 50 2100 160 2000 300H1700Z"/></svg>
 <svg class="hill" id="pond" viewBox="0 0 3000 200" preserveAspectRatio="none"><path fill="#1d7f9c" d="M0 200V26Q150 0 300 24T600 24 900 24 1200 24 1500 24 1800 24 2100 24 2400 24 2700 24 3000 24V200Z"/><path fill="#14627f" d="M0 200V84Q190 60 380 84T760 84 1140 84 1520 84 1900 84 2280 84 2660 84 3000 84V200Z"/></svg>
<div id="shade"></div><div id="sun"></div></div>
<nav aria-label="Sections"><ul>${names.map((n, i) => `<li><a href="${home ? '' : root}#${ids[i]}"${!home && i === k ? ' aria-current="true"' : ''}><svg aria-hidden="true"><use href="#pad"/></svg>${n}</a></li>`).join('')}<li id="hop" aria-hidden="true"><svg width="100%" height="100%"><use href="#frog"/></svg></li></ul></nav>`);
const $ = (s) => document.querySelector(s);
$('#stars').innerHTML = Array.from({ length: 46 }, (_, i) => `<circle cx="${(i * 61.8) % 100}%" cy="${(i * 37.7) % 100}%" r="${1 + i % 3 * .7}" fill="#fff4cf"/>`).join('');
/* Frog colours: FF_FROG(i) gives an inline style for <use href="#frog">. */
const cols = [['#86dc86','#5cc46b','#35a04f','#24803e','#1b5c30'],['#9fdcf5','#5fbfe6','#2f9ccb','#217ba3','#155574'],['#ffc48a','#f99a50','#e37a2c','#c4601a','#8f420d'],['#f7a8bd','#ec7a98','#d6567a','#b43e60','#842640'],['#d0b2f2','#ac82de','#8a5cc4','#6f45a8','#4a2a7a']];
window.FF_FROG = (i) => cols[i % 5].map((c, n) => `--c${n}:${c}`).join(';');
if (home) return;
const place = () => { const w = $('nav ul').clientWidth - 12; $('#hop').style.transform = `translateX(${6 + w * (k + .5) / 6}px)`; };
place(); addEventListener('resize', place);
$('#far').style.transform = `translateX(${-14 * k}vw)`; $('#near').style.transform = `translateX(${-28 * k}vw)`; $('#pond').style.transform = `translateX(${-40 * k}vw)`;
$('#shade').style.opacity = k > 3 ? .55 : 0; $('#stars').style.opacity = k > 3 ? .8 : 0;
addEventListener('click', (e) => { if (e.target.closest?.('[data-print]')) print(); });
addEventListener('DOMContentLoaded', () => document.querySelectorAll('[data-frog]').forEach((e) => { e.setAttribute('style', FF_FROG(+e.dataset.frog)); }));
})();
