/* Quiz: practice (answer checked at once) and exam (score at the end, marks can be taken off for wrong answers). Needs quizcore.js. */
const box = document.getElementById('quiz');

/* ---------- set-up ---------- */
function setup() {
  const want = location.hash.slice(1), only = D.topics.some(t => t.id === want) ? want : null;
  const count = f => D.questions.filter(f).length;
  const topics = D.topics.filter(t => count(q => q.topic === t.id)).map(t => h('label', {}, h('input', { type: 'checkbox', name: 'topic', value: t.id, checked: only ? t.id === only : !t.review }),
    h('span', {}, t.title + ' ', h('small', {}, `${count(q => q.topic === t.id)}${t.review ? ', review' : ''}`))));
  const types = Object.keys(kinds).filter(k => count(q => q.type === k)).map(k => h('label', {}, h('input', { type: 'checkbox', name: 'type', value: k, checked: true }),
    h('span', {}, kinds[k] + ' ', h('small', {}, count(q => q.type === k)))));
  const which = h('select', { ariaLabel: 'Which questions' }, h('option', { value: 'all' }, 'All questions'), h('option', { value: 'new' }, 'Not tried yet'), h('option', { value: 'wrong' }, 'Not right last time'));
  const n = h('select', { ariaLabel: 'How many' }, [10, 20, 40, 0].map(k => h('option', { value: k }, k ? `${k} questions` : 'No limit')));
  const pen = h('select', {}, PENALTY.map(([v, l]) => h('option', { value: v, selected: D.penalty ? v.startsWith('0.33') : v === '0' }, l)));
  const info = h('p', { className: 'hint' }), go = h('button', { className: 'btn', type: 'submit' }, 'Start');
  const modes = [['practice', 'Practice: check each answer at once'], ['exam', 'Exam: score at the end']].map(([v, l], i) =>
    h('label', {}, h('input', { type: 'radio', name: 'mode', value: v, checked: i === 0 }), l));
  const penRow = h('div', {}, h('label', { className: 'row' }, 'Marks for each wrong answer ', pen),
    h('p', { className: 'hint' }, (D.penalty ? 'Wrong answers probably lose marks in this exam. The size is not known, so −1/3 is only a starting value. ' : '') + 'A right answer scores 1 and a blank scores 0.'));
  const form = h('form', { className: 'panel' },
    h('fieldset', {}, h('legend', {}, 'Topics'), h('div', { className: 'checks' }, topics)),
    h('fieldset', {}, h('legend', {}, 'Question types'), h('div', { className: 'checks' }, types)),
    h('fieldset', {}, h('legend', {}, 'Which and how many'), h('div', { className: 'row' }, which, n)),
    h('fieldset', { className: 'radios' }, h('legend', {}, 'Mode'), modes, penRow), info, go);
  const chosen = name => [...form.querySelectorAll(`[name=${name}]:checked`)].map(i => i.value);
  const pool = () => { const t = chosen('topic'), k = chosen('type');
    return D.questions.filter(q => t.includes(q.topic) && k.includes(q.type) && (which.value === 'all' || (which.value === 'new' ? !log[q.id] : log[q.id] && log[q.id] !== 'right'))); };
  const refresh = () => { const p = pool().length, m = +n.value ? Math.min(+n.value, p) : p;
    info.textContent = p ? `${m} of ${p} matching questions, in random order.` : 'No question matches this selection.'; go.disabled = !p; penRow.hidden = chosen('mode')[0] !== 'exam'; };
  form.onchange = refresh;
  form.onsubmit = e => { e.preventDefault(); const p = shuffle(pool()); run(+n.value ? p.slice(0, +n.value) : p, chosen('mode')[0], +pen.value); };
  refresh();
  const tried = D.questions.filter(q => log[q.id]), right = tried.filter(q => log[q.id] === 'right').length;
  box.replaceChildren(tried.length ? h('p', { className: 'hint' }, `Tried ${tried.length} of ${D.questions.length}. Right at the last try: ${right}.`) : '', form);
}

/* ---------- run ---------- */
function run(list, mode, penalty) {
  const start = Date.now(), order = list.map(q => q.options ? shuffle(q.options.keys()) : null), reply = [], result = [], shown = [];
  let at = 0;
  const show = () => {
    const q = list[at], done = mode === 'practice' && !!shown[at], last = at === list.length - 1;
    const check = () => { shown[at] = true; if (q.type !== 'open') { result[at] = grade(q, reply[at]); keep(q, result[at]); } show(); };
    const next = () => { if (last) finish(); else { at++; show(); } };
    const act = [];
    if (mode === 'practice' && !done) act.push(h('button', { className: 'btn', type: 'submit' }, q.type === 'open' ? 'Show answer' : 'Check'));
    else if (mode === 'exam' || q.type !== 'open' || result[at]) act.push(h('button', { className: 'btn', type: 'submit' }, last ? 'Finish' : 'Next'));
    if (at) act.push(h('button', { className: 'btn alt', type: 'button', onclick: () => { at--; show(); } }, 'Back'));
    act.push(h('button', { className: 'btn alt', type: 'button', onclick: finish }, 'Stop and see the score'));
    const form = h('form', { className: 'panel', onsubmit: e => { e.preventDefault(); mode === 'practice' && !done ? check() : next(); } },
      h('div', { className: 'qmeta' }, h('span', {}, `Question ${at + 1} of ${list.length}`), h('span', {}, `${topicName(q.topic)} · ${kinds[q.type]}`)),
      h('div', { className: 'meter' }, h('i', { style: `width:${100 * (at + 1) / list.length}%` })), h(D.rich ? 'div' : 'p', { className: 'q' }, tx(q.q)),
      field(q, order[at], reply[at], v => { reply[at] = v; }, done),
      done ? h('div', { className: 'answer', ariaLive: 'polite' }, result[at] ? verdict(result[at]) : null, solution(q),
        q.type === 'open' && !result[at] ? selfGrade(v => { result[at] = v; keep(q, v); show(); }) : null) : null,
      h('div', { className: 'row', style: 'margin-top:1rem' }, act));
    box.replaceChildren(form);
    (form.querySelector('input[type=text]:not(:disabled)') || form.querySelector('[type=submit]'))?.focus({ preventScroll: true });
  };
  const finish = () => {
    const minutes = Math.max(1, Math.round((Date.now() - start) / 6e4));
    if (mode === 'exam') list.forEach((q, i) => { if (q.type !== 'open') { result[i] = grade(q, reply[i]); keep(q, result[i]); } });
    const rows = list.map((q, i) => ({ q, i })).filter(({ i }) => mode === 'exam' || shown[i]);
    const draw = () => {
      const c = k => rows.filter(({ i }) => result[i] === k).length, right = c('right'), partly = c('partly'), wrong = c('wrong');
      const pending = rows.filter(({ i }) => !result[i]).length, marks = right + 0.5 * partly - (mode === 'exam' ? penalty * wrong : 0), max = rows.length - pending;
      const head = h('div', { className: 'panel' }, h('h2', { style: 'margin:0' }, 'Result'),
        h('p', { className: 'score' }, max ? `${fmt(marks)} / ${max}` : 'No score yet'),
        h('p', {}, `${right} right, ${partly ? partly + ' partly right, ' : ''}${wrong} wrong, ${c('blank')} blank, in ${minutes} min.`
          + (mode === 'exam' && penalty && wrong ? ` Wrong answers cost ${fmt(penalty * wrong)}.` : '')),
        pending ? h('p', {}, `${pending} written ${pending === 1 ? 'answer' : 'answers'} below still to grade yourself.`) : null,
        h('div', { className: 'row' }, h('button', { className: 'btn', type: 'button', onclick: setup }, 'New quiz'),
          wrong + partly + c('blank') ? h('button', { className: 'btn alt', type: 'button', onclick: () => run(shuffle(rows.filter(({ i }) => result[i] && result[i] !== 'right').map(r => r.q)), 'practice', 0) }, 'Practise the ones I missed') : null));
      const items = rows.map(({ q, i }) => h('div', { className: 'review-item' }, h(D.rich ? 'div' : 'p', {}, h('b', {}, tx(`${i + 1}. ${q.q}`))), result[i] ? verdict(result[i]) : null,
        q.options ? field(q, order[i], reply[i], () => {}, true) : q.type === 'numeric' && !blank(q, reply[i]) ? h('p', {}, `You wrote ${reply[i]} ${q.unit === 'ratio' ? '' : q.unit}`) : null,
        solution(q), q.type === 'open' && !result[i] ? selfGrade(v => { result[i] = v; keep(q, v); draw(); }) : null));
      box.replaceChildren(head, rows.length ? h('div', { className: 'panel' }, items) : '');
    };
    draw();
    scrollTo(0, 0);
  };
  show();
}
addEventListener('hashchange', setup);
setup();
