/* The frog shop: a basket, then either a card payment and the mail, or a slip for your seller.
   Money is in cents. If a price changes, change it here AND in forms-backend/netlify/functions/checkout.mts
   (tests/shop.js checks that they match), and in the words on this page, the home page, frog-discription/
   and question/. */
(() => {
const PRICE = { 'Tank frog': 50, 'Soldier frog': 25, 'Surprise frog': 25 }, COLOURS = ['Green', 'Blue', 'Orange', 'Pink', 'Purple'], MAIL = 350, MOST = 20;
const CHECKOUT = 'https://frogfederation-forms.netlify.app/checkout';
const $ = (s) => document.querySelector(s), form = $('#order'), money = (c) => '$' + (c / 100).toFixed(2), make = (tag, o = {}) => Object.assign(document.createElement(tag), o);
const say = (frog, colour) => (colour ? `${frog}, ${colour.toLowerCase()}` : frog), id = (frog, colour) => frog + '|' + colour;
let basket = {}; // "Tank frog|Green": how many. Kept while this tab is open, so coming back from the payment page loses nothing.
try { for (const [k, n] of Object.entries(JSON.parse(sessionStorage.getItem('ff.basket')) || {})) { const [frog, colour] = k.split('|'); if (Object.hasOwn(PRICE, frog) && (colour === '' ? frog === 'Surprise frog' : COLOURS.includes(colour)) && n > 0 && n <= 50) basket[k] = Math.floor(n); } } catch { basket = {}; }
const items = () => Object.entries(basket).filter(([, n]) => n > 0).map(([k, n]) => [...k.split('|'), n]);

/* a row with − and + for each colour */
const rows = [];
document.querySelectorAll('[data-pick]').forEach((box) => {
  const frog = box.dataset.pick;
  (frog === 'Surprise frog' ? [''] : COLOURS).forEach((colour, i) => {
    const row = make('div', { className: 'step' }), name = (colour ? colour.toLowerCase() + ' ' : '') + frog.toLowerCase(), out = make('output'), less = make('button', { type: 'button', textContent: '−', ariaLabel: `One less ${name}` }), more = make('button', { type: 'button', textContent: '+', ariaLabel: `One more ${name}` });
    row.innerHTML = colour ? `<svg viewBox="0 0 200 150" aria-hidden="true" style="${FF_FROG(i)}"><use href="#frog"/></svg>` : ''; row.append(make('span', { textContent: colour || 'How many?' }), less, out, more); box.append(row);
    const add = (d) => { const k = id(frog, colour); basket[k] = Math.min(50, Math.max(0, (basket[k] || 0) + d)); show(); };
    less.onclick = () => add(-1); more.onclick = () => add(1); rows.push(() => { const n = basket[id(frog, colour)] || 0; out.textContent = n; less.disabled = !n; row.classList.toggle('on', n > 0); });
  });
});

const byMail = () => form.way.value === 'mail';
function show() {
  rows.forEach((f) => f()); const list = items(), count = list.reduce((n, i) => n + i[2], 0), frogs = list.reduce((n, i) => n + PRICE[i[0]] * i[2], 0), mail = byMail(), total = frogs + (mail && count ? MAIL : 0);
  try { sessionStorage.setItem('ff.basket', JSON.stringify(basket)); } catch { /* private window */ }
  $('#list').replaceChildren(...list.map(([frog, colour, n]) => { const li = make('li'); li.append(make('span', { textContent: `${n} × ${say(frog, colour)}` }), make('b', { textContent: money(PRICE[frog] * n) })); return li; }), ...(mail && count ? [(() => { const li = make('li'); li.append(make('span', { textContent: 'Mail, anywhere in Canada' }), make('b', { textContent: money(MAIL) })); return li; })()] : []));
  $('#empty').hidden = count > 0; $('#frogs').value = list.map(([f, c, n]) => `${n} x ${say(f, c)}`).join('\n'); $('#total').value = count ? money(total) : 'Pick a frog first';
  for (const w of ['mail', 'seller']) { const f = $('#by-' + w); f.hidden = f.disabled = form.way.value !== w; }
  const many = mail && count > MOST; $('#many').hidden = !many; $('#go').disabled = !count || many || busy;
  $('#go').textContent = busy ? 'One moment...' : mail ? (count && !many ? `Pay ${money(total)} by card` : 'Pay by card') : 'Send my order';
  $('#peek').hidden = !count; $('#peek').textContent = `${count} ${count === 1 ? 'frog' : 'frogs'}, ${money(frogs)}. See my order`;
}
let busy = false;
form.addEventListener('change', show);
form.addEventListener('reset', () => { basket = {}; setTimeout(show); });
form.addEventListener('submit', async (e) => { // by seller: ff-slip.js takes it from here
  if (!byMail()) return; e.preventDefault(); e.stopImmediatePropagation(); if (busy || $('#go').disabled) return;
  busy = true; show(); $('#oops').hidden = true; let why = 'offline';
  try {
    const r = await fetch(CHECKOUT, { method: 'POST', body: new URLSearchParams({ items: JSON.stringify(items()), note: $('#note').value.trim(), 'bot-field': form['bot-field'].value }), signal: AbortSignal.timeout(15000) }), a = await r.json(); why = a.why;
    if (a.ok && /^https:\/\/([a-z-]+\.)*stripe\.com\//.test(a.url)) { location.href = a.url; return; }
  } catch { /* said below */ }
  busy = false; show(); $('#oops').textContent = why === 'closed' ? 'Card payments are not open yet. You can still order from a seller.' : 'The payment page did not open, and nothing was charged. Try again in a minute, or order from a seller.'; $('#oops').hidden = false;
});
addEventListener('pageshow', () => { busy = false; show(); }); // back from the payment page

/* back from Stripe after paying */
const paid = new URLSearchParams(location.search).get('paid');
if (/^FROG-[A-Z0-9]{5}$/.test(paid || '')) { basket = {}; history.replaceState(null, '', location.pathname); $('#paid-code').textContent = paid; $('#paid').hidden = false; $('#shop').hidden = true; $('#again').onclick = () => { $('#paid').hidden = true; $('#shop').hidden = false; scrollTo(0, 0); }; }
show();
})();
