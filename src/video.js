const { subj, lang, videos } = pageData(), $ = id => document.getElementById(id);
const el = $('video'), seen = Store.get('seen-' + subj, {}), pos = Store.get('pos-' + subj, {});
const clock = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
let cur = null, saved = 0;

function marks() {
  document.querySelectorAll('.videos li').forEach(li => {
    li.classList.toggle('on', li.dataset.id === cur?.id);
    li.querySelector('.seen').textContent = seen[li.dataset.id] ? ' · watched' : '';
  });
}
function rate(r) {
  el.defaultPlaybackRate = el.playbackRate = r;
  Store.set('speed', r);
  document.querySelectorAll('.speed button').forEach(b => b.classList.toggle('on', +b.dataset.r === r));
}
function seek(t) { el.readyState ? el.currentTime = t : el.addEventListener('loadedmetadata', () => { el.currentTime = t; }, { once: true }); }
function load(v, t, play) {
  if (cur !== v) {
    cur = v;
    el.innerHTML = '';
    el.poster = v.poster;
    el.src = v.file;
    const tr = document.createElement('track');
    Object.assign(tr, { kind: 'subtitles', srclang: lang, label: lang === 'es' ? 'Español' : 'English', src: v.vtt });
    el.append(tr);
    $('vtitle').textContent = v.title;
    $('chapters').replaceChildren(...v.chapters.map(c => {
      const li = document.createElement('li'), b = document.createElement('button'), tm = document.createElement('time');
      b.type = 'button'; tm.textContent = clock(c.t); b.append(tm, c.title); b.onclick = () => { seek(c.t); el.play(); };
      li.append(b);
      return li;
    }));
    rate(Store.get('speed', 1));
    marks();
  }
  if (t) seek(t);
  if (play) el.play().catch(() => {});
}
/* #va-1 or #va-1@290 opens that video, at that second */
function fromHash() {
  const [id, t] = location.hash.slice(1).split('@'), v = videos.find(x => x.id === id);
  if (v) { load(v, t ? +t : pos[v.id]); scrollTo(0, 0); }
  return v;
}
for (const r of [1, 1.25, 1.5, 1.75, 2]) {
  const b = document.createElement('button');
  b.type = 'button'; b.dataset.r = r; b.textContent = r + '×'; b.onclick = () => rate(r);
  document.querySelector('.speed').append(b);
}
document.querySelectorAll('.videos .pick').forEach(b => {
  b.onclick = () => {
    const v = videos.find(x => x.id === b.closest('li').dataset.id);
    history.replaceState(null, '', '#' + v.id);
    load(v, pos[v.id], true);
    el.scrollIntoView({ block: 'nearest' });
  };
});
el.addEventListener('timeupdate', () => {
  const k = cur.chapters.findLastIndex(c => c.t <= el.currentTime + 0.3);
  document.querySelectorAll('#chapters button').forEach((b, i) => b.classList.toggle('on', i === k));
  if (Math.abs(el.currentTime - saved) > 5) {
    saved = el.currentTime;
    const near = el.duration && el.currentTime > 0.93 * el.duration;
    pos[cur.id] = near ? 0 : Math.floor(saved);
    Store.set('pos-' + subj, pos);
    if (near && !seen[cur.id]) { seen[cur.id] = 1; Store.set('seen-' + subj, seen); marks(); }
  }
});
addEventListener('hashchange', fromHash);
if (!fromHash()) { const v = videos.find(x => !seen[x.id]) || videos[0]; load(v, pos[v.id]); }
watchStatus(all => {
  document.querySelectorAll('.videos .note').forEach(e => e.remove());
  for (const [id, text] of Object.entries(all[subj]?.videos ?? {})) {
    const li = document.getElementById(id);
    if (!li) continue;
    const p = document.createElement('p');
    p.className = 'vt note'; p.textContent = text; li.append(p);
  }
});
