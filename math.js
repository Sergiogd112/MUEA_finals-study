/* Formulas are rendered section by section when they come near the screen: a long summary has over a thousand of them. */
function renderMath(root) {
  const items = [...root.querySelectorAll('.math:not([data-done])')];
  for (const e of items) {
    e.dataset.done = 1;
    katex.render(e.textContent, e, { displayMode: e.dataset.display === '1', throwOnError: false });
  }
  if (items.length) fit(items);
}
/* an inline formula with a piece wider than the screen scrolls on its own instead of widening the page */
function fit(items) {
  const inline = items.filter(e => e.dataset.display === '0');
  const wide = inline.map(e => { const w = (e.closest('p,li,td,th') || e.parentElement).clientWidth; return [...e.querySelectorAll('.base')].some(b => b.offsetWidth > w); });
  inline.forEach((e, i) => e.classList.toggle('wide', wide[i]));
}
const fitAll = () => fit([...document.querySelectorAll('.math[data-done]')]);
const parts = document.querySelectorAll('.lead, .notes section, .sheet .box');
const near = new IntersectionObserver(list => list.forEach(x => {
  if (x.isIntersecting) { near.unobserve(x.target); renderMath(x.target); }
}), { rootMargin: '1200px 0px' });
const target = location.hash && document.getElementById(location.hash.slice(1));
if (target) { renderMath(target); target.scrollIntoView(); }
parts.forEach(p => near.observe(p));
document.fonts.ready.then(fitAll);
addEventListener('resize', fitAll);
addEventListener('beforeprint', () => renderMath(document));
