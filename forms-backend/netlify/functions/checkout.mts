/* Starts a card payment for a frog order that goes by mail, and answers with the address of Stripe's
   payment page. The card and the mailing address are typed there, never on frogfederation.ca.
   Prices are worked out here, so changing the page in a browser cannot change what is charged.
   Needs STRIPE_KEY in the Netlify project: a restricted key that may only write Checkout Sessions. */
import type { Config } from "@netlify/functions";

// Cents. buy-frogs/shop.js shows the same numbers, and tests/shop.js checks that they match.
export const PRICE: Record<string, number> = { "Tank frog": 50, "Soldier frog": 25, "Surprise frog": 25 };
export const COLOURS = ["Green", "Blue", "Orange", "Pink", "Purple"];
export const MAIL = 350; // letter mail anywhere in Canada, for the whole order
export const MOST = 20; // frogs in one envelope: letter mail may be 2 cm thick at most
const SITES = ["https://frogfederation.ca", "https://www.frogfederation.ca"];

type Item = [frog: string, colour: string, count: number];
/** The order if everything in it is something we sell, or null. */
export function read(raw: string): Item[] | null {
  let list: unknown; try { list = JSON.parse(raw); } catch { return null; }
  if (!Array.isArray(list) || !list.length || list.length > 11) return null;
  const seen = new Set<string>(); let count = 0;
  for (const i of list) {
    if (!Array.isArray(i) || i.length !== 3) return null;
    const [frog, colour, n] = i, any = frog === "Surprise frog";
    if (!Object.hasOwn(PRICE, frog) || (any ? colour !== "" : !COLOURS.includes(colour)) || !Number.isInteger(n) || n < 1 || seen.has(frog + colour)) return null;
    seen.add(frog + colour); count += n;
  }
  return count <= MOST ? (list as Item[]) : null;
}
const title = ([frog, colour]: Item) => (colour ? `${frog}, ${colour.toLowerCase()}` : frog);

/** What we ask Stripe for. */
export function session(items: Item[], note: string, code: string, site: string): URLSearchParams {
  const q = new URLSearchParams(), frogs = items.map((i) => `${i[2]} x ${title(i)}`).join("; ");
  const set = (o: Record<string, string | number>) => { for (const [k, v] of Object.entries(o)) q.set(k, String(v)); };
  set({ mode: "payment", submit_type: "pay", client_reference_id: code, success_url: `${site}/buy-frogs/?paid=${code}`, cancel_url: `${site}/buy-frogs/` });
  items.forEach((i, n) => set({ [`line_items[${n}][quantity]`]: i[2], [`line_items[${n}][price_data][currency]`]: "cad", [`line_items[${n}][price_data][unit_amount]`]: PRICE[i[0]], [`line_items[${n}][price_data][product_data][name]`]: title(i) }));
  const rate = "shipping_options[0][shipping_rate_data]";
  set({ "shipping_address_collection[allowed_countries][0]": "CA", [`${rate}[type]`]: "fixed_amount", [`${rate}[display_name]`]: "Letter mail in Canada", [`${rate}[fixed_amount][amount]`]: MAIL, [`${rate}[fixed_amount][currency]`]: "cad" });
  // on the payment itself too, so the order can be read in Stripe's email and on its payment page
  for (const at of ["metadata", "payment_intent_data[metadata]"]) { set({ [`${at}[order]`]: code, [`${at}[frogs]`]: frogs.slice(0, 500) }); if (note) q.set(`${at}[note]`, note); }
  q.set("payment_intent_data[description]", `${code}: ${frogs}${note ? ` (${note})` : ""}`.slice(0, 900));
  return q;
}

export default async (req: Request) => {
  const origin = req.headers.get("origin") ?? "";
  if (!SITES.includes(origin)) return Response.json({ ok: false }, { status: 403 });
  const headers = { "access-control-allow-origin": origin, vary: "origin" };
  const no = (status: number, why: string) => Response.json({ ok: false, why }, { status, headers });

  const raw = await req.text();
  if (raw.length > 4000) return no(413, "order");
  const sent = new URLSearchParams(raw), items = read(sent.get("items") ?? "");
  if (!items || sent.get("bot-field")) return no(400, "order");
  const key = process.env.STRIPE_KEY;
  if (!key) return no(503, "closed");

  const pick = "BCDFGHJKLMNPQRSTVWXZ23456789", code = `FROG-${[...crypto.getRandomValues(new Uint8Array(5))].map((n) => pick[n % pick.length]).join("")}`;
  try {
    const r = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST", signal: AbortSignal.timeout(9000),
      headers: { authorization: `Bearer ${key}`, "content-type": "application/x-www-form-urlencoded", "stripe-version": "2024-06-20", "idempotency-key": crypto.randomUUID() },
      body: session(items, (sent.get("note") ?? "").trim().slice(0, 200), code, origin).toString(),
    });
    const s = await r.json();
    if (r.ok && typeof s.url === "string") return Response.json({ ok: true, url: s.url }, { headers });
    console.error("Stripe refused", r.status, s.error?.type, s.error?.code, s.error?.param, r.status === 401 || r.status === 403 ? s.error?.message : ""); // what the key may not do, never the order itself
  } catch (e) { console.error("Stripe did not answer", (e as Error).name); }
  return no(502, "stripe");
};

export const config: Config = {
  path: "/checkout",
  method: "POST",
  rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
