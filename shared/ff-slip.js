/* Sending forms. A form marked data-slip="Title" data-form="name" is sent to the Frog Federation forms
   receiver (see forms-backend/) and becomes a slip with a code the visitor can keep. If sending fails the
   slip says so, and can be copied or printed and handed over instead. */
const FF_FORMS = 'https://frogfederation-forms.netlify.app/send';
window.FF_SEND = async (form, fields) => {
  const pick = 'BCDFGHJKLMNPQRSTVWXZ23456789', code = `FROG-${[...crypto.getRandomValues(new Uint8Array(5))].map((n) => pick[n % pick.length]).join('')}`;
  try {
    const r = await fetch(FF_FORMS, { method: 'POST', body: new URLSearchParams({ 'form-name': form, code, ...fields }), signal: AbortSignal.timeout(15000) });
    return { ok: r.ok && (await r.json()).ok === true, code };
  } catch { return { ok: false, code }; }
};
document.querySelectorAll('form[data-slip]').forEach((form) => {
  const out = document.createElement('div');
  out.className = 'card slip'; out.hidden = true; out.tabIndex = -1;
  form.after(out);
  const button = form.querySelector('button'), label = button.textContent;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (button.disabled) return;
    const rows = [], fields = { 'bot-field': form.querySelector('[name=bot-field]').value };
    form.querySelectorAll('.field').forEach((f) => {
      if (f.closest('[hidden]')) return; // a part of the form that is not in use
      const name = f.querySelector('label,legend').textContent.trim();
      const one = f.querySelector('input:not([type=radio]):not([type=checkbox]),select,textarea');
      const v = one ? one.value.trim() : [...f.querySelectorAll('input:checked')].map((i) => i.value).join(', ');
      if (!v) return;
      rows.push([name, v]);
      if (f.dataset.as) fields[f.dataset.as] = v;
    });
    const lines = rows.map((r) => r.join(': ')).join('\n'), title = form.dataset.slip;
    button.disabled = true; button.textContent = 'Sending...';
    const { ok, code } = await FF_SEND(form.dataset.form, { ...fields, details: lines });
    button.disabled = false; button.textContent = label;
    const text = `FROG FEDERATION: ${title}\nSlip code: ${code}\n${lines}`;
    out.replaceChildren();
    const add = (tag, txt, parent = out) => { const n = document.createElement(tag); n.textContent = txt; parent.append(n); return n; };
    add('h2', ok ? 'Sent! Ribbit!' : 'It did not send');
    add('p', ok ? `Your slip code is ${code}. Keep it in case someone asks.` : `Try again, or print or copy this slip and give it to ${form.dataset.to}.`).className = 'done';
    const dl = add('dl', '');
    rows.forEach(([a, b]) => { add('dt', a, dl); add('dd', b, dl); });
    const row = add('div', ''); row.className = 'row';
    const btn = (t, alt, fn) => { const b = add('button', t, row); b.type = 'button'; b.className = 'btn' + (alt ? ' alt' : ''); b.onclick = () => fn(b); };
    const back = () => { out.hidden = true; form.hidden = false; form.querySelector('input,select,textarea').focus(); };
    if (ok) btn('Send another', 0, () => { form.reset(); back(); }); else btn('Try again', 0, back);
    btn('Copy slip', 1, async (b) => { try { await navigator.clipboard.writeText(text); b.textContent = 'Copied!'; } catch { b.textContent = 'Copy did not work'; } });
    btn('Print slip', 1, () => window.print());
    form.hidden = true; out.hidden = false; out.focus({ preventScroll: true }); out.scrollIntoView({ block: 'start' });
  });
});
