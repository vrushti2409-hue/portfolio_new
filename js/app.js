/* Menu, one-page scrolling, detail pages and back-to-top.
   Uses pages (render.js) and detailView (detail.js). */

const app = document.getElementById('app');
const nv = document.getElementById('nv');
const bg = document.getElementById('bg');

const tb = document.createElement('button');
tb.id = 'tb';
tb.setAttribute('aria-label', 'Back to top');
tb.textContent = '↑';
tb.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
document.body.appendChild(tb);

const MAIN = ['home', 'about', 'work', 'strategise', 'connect'];
let view = '';

function mainHTML() {
  return MAIN.map(id => `<div id="s-${id}" class="sec-anchor">${pages[id]()}</div>`).join('');
}

function observe() {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.1 });
  app.querySelectorAll('.rv:not(.in)').forEach(e => io.observe(e));
}

function setOn(r) {
  document.querySelectorAll('nav a').forEach(a => a.classList.toggle('on', a.dataset.r === r));
}

function spy() {
  tb.classList.toggle('show', view === 'main' && window.scrollY > 700);
  if (view !== 'main') return;
  let cur = 'home';
  MAIN.forEach(id => {
    const e = document.getElementById('s-' + id);
    if (e && e.getBoundingClientRect().top <= 160) cur = id;
  });
  setOn(cur);
}

function closeMenu() {
  nv.classList.remove('open');
  bg.setAttribute('aria-expanded', 'false');
}

function go() {
  const h = (location.hash || '#home').slice(1);
  closeMenu();

  const d = detailView(h);
  if (d) {
    app.innerHTML = `<div class="fade">${d.html}</div>`;
    view = 'detail';
    setOn(d.nav);
    window.scrollTo({ top: 0, behavior: 'auto' });
    observe();
    const t = app.querySelector('h1');
    document.title = (t ? t.textContent.slice(0, 60) + ' — ' : '') + 'Vrushti Shah';
    spy();
    return;
  }

  const id = MAIN.includes(h) ? h : 'home';
  let fresh = false;
  if (view !== 'main') {
    app.innerHTML = `<div class="fade">${mainHTML()}</div>`;
    view = 'main';
    fresh = true;
    observe();
    document.title = 'Vrushti Shah — Creative Strategist';
  }
  const el = document.getElementById('s-' + id);
  if (id === 'home') window.scrollTo({ top: 0, behavior: fresh ? 'auto' : 'smooth' });
  else if (el) el.scrollIntoView({ behavior: fresh ? 'auto' : 'smooth' });
  spy();
}

document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || view !== 'main') return;
  const id = a.getAttribute('href').slice(1);
  if (!MAIN.includes(id)) return;
  e.preventDefault();
  history.replaceState(null, '', '#' + id);
  closeMenu();
  if (id === 'home') window.scrollTo({ top: 0, behavior: 'smooth' });
  else document.getElementById('s-' + id).scrollIntoView({ behavior: 'smooth' });
});

addEventListener('scroll', spy, { passive: true });
bg.onclick = () => bg.setAttribute('aria-expanded', nv.classList.toggle('open'));
addEventListener('hashchange', go);
go();
