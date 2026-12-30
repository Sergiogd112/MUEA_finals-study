/* Interactive summaries: hidden answers, worked examples step by step, a checkpoint per topic, topics marked as known. */
const ES = D.lang === 'es', T = (en, es) => ES ? es : en;
const notes = document.querySelector('article.notes'), SUM = notes.dataset.kind !== 'formulas';
const known = Store.get('known-' + D.subj, {});

/* ---------- hidden answers: formulas, table cells and answers in bold are covered until they are tapped ---------- */
const COVER = '.math[data-display="1"], td:not(:first-child), .fx';
const coverable = e => !e.closest('.lab, .check') && !e.parentElement.closest(COVER);
function cover(on) {
  notes.classList.toggle('recall', on);
  notes.querySelectorAll(COVER).forEach(e => { if (!coverable(e)) return; e.classList.remove('shown'); if (on) { e.tabIndex = 0; e.setAttribute('role', 'button'); e.setAttribute('aria-label', T('Hidden, press to show', 'Oculto, pulsa para ver')); } else { e.removeAttribute('tabindex'); e.removeAttribute('role'); e.removeAttribute('aria-label'); } });
}
const show = e => { const c = notes.classList.contains('recall') && e.target.closest(COVER); if (!c) return; const top = c.parentElement.closest(COVER) || c; if (!top.classList.contains('shown') && coverable(top)) { e.preventDefault(); top.classList.add('shown'); top.removeAttribute('aria-label'); } };
notes.addEventListener('click', show);
notes.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') show(e); });

/* ---------- worked examples ---------- */
function examples(sec) {
  const start = e => e.matches('p') && /^(Worked example|Same data|Ejemplo resuelto)/i.test(e.textContent.trim()), stop = e => e.matches('h3, .src, .lab, .check') || /^(Common mistakes|Worked example|Choking check\.|Sources?\b|D\d pp?\.|M pp?\.)/.test(e.textContent.trim());
  for (const p of [...sec.children].filter(start)) {
    const steps = [];
    for (let e = p.nextElementSibling; e && !stop(e); e = e.nextElementSibling) e.matches('ul, ol') ? steps.push(...e.children) : steps.push(e);
    if (steps.length < 2) continue;
    let k = 0;
    const bar = h('div', { className: 'stepper' }), last = steps.at(-1).closest('ul, ol') || steps.at(-1);
    const draw = () => {
      steps.forEach((s, i) => s.classList.toggle('later', i >= k));
      bar.replaceChildren(k < steps.length ? h('span', {}, k ? T(`Step ${k} of ${steps.length}. Do the next one on paper first.`, `Paso ${k} de ${steps.length}. Haz el siguiente en papel antes de mirar.`) : T('Try it on paper first, then check it step by step.', 'Inténtalo en papel y compruébalo paso a paso.')) : '',
        k < steps.length ? h('button', { type: 'button', className: 'btn alt', onclick: () => { k++; draw(); } }, T('Show the next step', 'Ver el siguiente paso')) : '',
        k < steps.length ? h('button', { type: 'button', className: 'btn alt', onclick: () => { k = steps.length; draw(); } }, T('Show all', 'Ver todo')) : h('button', { type: 'button', className: 'btn alt', onclick: () => { k = 0; draw(); } }, T('Hide the solution', 'Ocultar la solución')));
    };
    last.after(bar); draw();
    addEventListener('beforeprint', () => { k = steps.length; draw(); });
  }
}

/* ---------- checkpoint: three questions of the topic, first those not right yet ---------- */
function checkpoint(sec) {
  const all = D.questions.filter(q => q.topic === sec.id);
  if (!all.length) return;
  const box = h('div', { className: 'check' }), used = new Set();
  const count = () => all.filter(q => log[q.id] === 'right').length;
  const intro = () => box.replaceChildren(h('p', { className: 'lab-title' }, h('span', {}, T('Check yourself', 'Ponte a prueba')), ' ', T(`${count()} of ${all.length} questions right so far`, `${count()} de ${all.length} preguntas bien hasta ahora`)),
    h('div', { className: 'row' }, h('button', { type: 'button', className: 'btn', onclick: begin }, T('Three questions', 'Tres preguntas')), h('a', { href: `${D.subj}-quiz.html#${sec.id}` }, T('Whole quiz of this topic', 'Todas las preguntas del tema'))));
  function begin() {
    let pool = all.filter(q => !used.has(q.id));
    if (pool.length < 3) { used.clear(); pool = all; }
    const list = shuffle(pool).sort((a, b) => (log[a.id] === 'right') - (log[b.id] === 'right')).slice(0, 3), res = [];
    list.forEach(q => used.add(q.id));
    let at = 0;
    const draw = (reply, done) => {
      const q = list[at], order = q._o ||= q.options ? shuffle(q.options.keys()) : null; let r = reply;
      const next = () => { if (++at < list.length) draw(); else { box.replaceChildren(h('p', { className: 'lab-title' }, h('span', {}, T('Result', 'Resultado')), ` ${res.filter(x => x === 'right').length} / ${list.length}`),
        h('div', { className: 'row' }, h('button', { type: 'button', className: 'btn', onclick: begin }, T('Three more', 'Otras tres')), h('button', { type: 'button', className: 'btn alt', onclick: intro }, T('Close', 'Cerrar')))); } };
      const end = v => { res[at] = v; keep(q, v); };
      const form = h('form', { onsubmit: e => { e.preventDefault(); if (done) return next(); if (q.type !== 'open') end(grade(q, r)); draw(r, true); } },
        h('p', { className: 'lab-title' }, h('span', {}, T('Check yourself', 'Ponte a prueba')), ` ${at + 1} / ${list.length}`), h('div', { className: 'q' }, tx(q.q)),
        field(q, order, r, x => { r = x; }, done),
        done ? h('div', { className: 'answer', ariaLive: 'polite' }, res[at] ? verdict(res[at]) : null, solution(q), q.type === 'open' && !res[at] ? selfGrade(x => { end(x); draw(r, true); }) : null) : null,
        h('div', { className: 'row' }, !done || q.type !== 'open' || res[at] ? h('button', { type: 'submit', className: 'btn' }, done ? T('Next', 'Siguiente') : q.type === 'open' ? T('Show answer', 'Ver respuesta') : T('Check', 'Comprobar')) : null,
          h('button', { type: 'button', className: 'btn alt', onclick: intro }, T('Close', 'Cerrar'))));
      box.replaceChildren(form);
    };
    draw();
  }
  intro();
  sec.append(box);
}

/* ---------- topics marked as known ---------- */
const topicIds = D.topics.map(t => t.id), bar = document.getElementById('studybar');
const tally = () => { const n = topicIds.filter(i => known[i]).length; bar.querySelector('.tally').textContent = T(`${n} of ${topicIds.length} topics known`, `${n} de ${topicIds.length} temas dominados`); bar.querySelector('.meter i').style.width = 100 * n / topicIds.length + '%';
  document.querySelectorAll('.toc a').forEach(a => a.classList.toggle('known', !!known[a.hash.slice(1)])); };
function mark(sec) {
  const b = h('button', { type: 'button', className: 'know' }), paint = () => { b.setAttribute('aria-pressed', !!known[sec.id]); b.textContent = known[sec.id] ? T('✓ I know this', '✓ Lo domino') : T('Mark as known', 'Marcar como dominado'); };
  b.onclick = () => { if (known[sec.id]) delete known[sec.id]; else known[sec.id] = 1; Store.set('known-' + D.subj, known); paint(); tally(); };
  paint(); sec.append(h('p', { className: 'knowrow' }, b));
}

const hide = bar.querySelector('#hide');
hide.onclick = () => { const on = hide.getAttribute('aria-pressed') !== 'true'; hide.setAttribute('aria-pressed', on); hide.textContent = on ? T('Show everything', 'Mostrar todo') : T('Hide the answers', 'Ocultar las respuestas'); cover(on); };
if (SUM) {
  notes.querySelectorAll('section[id]').forEach(s => { examples(s); if (topicIds.includes(s.id)) { checkpoint(s); mark(s); } });
  if (typeof Lab !== 'undefined') Lab.start();
}
tally();
