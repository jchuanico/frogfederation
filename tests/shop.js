/* The payment starter (forms-backend/netlify/functions/checkout.mts), with this test playing Stripe.
   Run: node --experimental-strip-types tests/shop.js */
const fs = require('fs'), path = require('path'), { pathToFileURL } = require('url'), ROOT = path.join(__dirname, '..');
let bad = 0; const check = (ok, m) => { console.log(ok ? '  ok ' : 'FAIL ', m); if (!ok) bad++; };
(async () => {
  const shop = await import(pathToFileURL(path.join(ROOT, 'forms-backend/netlify/functions/checkout.mts'))), page = fs.readFileSync(path.join(ROOT, 'buy-frogs/shop.js'), 'utf8'), words = fs.readFileSync(path.join(ROOT, 'buy-frogs/index.html'), 'utf8');
  const line = page.match(/const PRICE = (\{.*?\}), COLOURS = (\[.*?\]), MAIL = (\d+), MOST = (\d+)/), js = (s) => JSON.stringify(eval(`(${s})`));
  check(line && js(line[1]) === JSON.stringify(shop.PRICE) && js(line[2]) === JSON.stringify(shop.COLOURS) && +line[3] === shop.MAIL && +line[4] === shop.MOST, 'the page and the payment starter agree on prices');
  check(words.includes(`$${(shop.MAIL / 100).toFixed(2)}`) && words.includes(`up to ${shop.MOST} frogs`) && Object.entries(shop.PRICE).every(([k, v]) => words.includes(`${k} <span class="price">${v}¢`)), 'and so do the words on the page');
  let sent = null, answer = () => Response.json({ url: 'https://checkout.stripe.com/c/pay/x' }); globalThis.fetch = async (url, o) => { sent = { url, ...o, q: new URLSearchParams(o.body) }; return answer(); }; const log = console.error, said = []; console.error = (...a) => said.push(a.join(' '));
  const ask = async (items, more = {}, origin = 'https://frogfederation.ca') => { sent = null; const r = await shop.default(new Request('https://x/checkout', { method: 'POST', headers: { origin }, body: new URLSearchParams({ items: typeof items === 'string' ? items : JSON.stringify(items), ...more }) })); return { status: r.status, ...(await r.json()) }; };
  const good = [['Tank frog', 'Green', 2], ['Surprise frog', '', 1]]; delete process.env.STRIPE_KEY; let r = await ask(good); check(r.status === 503 && r.why === 'closed' && !sent, 'closed until there is a key');
  process.env.STRIPE_KEY = 'rk_test_x'; r = await ask(good, { note: 'Bob', price: '1' }); const q = sent.q;
  check(r.ok && r.url.startsWith('https://checkout.stripe.com/') && sent.url === 'https://api.stripe.com/v1/checkout/sessions' && sent.headers.authorization === 'Bearer rk_test_x', 'opens a Stripe payment page');
  check(q.get('line_items[0][price_data][unit_amount]') === '50' && q.get('line_items[0][quantity]') === '2' && q.get('line_items[1][price_data][unit_amount]') === '25' && q.get('line_items[0][price_data][currency]') === 'cad', 'charges our prices, in Canadian dollars');
  check(q.get('shipping_options[0][shipping_rate_data][fixed_amount][amount]') === '350' && q.get('shipping_address_collection[allowed_countries][0]') === 'CA' && ![...q.keys()].some((k) => k.includes('countries][1]')), 'adds the mail and asks for a Canadian address');
  const code = q.get('client_reference_id'); check(/^FROG-[A-Z0-9]{5}$/.test(code) && q.get('success_url') === `https://frogfederation.ca/buy-frogs/?paid=${code}` && q.get('payment_intent_data[description]') === `${code}: 2 x Tank frog, green; 1 x Surprise frog (Bob)`, 'the order can be read on the payment');
  for (const [m, x] of [['nothing', []], ['not a list', 'x'], ['unknown frog', [['Gold frog', 'Green', 1]]], ['a built-in name', [['constructor', 'Green', 1]]], ['unknown colour', [['Tank frog', 'Red', 1]]], ['less than one', [['Tank frog', 'Green', -3]]], ['part of a frog', [['Tank frog', 'Green', 0.5]]], ['the same twice', [['Tank frog', 'Green', 1], ['Tank frog', 'Green', 1]]], ['21 frogs', [['Tank frog', 'Green', 21]]]]) { r = await ask(x); check(r.status === 400 && !sent, `refuses ${m}`); }
  r = await ask(good, { 'bot-field': 'x' }); check(r.status === 400 && !sent, 'refuses bots'); r = await ask(good, {}, 'https://evil.example'); check(r.status === 403 && !sent, 'refuses other sites');
  answer = () => Response.json({ error: { type: 'invalid_request_error', message: 'secret things' } }, { status: 400 }); r = await ask(good, { note: 'Bob' }); check(r.status === 502 && r.why === 'stripe' && !said.join().includes('Bob') && !said.join().includes('secret'), 'says so when Stripe refuses, and logs nothing private');
  answer = () => { throw new TypeError('down'); }; r = await ask(good); check(r.status === 502, 'says so when Stripe is down'); console.error = log;
  console.log(bad ? `\n${bad} problems` : '\nall good'); process.exit(bad ? 1 : 0);
})();
