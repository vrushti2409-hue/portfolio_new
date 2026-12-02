/* Builds the five sections of the one-page site, plus small helpers
   that detail.js also uses. */

const ph = (text, cls = '') => `<div class="ph ${cls}">${text}</div>`;
const L = (items) => `<ul class="pl">${items.map(x => `<li>${x}</li>`).join('')}</ul>`;
const chips = (items) => `<div class="chips">${items.map(x => `<span class="chip">${x}</span>`).join('')}</div>`;
const plain = (t) => String(t).replace(/&amp;/g, '&');
const row = (label, html) => html ? `<div class="lbl"><span class="lab">${label}</span><div>${html}</div></div>` : '';

/* If a photo file is missing, swap it for a placeholder. */
function imgFail(el) {
  const d = document.createElement('div');
  d.className = 'ph';
  d.textContent = el.dataset.ph || 'Image coming soon';
  if (el.dataset.ratio) d.style.aspectRatio = el.dataset.ratio;
  el.replaceWith(d);
}

function projectCard(p, i) {
  const cover = p.cover
    ? `<img src="${p.cover}" alt="${plain(p.title)}" style="object-position:${p.coverPos || '50% 35%'}" onerror="imgFail(this)" data-ph="Project visual · upload image">`
    : ph('Project visual · upload image');
  return `<a class="card pc rv" href="#p-${p.id}"><div class="fr">${cover}</div>` +
    `<span class="lab" style="display:block;margin-top:14px">0${i + 1} · ${p.category}</span>` +
    `<h3>${p.title}</h3><span class="btn">View project <span>→</span></span></a>`;
}

function conceptRow(c, i) {
  return `<a class="cn rv" href="#c-${c.id}"><span class="num">${String(i + 1).padStart(2, '0')}</span>` +
    `<div><span class="lab">${c.brand}</span><h3>${c.title}</h3></div>` +
    `<span class="lab">${c.category}</span></a>`;
}

const pages = {

  home: () => `<div class="wrap hero2"><h1 class="hl">Turning Strategy<br class="dbr"> and Creativity<br class="dbr"> into Business <span class="acc">impact.<svg viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true"><path d="M3 9 C 45 2, 100 13, 197 4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></span></h1>` +
    `<div class="hrow"><div><p class="hand" style="font-size:2rem;margin:0">Thinking beyond the obvious.</p></div>` +
    `<div><p>A creative mind exploring the intersection of creativity, strategy and business.</p></div></div></div>`,

  about: () => {
    const portrait = `<img class="pt" src="${ABOUT.portrait}" alt="Portrait of Vrushti Shah" onerror="imgFail(this)" data-ph="Portrait · upload your photo" data-ratio="4/5">`;
    const intro = `<section><div class="wrap"><p class="lab">02 · A Little About Me</p>` +
      `<h1 style="margin:16px 0 40px;font-size:clamp(1.7rem,5.4vw,4.6rem);white-space:nowrap">${ABOUT.heading}</h1>` +
      `<div class="two"><div>${portrait}</div><div>` +
      `<p style="font-size:1.1rem">${ABOUT.intro}</p><p>${ABOUT.process}</p>` +
      `<div style="margin-top:36px;padding-top:24px;border-top:1px solid var(--sa)"><p class="lab">Education</p>` +
      `<h2 style="margin:10px 0 8px;font-size:clamp(1.8rem,3vw,2.5rem)">${ABOUT.education.school}</h2>` +
      `<p style="font-size:1.05rem;margin:0">${ABOUT.education.degree}</p></div>` +
      `</div></div></div></section>`;

    const timeline = `<section class="rule"><div class="wrap two"><div class="stk"><p class="lab">Professional journey</p>` +
      `<h2 style="margin-top:12px">How I got here.</h2></div><div class="tl">` +
      TIMELINE.map((j, i) => `<div class="rv ${j.current ? 'cur' : ''}"><span class="lab">0${i + 1} · ${j.when || '&nbsp;'}</span>` +
        `<h3 style="margin:6px 0 2px">${j.org}</h3><p style="color:var(--ta);font-weight:500">${j.role}</p>` +
        `${j.points.length ? L(j.points) : ''}</div>`).join('') +
      `</div></div></section>`;

    const strengths = `<section class="rule"><div class="wrap"><p class="lab">What I bring to the table</p>` +
      `<div class="str" style="margin-top:20px">` +
      STRENGTHS.map((s, i) => `<div class="rv"><span class="lab">0${i + 1}</span><h3>${s}</h3></div>`).join('') +
      `</div></div></section>`;

    const skills = `<section class="rule"><div class="wrap two"><div><p class="lab">Skills &amp; tools</p></div><div>` +
      SKILLS.map(g => `<p class="lab">${g.label}</p>${chips(g.items)}`).join('') +
      `</div></div></section>`;

    const beyond = `<section class="rule"><div class="wrap two"><div><p class="lab">Beyond work</p><span class="hand">outside the brief</span></div>` +
      `<div><div class="chips">` +
      INTERESTS.map(x => `<a class="chip" href="#i-${x.id}">${x.title}${x.subtitle ? ' — ' + x.subtitle : ''}<span>→</span></a>`).join('') +
      `</div></div></div></section>`;

    return intro + timeline + strengths + skills + beyond;
  },

  work: () => `<section><div class="wrap"><p class="lab">03 · Things I’ve Made</p>` +
    `<h1 style="margin:16px 0 18px">Things I’ve Made</h1>` +
    `<p style="max-width:52ch;margin-bottom:60px">Films, photography and strategy: academic projects, each with its own story.</p>` +
    `<div class="grid">${PROJECTS.map(projectCard).join('')}</div></div></section>`,

  strategise: () => `<section><div class="wrap"><p class="lab">04 · Idea journal</p>` +
    `<h1 style="margin:16px 0 18px">If I Were to Strategise</h1>` +
    `<p class="hand">Independent Concepts &amp; Strategic Explorations</p>` +
    `<p style="max-width:56ch;margin:20px 0 40px">Speculative thinking from a strategist’s notebook. These are independent concepts, not campaigns commissioned or executed by the brands.</p>` +
    `<div class="cl">${CONCEPTS.map(conceptRow).join('')}</div></div></section>`,

  connect: () => `<section><div class="wrap" style="min-height:50vh"><p class="lab">05 · Let’s Connect</p>` +
    `<div class="cx"><h1 style="margin:0;max-width:13ch">Let’s build<br> something.</h1><div>` +
    `<p class="lab">Email</p><a class="big" href="mailto:vrushti2409@gmail.com">vrushti2409@gmail.com</a>` +
    `<p class="lab" style="margin-top:44px">LinkedIn</p>` +
    `<a class="big" href="https://www.linkedin.com/in/vrushti-shah-b1a161281/" target="_blank" rel="noopener">Vrushti Shah ↗</a>` +
    `</div></div></div></section>`
};
