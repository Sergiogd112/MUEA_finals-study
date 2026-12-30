const today = new Date(); today.setHours(0, 0, 0, 0);
document.querySelectorAll('.days').forEach(e => {
  const [y, m, d] = e.dataset.date.split('-').map(Number);
  const n = Math.round((new Date(y, m - 1, d) - today) / 864e5);
  e.textContent = n > 1 ? `in ${n} days` : n === 1 ? 'tomorrow' : n === 0 ? 'today' : 'done';
});
const info = pageData();
document.querySelectorAll('.progress').forEach(e => {
  const s = e.dataset.subj, log = Store.get('quiz-' + s, {}), seen = Store.get('seen-' + s, {});
  const last = info[s].ids.map(i => log[i]).filter(Boolean), right = last.filter(r => r === 'right').length;
  const v = info[s].vids.filter(i => seen[i]).length;
  const k = Store.get('known-' + s, {}), n = info[s].topics.filter(i => k[i]).length;
  if (last.length || v || n) e.textContent = `${v} of ${info[s].vids.length} videos watched. ${right} of ${info[s].ids.length} questions right at the last try. ${n} of ${info[s].topics.length} topics known.`;
});
watchStatus(all => {
  for (const [id, s] of Object.entries(all)) {
    const card = document.querySelector(`.cards li[data-subj="${id}"]`);
    if (!card) continue;
    card.querySelector('.build')?.remove();
    if (s.finished) continue;
    const box = document.createElement('div'), add = (text, cls) => { const p = document.createElement('p'); p.textContent = text; if (cls) p.className = cls; box.append(p); };
    box.className = 'build';
    add(s.ready, 'okline');
    add(s.building);
    const m = document.createElement('div'), i = document.createElement('i');
    m.className = 'meter'; m.setAttribute('role', 'progressbar'); m.setAttribute('aria-valuenow', s.pct); m.setAttribute('aria-valuemin', 0); m.setAttribute('aria-valuemax', 100); m.setAttribute('aria-label', 'Build progress');
    i.style.width = s.pct + '%'; m.append(i); box.append(m);
    const line = [];
    if (s.total) line.push(`${s.done} of ${s.total} videos done`);
    if (s.now) line.push(s.now);
    if (s.failed?.length) line.push(`Video ${s.failed.join(', ')} failed`);
    if (s.eta) {
      const d = new Date(Math.ceil(s.eta / 300) * 300000), day = d.toDateString() === new Date().toDateString() ? 'today' : d.toLocaleDateString('en-GB', { weekday: 'long' });
      line.push(`${s.rough ? 'Rough estimate' : 'Ready about'}: ${day} ${d.toTimeString().slice(0, 5)}`);
    }
    add(line.join(' · '), 'eta');
    if (s.after) add(s.after);
    card.append(box);
  }
});
