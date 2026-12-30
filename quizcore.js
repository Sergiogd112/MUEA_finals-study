/* Questions: used by the quiz page and by the checkpoints of the summaries. */
const D = pageData(), KEY = 'quiz-' + D.subj;
const log = Store.get(KEY, {});              // question id -> 'right' | 'partly' | 'wrong', from the last try
const PENALTY = [['0', 'none'], ['0.25', '−1/4'], ['0.3333333', '−1/3'], ['0.5', '−1/2'], ['1', '−1']];
const kinds = { single: 'One answer', multi: 'Select all that apply', numeric: 'Number', open: 'Written answer' };

function h(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) k.startsWith('on') || k in e ? e[k] = v : e.setAttribute(k, v);
  e.append(...kids.flat().filter(x => x !== null && x !== undefined && x !== false));
  return e;
}
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/* Subjects marked "rich" hold HTML and $formulas$ in their questions; the others are plain text. */
function tx(s) {
  if (!D.rich || typeof s !== 'string') return s;
  const e = document.createElement('div');
  e.className = 'rich';
  e.innerHTML = s.replace(/\$\$([\s\S]+?)\$\$|\$([^$]+)\$/g, (_, a, b) => { const p = document.createElement('p'); p.innerHTML = a || b; return katex.renderToString(p.textContent, { displayMode: !!a, throwOnError: false }); });
  return e;
}
const fmt = x => String(+x.toPrecision(4)).replace('-', '−');
const topicName = id => D.topics.find(t => t.id === id).title;

/* "1,5" "1.5" "1 500" "−3" and "1,500" when the comma can only be a thousands separator for the expected size */
function readNumber(s, expected) {
  s = s.trim().replace(/[−–]/g, '-').replace(/[\s\u00a0\u202f]/g, '');
  if (/^[+-]?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s) && Math.abs(expected) >= 1000) s = s.replace(/,/g, '');
  s = s.replace(',', '.');
  return /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(s) ? Number(s) : NaN;
}
/* Inside the tolerance, or the reference correctly rounded to what was typed (two or more significant digits). */
function closeEnough(typed, q) {
  const x = readNumber(typed, q.answer), err = Math.abs(x - q.answer), rel = err / Math.abs(q.answer);
  if (Number.isNaN(x)) return false;
  if (err <= Math.abs(q.answer) * q.tol + 1e-9) return true;
  if (q.tol < 0.005 || rel > 0.02) return false;
  const digits = typed.replace(/e.*$/i, '').replace(/[^\d.,]/g, ''), dec = (digits.split(/[.,]/)[1] || '').length;
  return digits.replace(/[.,]/g, '').replace(/^0+/, '').length >= 2 && Math.abs(x - q.answer) <= 0.5 * 10 ** -dec + 1e-9;
}
const blank = (q, r) => q.type === 'multi' ? !r?.length : r === undefined || r === '';
function grade(q, r) {
  if (q.type === 'open') return null;
  if (blank(q, r)) return 'blank';
  const ok = q.type === 'single' ? r === q.answer
    : q.type === 'multi' ? r.length === q.answer.length && r.every(i => q.answer.includes(i)) : closeEnough(r, q);
  return ok ? 'right' : 'wrong';
}
function keep(q, res) { if (res && res !== 'blank') { log[q.id] = res; Store.set(KEY, log); } }

/* ---------- pieces ---------- */
function field(q, order, r, set, done) {
  if (q.type === 'open') return h('p', { className: 'hint' }, 'Answer aloud or on paper, then compare.');
  if (q.type === 'numeric') return h('div', { className: 'row', style: 'margin-bottom:1rem' },
    h('input', { type: 'text', inputMode: q.answer < 0 ? 'text' : 'decimal', autocomplete: 'off', ariaLabel: 'Your answer', value: r ?? '', disabled: done, oninput: e => set(e.target.value) }), q.unit === 'ratio' ? '(ratio)' : q.unit);
  return h('div', { className: 'opts' }, order.map(i => {
    const sel = q.type === 'single' ? r === i : r?.includes(i), key = q.type === 'single' ? q.answer === i : q.answer.includes(i);
    return h('label', { className: done ? (key ? 'right' : sel ? 'wrong' : '') : '' },
      h('input', { type: q.type === 'single' ? 'radio' : 'checkbox', name: 'opt-' + q.id, checked: !!sel, disabled: done,
        onchange: e => set(r = q.type === 'single' ? i : e.target.checked ? [...(r || []), i] : r.filter(x => x !== i)) }),
      h('span', {}, tx(q.options[i])), done && (sel || key) ? h('em', {}, key ? (sel ? 'right, chosen' : 'right') : 'wrong, chosen') : null);
  }));
}
const keyText = q => q.type === 'numeric' ? `${fmt(q.answer)} ${q.unit === 'ratio' ? '' : q.unit}` : q.type === 'open' ? q.answer
  : [].concat(q.answer).map(i => q.options[i]).join(' | ');
function solution(q) {
  const clock = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
  return [q.type === 'numeric' || q.type === 'open' ? h(D.rich ? 'div' : 'p', {}, h('b', {}, 'Answer: '), tx(keyText(q))) : null, h(D.rich ? 'div' : 'p', {}, tx(q.explanation)),
    h('p', { className: 'hint' }, q.video ? h('a', { href: `${D.subj}.html#${q.video}@${q.t || 0}`, target: '_blank', rel: 'noopener' }, `▶ ${D.videos[q.video]}, ${clock(q.t || 0)}`) : null,
      q.video ? ' · ' : '', h('a', { href: `${D.subj}-summary.html#${q.topic}`, target: '_blank', rel: 'noopener' }, 'Notes'), ` · Source: ${q.source}`)];
}
const words = { right: ['Right', 'good'], partly: ['Partly right', 'poor'], wrong: ['Wrong', 'poor'], blank: ['Left blank', ''] };
const verdict = r => h('p', { className: 'verdict ' + words[r][1] }, words[r][0]);
const selfGrade = done => h('div', { className: 'row' }, 'How was yours? ', [['right', 'Right'], ['partly', 'Partly'], ['wrong', 'Wrong']].map(([v, l]) => h('button', { type: 'button', className: 'btn alt', onclick: () => done(v) }, l)));
