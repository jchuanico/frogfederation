/* Paper slips. The site has no server, so a form marked data-slip="Order" turns its answers into a
   slip the visitor can copy, print or share, and hand to someone. Nothing is sent or stored. */
document.querySelectorAll('form[data-slip]').forEach((form) => {
  const out = document.createElement('div');
  out.className = 'card slip'; out.hidden = true; out.tabIndex = -1;
  form.after(out);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const rows = [];
    form.querySelectorAll('.field').forEach((f) => {
      const label = f.querySelector('label,legend').textContent.trim();
      const picks = [...f.querySelectorAll('input:checked')].map((i) => i.value);
      const one = f.querySelector('input:not([type=radio]):not([type=checkbox]),select,textarea');
      const v = one ? one.value.trim() : picks.join(', ');
      if (v) rows.push([label, v]);
    });
    const title = form.dataset.slip, to = form.dataset.to || 'a Frog Federation member';
    const text = `FROG FEDERATION: ${title}\n${rows.map((r) => r.join(': ')).join('\n')}`;
    out.replaceChildren();
    const add = (tag, txt, parent = out) => { const n = document.createElement(tag); n.textContent = txt; parent.append(n); return n; };
    add('h2', title);
    const dl = add('dl', '');
    rows.forEach(([a, b]) => { add('dt', a, dl); add('dd', b, dl); });
    add('p', `Your slip is ready, but it has not been sent. Print it or copy it, then give it to ${to}.`).className = 'done';
    const row = add('div', ''); row.className = 'row';
    const btn = (t, alt, fn) => { const b = add('button', t, row); b.type = 'button'; b.className = 'btn' + (alt ? ' alt' : ''); b.onclick = () => fn(b); };
    btn('Copy slip', 0, async (b) => { try { await navigator.clipboard.writeText(text); b.textContent = 'Copied!'; } catch { b.textContent = 'Copy did not work'; } });
    btn('Print slip', 1, () => window.print());
    if (navigator.share) btn('Share', 1, () => navigator.share({ title, text }).catch(() => {}));
    btn('Change it', 1, () => { out.hidden = true; form.hidden = false; form.querySelector('input,select,textarea').focus(); });
    form.hidden = true; out.hidden = false; out.focus({ preventScroll: true }); out.scrollIntoView({ block: 'start' });
  });
});
