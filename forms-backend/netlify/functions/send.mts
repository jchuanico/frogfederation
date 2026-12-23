/* Takes a slip from frogfederation.ca and files it in Netlify Forms, then says whether that worked.
   The site is on another address, so it needs the CORS headers below to read the answer. */
import type { Config } from "@netlify/functions";

export const FORMS = ["frog-order", "join", "worker-sign-up", "chat-room-request", "question", "report", "rating"];
const SITES = ["https://frogfederation.ca", "https://www.frogfederation.ca"];
const LIMITS: Record<string, number> = { code: 20, nickname: 60, details: 3000, email: 120 };

export default async (req: Request) => {
  const origin = req.headers.get("origin") ?? "";
  if (!SITES.includes(origin)) return Response.json({ ok: false }, { status: 403 });
  const headers = { "access-control-allow-origin": origin, vary: "origin" };
  const no = (status: number) => Response.json({ ok: false }, { status, headers });

  const raw = await req.text();
  if (raw.length > 12000) return no(413);
  const sent = new URLSearchParams(raw);
  const form = sent.get("form-name") ?? "";
  if (!FORMS.includes(form) || !sent.get("details")?.trim()) return no(400);
  if (sent.get("bot-field")) return Response.json({ ok: true }, { headers }); // a bot: drop it quietly

  const body = new URLSearchParams({ "form-name": form, "bot-field": "" });
  for (const [name, max] of Object.entries(LIMITS)) body.set(name, (sent.get(name) ?? "").trim().slice(0, max));
  body.set("subject", `Frog Federation ${form} ${body.get("code")}`);
  const filed = await fetch(new URL("/", req.url), {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: body.toString(),
  });
  if (!filed.ok) console.error("Netlify Forms refused", form, filed.status);
  return filed.ok ? Response.json({ ok: true }, { headers }) : no(502);
};

export const config: Config = {
  path: "/send",
  method: "POST",
  rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
