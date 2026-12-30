/* Interactive figures of the summary pages. A subject describes them in figs-<subject>.js with Lab.fig({...}).
   Everything is redrawn from the values of the controls, so a figure is one pure function: draw(v, g). */
const Lab = (() => {
  const figs = [], NS = 'http://www.w3.org/2000/svg';
  const L = () => document.querySelector('article.notes')?.lang === 'es';
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  /* text with $formulas$ */
  const rich = s => String(s).replace(/\$([^$]+)\$/g, (_, t) => katex.renderToString(t, { throwOnError: false }));
  /* number with n significant digits, a real minus sign, no exponent between 1e-3 and 1e6 */
  function num(x, n = 4) {
    if (typeof x !== 'number') return String(x);
    if (!Number.isFinite(x)) return Number.isNaN(x) ? '–' : x > 0 ? '∞' : '−∞';
    if (x === 0 || Math.abs(x) < 1e-12) return '0';
    const a = Math.abs(x);
    let s;
    if (a >= 1e6 || a < 1e-3) { const [m, e] = x.toExponential(n - 1).split('e'); s = `${m}·10${[...String(+e)].map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c] ?? '⁻').join('')}`; }
    else s = x.toFixed(Math.max(0, Math.min(6, n - 1 - Math.floor(Math.log10(a)))));
    s = s.replace('-', '−');
    return L() ? s.replace('.', ',') : s;
  }
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

  /* ---------- plot ---------- */
  function ticks(ax) {
    if (ax.ticks) return ax.ticks.map(t => Array.isArray(t) ? t : [t, num(t, 3).replace(/[.,]0+$/, '')]);
    if (ax.log) { const r = []; for (let e = Math.ceil(Math.log10(ax.min) - 1e-9); 10 ** e <= ax.max * (1 + 1e-9); e++) r.push([10 ** e, num(10 ** e, 1)]); return r; }
    const span = ax.max - ax.min, raw = span / 5, p = 10 ** Math.floor(Math.log10(raw)), step = [1, 2, 2.5, 5, 10].find(k => k * p >= raw - 1e-12) * p, r = [];
    const dec = Math.max(0, -Math.floor(Math.log10(step) + 1e-9) + (String(step / p).startsWith('2.5') ? 1 : 0));
    for (let t = Math.ceil(ax.min / step - 1e-9) * step; t <= ax.max + step * 1e-6; t += step) { let s = (Math.abs(t) < step * 1e-6 ? 0 : t).toFixed(Math.min(dec, 6)).replace('-', '−'); r.push([t, L() ? s.replace('.', ',') : s]); }
    return r;
  }
  function plot(o) {
    const W = o.width || (innerWidth < 560 ? 350 : 440), H = o.height || (innerWidth < 560 ? 250 : 270), m = { l: 54, r: o.right ?? 16, t: 14, b: 44 }, X = o.x, Y = o.y;
    const tr = (ax, a, b) => t => { const f = ax.log ? (Math.log(t) - Math.log(ax.min)) / (Math.log(ax.max) - Math.log(ax.min)) : (t - ax.min) / (ax.max - ax.min); return a + f * (b - a); };
    const sx = tr(X, m.l, W - m.r), sy = tr(Y, H - m.b, m.t), id = 'c' + Math.random().toString(36).slice(2);
    let s = `<defs><clipPath id="${id}"><rect x="${m.l}" y="${m.t}" width="${W - m.r - m.l}" height="${H - m.b - m.t}"/></clipPath></defs>`, over = '';
    for (const a of o.areas || []) s += `<rect class="f${a.c ?? 0} area" x="${clamp(sx(a.x[0]), m.l, W - m.r)}" y="${a.y ? clamp(sy(a.y[1]), m.t, H - m.b) : m.t}" width="${Math.max(0, clamp(sx(a.x[1]), m.l, W - m.r) - clamp(sx(a.x[0]), m.l, W - m.r))}" height="${a.y ? Math.max(0, clamp(sy(a.y[0]), m.t, H - m.b) - clamp(sy(a.y[1]), m.t, H - m.b)) : H - m.b - m.t}"/>`
      + (a.label ? `<text class="mid" x="${clamp((sx(a.x[0]) + sx(a.x[1])) / 2, m.l + 20, W - m.r - 20)}" y="${a.ly ?? m.t + 12}" text-anchor="middle">${esc(a.label)}</text>` : '');
    for (const [t, lab] of ticks(X)) if (t >= X.min - 1e-9 && t <= X.max * (1 + 1e-9) + 1e-9) s += `<line class="grid" x1="${sx(t)}" x2="${sx(t)}" y1="${m.t}" y2="${H - m.b}"/><text class="mid" x="${sx(t)}" y="${H - m.b + 15}" text-anchor="middle">${esc(lab)}</text>`;
    for (const [t, lab] of ticks(Y)) s += `<line class="grid" x1="${m.l}" x2="${W - m.r}" y1="${sy(t)}" y2="${sy(t)}"/><text class="mid" x="${m.l - 6}" y="${sy(t) + 4}" text-anchor="end">${esc(lab)}</text>`;
    s += `<line class="axis" x1="${m.l}" x2="${W - m.r}" y1="${H - m.b}" y2="${H - m.b}"/>`;
    const d = pts => { let p = '', pen = false; for (const [x, y] of pts) { const a = sx(x), b = sy(y); if (!Number.isFinite(a) || !Number.isFinite(b)) { pen = false; continue; } p += `${pen ? 'L' : 'M'}${a.toFixed(1)} ${clamp(b, -2000, 3000).toFixed(1)}`; pen = true; } return p; };
    const lines = (o.lines || []).map((l, i) => {
      const n = l.n || 240, pts = l.pts || Array.from({ length: n + 1 }, (_, k) => { const x = X.log ? X.min * (X.max / X.min) ** (k / n) : X.min + (X.max - X.min) * k / n; return [x, l.f(x)]; });
      return { ...l, pts, c: l.c ?? i };
    });
    for (const l of lines) {
      if (l.fill) s += `<path class="f${l.c} area" clip-path="url(#${id})" d="${d(l.pts)}L${sx(l.pts.at(-1)[0])} ${sy(Math.max(0, Y.min))}L${sx(l.pts[0][0])} ${sy(Math.max(0, Y.min))}Z"/>`;
      s += `<path class="line c${l.c}${l.dash ? ' dash' : ''}" clip-path="url(#${id})" d="${d(l.pts)}"/>`;
      if (l.label && l.at !== undefined) { const q = l.pts.reduce((a, b) => Math.abs(b[0] - l.at) < Math.abs(a[0] - l.at) ? b : a); over += `<text class="lab" x="${clamp(sx(q[0]) + (l.dx ?? 6), m.l + 4, W - 6)}" y="${clamp(sy(q[1]) + (l.dy ?? -7), m.t + 10, H - m.b - 4)}" text-anchor="${l.anchor || 'start'}">${esc(l.label)}</text>`; }
    }
    for (const a of o.v || []) if (a.x >= X.min && a.x <= X.max) s += `<line class="ref" x1="${sx(a.x)}" x2="${sx(a.x)}" y1="${m.t}" y2="${H - m.b}"/>` + (a.label ? `<text class="lab" x="${sx(a.x) + (sx(a.x) > W * .72 ? -5 : 5)}" y="${m.t + 11 + 14 * (a.row || 0)}" text-anchor="${sx(a.x) > W * .72 ? 'end' : 'start'}">${esc(a.label)}</text>` : '');
    for (const a of o.h || []) if (a.y >= Y.min && a.y <= Y.max) s += `<line class="ref" x1="${m.l}" x2="${W - m.r}" y1="${sy(a.y)}" y2="${sy(a.y)}"/>` + (a.label ? `<text class="lab" x="${W - m.r - 4}" y="${sy(a.y) - 5}" text-anchor="end">${esc(a.label)}</text>` : '');
    s += over;
    for (const p of o.dots || []) { const x = sx(p.x), y = sy(p.y); if (x < m.l - 1 || x > W - m.r + 1 || y < m.t - 1 || y > H - m.b + 1 || !Number.isFinite(x + y)) continue;
      s += `<circle class="dot f${p.c ?? 0}" cx="${x}" cy="${y}" r="${p.r || 5.5}"/>` + (p.label ? `<text class="lab" x="${x + (x > W * .7 ? -9 : 9)}" y="${y + (p.dy ?? -8)}" text-anchor="${x > W * .7 ? 'end' : 'start'}">${esc(p.label)}</text>` : ''); }
    s += `<text class="lab" x="${(m.l + W - m.r) / 2}" y="${H - 8}" text-anchor="middle">${esc(X.label || '')}</text><g class="hover" hidden><line class="ref" y1="${m.t}" y2="${H - m.b}"/></g>`;
    const box = el('figure', 'plot'), named = lines.filter(l => l.label);
    box.innerHTML = `<figcaption>${rich(o.title || Y.label || '')}</figcaption><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc((o.title || Y.label || 'Plot').replace(/\$/g, ''))}">${s}</svg>`
      + (named.length > 1 ? `<p class="key">${named.map(l => `<span><i class="b${l.c}${l.dash ? ' dash' : ''}"></i>${esc(l.label)}</span>`).join('')}</p>` : '');
    const svg = box.querySelector('svg'), tip = el('div', 'tip'); tip.hidden = true; box.append(tip);
    const hv = svg.querySelector('.hover'), bar = hv.querySelector('line');
    svg.onpointermove = e => {
      const r = svg.getBoundingClientRect(), px = (e.clientX - r.left) * W / r.width;
      if (px < m.l || px > W - m.r) return svg.onpointerleave();
      const f = (px - m.l) / (W - m.r - m.l), x = X.log ? X.min * (X.max / X.min) ** f : X.min + f * (X.max - X.min);
      const at = l => { const i = l.pts.findIndex((p, k) => k && (p[0] - x) * (l.pts[k - 1][0] - x) <= 0); if (i < 1) return NaN; const [a, b] = [l.pts[i - 1], l.pts[i]]; return a[1] + (b[1] - a[1]) * (b[0] === a[0] ? 0 : (x - a[0]) / (b[0] - a[0])); };
      const rows = lines.map(l => [l, at(l)]).filter(q => Number.isFinite(q[1]));
      bar.setAttribute('x1', px); bar.setAttribute('x2', px); hv.removeAttribute('hidden');
      tip.innerHTML = `<b>${esc(X.short || X.label || 'x')}: ${num(x, 3)}</b>` + rows.map(([l, y]) => `<span><i class="b${l.c}"></i>${esc(l.label || Y.short || Y.label || '')} ${num(y, 3)}</span>`).join('');
      tip.hidden = !rows.length; tip.style.left = clamp((e.clientX - r.left) + (px > W / 2 ? -tip.offsetWidth - 12 : 12), 0, r.width - tip.offsetWidth) + 'px';
    };
    svg.onpointerleave = () => { tip.hidden = true; hv.setAttribute('hidden', ''); };
    return box;
  }

  /* ---------- what draw() can use ---------- */
  function pen(body) {
    let row = null;
    const wide = e => { row = null; body.append(e); return e; }, side = e => { if (!row) { row = el('div', 'lab-row'); body.append(row); } row.append(e); return e; };
    return {
      num, rich, esc,
      plot: o => side(plot(o)),
      /* free drawing. Classes: line c0..c4, fill f0..f4, ref, axis, grid, txt lab mid big, soft, live (energised), dead, bad, ok */
      svg: (w, h, markup, o = {}) => { const f = el('figure', 'draw'); f.innerHTML = (o.title ? `<figcaption>${rich(o.title)}</figcaption>` : '') + `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(o.label || o.title || 'Drawing')}"${o.min ? ` style="min-width:${o.min}px"` : ''}>${markup}</svg>`; if (o.min) f.classList.add('scroll'); return o.wide ? wide(f) : side(f); },
      /* result tiles: [label, value, unit, tone] */
      out: list => wide(el('dl', 'tiles', list.filter(Boolean).map(([l, v, u, t]) => `<div${t ? ` class="${t}"` : ''}><dt>${rich(l)}</dt><dd>${typeof v === 'number' ? num(v) : rich(v)}${u ? ` <small>${esc(u)}</small>` : ''}</dd></div>`).join(''))),
      table: (head, rows, o = {}) => wide(el('div', 'tablewrap', `<table class="lab-table">${o.title ? `<caption>${rich(o.title)}</caption>` : ''}<thead><tr>${head.map(h => `<th>${rich(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r, i) => `<tr${[].concat(o.hi ?? []).includes(i) ? ' class="hi"' : ''}>${r.map(c => `<td>${typeof c === 'number' ? num(c) : rich(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`)),
      /* solution steps: {t: title, m: LaTeX or list of LaTeX, say: text, tone} */
      steps: list => wide(el('ol', 'calc', list.filter(Boolean).map(s => `<li${s.tone ? ` class="${s.tone}"` : ''}><b>${rich(s.t)}</b>${[].concat(s.m || []).map(m => `<span class="fx">${katex.renderToString(m, { throwOnError: false, displayMode: true })}</span>`).join('')}${s.say ? `<p>${rich(s.say)}</p>` : ''}</li>`).join(''))),
      say: (text, tone = '') => wide(el('p', 'say ' + tone, rich(text))),
    };
  }

  /* ---------- a figure on the page ---------- */
  function mount(fig, sec) {
    const es = L(), box = el('div', 'lab'), v = {}, ctl = el('div', 'controls'), body = el('div', 'lab-body'), sync = [];
    box.id = 'fig-' + fig.id;
    box.append(el('p', 'lab-title', `<span>${es ? 'Pruébalo' : 'Try it'}</span> ${rich(fig.title)}`));
    if (fig.lead) box.append(el('p', 'lab-lead', rich(fig.lead)));
    const paint = () => { body.replaceChildren(); try { fig.draw({ ...v }, pen(body)); } catch (e) { console.error('figure ' + fig.id, e); body.append(el('p', 'say bad', 'This figure failed: ' + esc(e.message))); }
      for (const [c, w] of sync) w.hidden = c.when ? !c.when(v) : false; };
    let timer = 0;
    const later = () => { cancelAnimationFrame(timer); timer = requestAnimationFrame(paint); };
    for (const c of fig.controls || []) {
      v[c.id] = c.value ?? (c.options ? c.options[0][0] : c.check ? false : c.min);
      const w = el(c.options ? 'fieldset' : 'label', 'ctl' + (c.options && c.options.length > 3 ? ' row' : ''));
      let set;
      if (c.options) {
        w.append(el('legend', '', rich(c.label)));
        const g = el('div', 'seg'); w.append(g);
        const bs = c.options.map(([val, lab]) => { const b = el('button', '', rich(lab)); b.type = 'button'; b.onclick = () => { v[c.id] = val; set(); later(); }; g.append(b); return b; });
        set = () => bs.forEach((b, i) => { const on = c.options[i][0] === v[c.id]; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
      } else if (c.check) {
        const i = el('input'); i.type = 'checkbox'; i.onchange = () => { v[c.id] = i.checked; later(); }; w.classList.add('chk'); w.append(i, el('span', '', rich(c.label))); set = () => { i.checked = v[c.id]; };
      } else {
        const out = el('output'), i = el('input'), top = el('span', 'cap', rich(c.label));
        i.type = 'range'; i.min = c.min; i.max = c.max; i.step = c.step || (c.max - c.min) / 100;
        const show = () => { out.textContent = (c.fmt ? c.fmt(v[c.id]) : num(v[c.id], 4).replace(/([.,]\d*?)0+$/, '$1').replace(/[.,]$/, '')) + (c.unit ? ' ' + c.unit : ''); };
        i.oninput = () => { v[c.id] = +i.value; show(); later(); };
        set = () => { i.value = v[c.id]; show(); };
        top.append(out); w.append(top, i);
        if (c.play) {  /* seconds from one end to the other */
          const b = el('button', 'play', '▶'); b.type = 'button'; b.setAttribute('aria-label', es ? 'Animar' : 'Animate'); let on = 0;
          const stop = () => { on = 0; b.textContent = '▶'; };
          b.onclick = () => { if (on) return stop(); if (v[c.id] >= c.max - 1e-9) v[c.id] = c.min; on = performance.now(); b.textContent = '❚❚'; let last = on;
            const tick = t => { if (!on || !box.isConnected) return; v[c.id] = Math.min(c.max, v[c.id] + (c.max - c.min) * (t - last) / 1000 / c.play); last = t; set(); paint(); if (v[c.id] >= c.max) { if (c.loop) v[c.id] = c.min; else return stop(); } requestAnimationFrame(tick); }; requestAnimationFrame(tick); };
          top.prepend(b);
        }
      }
      sync.push([c, w, set]); ctl.append(w);
    }
    const load = o => { Object.assign(v, o); sync.forEach(s => s[2]()); paint(); };
    if (fig.presets) { const p = el('div', 'presets', `<span>${es ? 'Casos' : 'Cases'}:</span>`); for (const [lab, o] of fig.presets) { const b = el('button', '', rich(lab)); b.type = 'button'; b.onclick = () => load(o); p.append(b); } box.append(p); }
    if (fig.controls?.length) box.append(ctl);
    box.append(body);
    /* questions to predict first: [{q, options, answer, why, set}] */
    if (fig.ask) { const a = el('div', 'ask'); box.append(a); let k = 0;
      const next = () => { const q = fig.ask[k]; a.replaceChildren(el('p', '', `<b>${es ? 'Predice' : 'Predict'} ${k + 1}/${fig.ask.length}.</b> ` + rich(q.q))); const r = el('div', 'seg'); a.append(r);
        q.options.forEach((o, i) => { const b = el('button', '', rich(o)); b.type = 'button'; b.onclick = () => { [...r.children].forEach((x, j) => { x.disabled = true; x.classList.toggle('right', j === q.answer); }); if (i !== q.answer) b.classList.add('wrong');
          a.append(el('p', i === q.answer ? 'say ok' : 'say bad', `<b>${i === q.answer ? (es ? 'Correcto.' : 'Right.') : 'No.'}</b> ` + rich(q.why))); if (q.set) load(q.set);
          if (fig.ask.length > 1) { const n = el('button', 'btn alt', es ? 'Otra' : 'Next question'); n.type = 'button'; n.onclick = () => { k = (k + 1) % fig.ask.length; next(); }; a.append(n); } }; r.append(b); }); };
      next(); }
    sync.forEach(s => s[2]()); paint();
    /* place it after the block whose text holds fig.after, else before the sources at the end */
    const kids = [...sec.children], hit = fig.after && kids.find(k => k.matches('p,h3,ul,ol,div,table,.math') && !k.matches('.links,.native,.lab') && k.textContent.includes(fig.after));
    if (fig.after && !hit) console.error(`figure ${fig.id}: "${fig.after}" is not in section ${sec.id}`);
    if (hit) { let e = hit; while (e.nextElementSibling?.classList.contains('lab')) e = e.nextElementSibling; e.after(box); }
    else { const end = kids.findLast(k => k.matches('p,ul,ol,div,table,pre') && !k.matches('.src,.check')); end ? end.after(box) : sec.append(box); }
  }
  return {
    fig: f => figs.push(f), num, rich, clamp, list: figs,
    root(f, a, b, n = 80) { let fa = f(a); for (let i = 0; i < n; i++) { const m = (a + b) / 2, fm = f(m); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; },
    start() { /* a figure is built when its section comes near the screen */
      const secs = new Map(); for (const f of figs) { const s = document.getElementById(f.topic); if (!s) { console.error(`figure ${f.id}: no section ${f.topic}`); continue; } secs.set(s, [...(secs.get(s) || []), f]); }
      const build = s => { const l = secs.get(s); if (!l) return; secs.delete(s); l.forEach(f => mount(f, s)); };
      const io = new IntersectionObserver(l => l.forEach(x => { if (x.isIntersecting) { io.unobserve(x.target); build(x.target); } }), { rootMargin: '900px 0px' });
      const t = location.hash && document.getElementById(location.hash.slice(1).replace(/^fig-/, ''));
      for (const s of [...secs.keys()]) s === t ? build(s) : io.observe(s);
      addEventListener('beforeprint', () => [...secs.keys()].forEach(build));
      Lab.all = () => [...secs.keys()].forEach(build);
    },
  };
})();
