/* Theme, table of contents highlight and the progress store shared by all pages. */
const Store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('finals-' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('finals-' + k, JSON.stringify(v)); } catch { /* private mode: nothing is kept */ } },
};
const pageData = () => JSON.parse(document.getElementById('data').textContent);
document.getElementById('theme').onclick = () => {
  const root = document.documentElement;
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
  try { localStorage.setItem('finals-theme', root.dataset.theme); } catch { /* ignore */ }
};
const toc = [...document.querySelectorAll('.toc a')];
if (toc.length) {
  const secs = toc.map(a => document.getElementById(a.hash.slice(1)));
  const mark = () => {
    let k = 0;
    secs.forEach((s, i) => { if (s.getBoundingClientRect().top < 120) k = i; });
    toc.forEach((a, i) => a.classList.toggle('on', i === k));
  };
  addEventListener('scroll', mark, { passive: true });
  mark();
}
/* Live build progress, only on the local preview server (local/serve.py). */
function watchStatus(show) {
  if (!['localhost', '127.0.0.1'].includes(location.hostname)) return;
  const get = () => fetch('status.json').then(r => r.ok ? r.json() : null).then(s => s?.subjects && show(s.subjects)).catch(() => {});
  get();
  setInterval(get, 30000);
}
