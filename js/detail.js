/* Builds the detail pages: a project, a strategy concept, or an interest.
   Uses the helpers defined in render.js. */

/* If a video file is missing, show a placeholder instead. */
function vidFail(el) {
  const v = el.closest('video');
  const d = document.createElement('div');
  d.className = 'ph';
  d.style.cssText = 'aspect-ratio:16/9;max-width:960px;margin-top:20px';
  d.textContent = 'Video coming soon';
  v.replaceWith(d);
}

/* Swipeable strip of page images (magazine / deck) */
function galleryBlock(p) {
  const n = p.gallery.length;
  const h = p.landscape ? 'min(56vh,430px)' : 'min(78vh,620px)';
  return `<div style="margin-top:20px"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;gap:12px">` +
    `<span class="lab">${p.galleryLabel || 'The magazine'} · ${n} ${p.landscape ? 'slides' : 'pages'} · swipe or use the arrows</span>` +
    `<span style="white-space:nowrap"><button class="mgb" onclick="document.getElementById('mg').scrollBy({left:-360,behavior:'smooth'})" aria-label="Previous page">←</button> ` +
    `<button class="mgb" onclick="document.getElementById('mg').scrollBy({left:360,behavior:'smooth'})" aria-label="Next page">→</button></span></div>` +
    `<div id="mg" style="display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:12px">` +
    p.gallery.map((u, i) => `<img src="${u}" alt="${plain(p.title)}, page ${i + 1}" loading="lazy" ` +
      `style="height:${h};width:auto;flex:none;scroll-snap-align:start;border:1px solid var(--sa);background:var(--be)">`).join('') +
    `</div></div>`;
}

function mediaBlock(p) {
  if (p.embed) {
    return `<div style="position:relative;aspect-ratio:16/9;max-width:960px;margin-top:20px">` +
      `<iframe src="${p.embed}" title="${plain(p.title)}" allowfullscreen loading="lazy" ` +
      `style="position:absolute;inset:0;width:100%;height:100%;border:1px solid var(--sa)"></iframe></div>`;
  }
  if (p.video) {
    return `<video controls playsinline preload="metadata" ` +
      `style="width:100%;max-width:960px;max-height:80vh;display:block;margin-top:20px;border:1px solid var(--sa);background:var(--be)">` +
      `<source src="${p.video}" type="video/mp4" onerror="vidFail(this)"></video>`;
  }
  if (p.gallery && p.gallery.length) return galleryBlock(p);
  return `<div class="vis"><div class="ph">Visual showcase · upload images or video</div>${ph('Image')}</div>`;
}

function projectPage(p) {
  const i = PROJECTS.indexOf(p), nx = PROJECTS[(i + 1) % PROJECTS.length];
  const contribution = p.contribution
    ? chips(p.contribution) + (p.contributionText ? `<p>${p.contributionText}</p>` : '')
    : '';
  const button = p.link && p.link.url
    ? `<p style="margin-top:28px"><a class="btn" href="${p.link.url}" target="_blank" rel="noopener">${p.link.label} <span>↗</span></a></p>`
    : '';
  return `<section><div class="wrap">` +
    `<a class="lab" href="#work">← Things I’ve Made</a>` +
    `<p class="lab" style="margin-top:40px">${p.category} · ${p.type}</p>` +
    `<h1 style="margin:14px 0 40px;font-size:clamp(2.4rem,6vw,5rem)">${p.title}</h1>` +
    row('Background', p.about.map(x => `<p>${x}</p>`).join('')) +
    row(p.areasLabel || 'Areas explored', p.areas && chips(p.areas)) +
    row('Campaign thought', p.thought && p.thought.map(x => `<p class="q">${x}</p>`).join('')) +
    row(p.ideasLabel || 'Strategic ideas', p.ideas && chips(p.ideas)) +
    row('My contribution', contribution) +
    (p.note ? row('A note', `<div class="note">${p.note}</div>`) : '') +
    mediaBlock(p) + button +
    `<p style="margin-top:60px"><a class="btn" href="#p-${nx.id}">Next: ${nx.title} <span>→</span></a></p>` +
    `</div></section>`;
}

function conceptFigure(x, top) {
  return `<figure style="margin:${top}px 0 0"><img src="${x.image}" alt="${plain(x.title)} — concept visualisation" ` +
    `style="width:100%;height:auto;display:block;border:1px solid var(--sa)" onerror="imgFail(this)" ` +
    `data-ph="Concept visual · upload image" data-ratio="16/7">` +
    `<figcaption class="lab" style="margin-top:10px">Concept visualisation</figcaption></figure>`;
}

function conceptBody(c) {
  return row('In one line', c.oneLine && `<p class="q">${c.oneLine}</p>`) +
    row('The Observation', c.insight) +
    row('The Strategic Opportunity', c.opportunity) +
    row('The Big Idea', c.idea && `<p class="q">${c.idea}</p>`) +
    row('Execution', c.execution && L(c.execution)) +
    row('Visual Direction', c.visual) +
    row('Brand Payoff', c.payoff && `<p class="q">${c.payoff}</p>`) +
    (c.note ? row('Note', `<div class="note">${c.note}</div>`) : '');
}

function conceptPage(c) {
  const i = CONCEPTS.indexOf(c), nx = CONCEPTS[(i + 1) % CONCEPTS.length];
  let body, bottom;
  if (c.parts) {
    body = c.parts.map(x => `<div style="margin-top:56px"><p class="lab">${x.category}</p>` +
      `<h2 style="margin:8px 0 16px">${x.title}</h2>${conceptBody(x)}${x.image ? conceptFigure(x, 28) : ''}</div>`).join('');
    bottom = '';
  } else {
    body = conceptBody(c);
    bottom = c.image ? conceptFigure(c, 20)
      : `<div class="vis"><div class="ph">Concept visual · upload image or video</div>${ph('Image')}</div>`;
  }
  return `<section><div class="wrap">` +
    `<a class="lab" href="#strategise">← If I Were to Strategise</a>` +
    `<p class="lab" style="margin-top:40px">Independent concept · ${c.category}</p>` +
    `<p class="hand" style="margin-top:14px">${c.brand}</p>` +
    `<h1 style="margin:6px 0 40px;font-size:clamp(2.4rem,6vw,5rem)">${c.title}</h1>` +
    (c.subtitle ? `<p class="hand" style="margin:-20px 0 30px">${c.subtitle}</p>` : '') +
    body + bottom +
    `<p style="margin-top:60px"><a class="btn" href="#c-${nx.id}">Next: ${nx.brand} <span>→</span></a></p>` +
    `</div></section>`;
}

function interestPage(x) {
  const i = INTERESTS.indexOf(x), nx = INTERESTS[(i + 1) % INTERESTS.length];
  const n = x.images.length;
  const pics = n
    ? x.images.map(u => `<img src="${u}" alt="${plain(x.title)}" style="width:100%;display:block;border:1px solid var(--sa)" ` +
        `onerror="imgFail(this)" data-ph="Photo coming soon" data-ratio="4/5">`).join('')
    : ph('Photo placeholder') + ph('Photo placeholder') + ph('Photo placeholder');
  return `<section><div class="wrap">` +
    `<a class="lab" href="#about">← A Little About Me</a>` +
    `<p class="lab" style="margin-top:40px">Beyond work · 0${i + 1}</p>` +
    `<h1 style="margin:14px 0 10px;font-size:clamp(2.4rem,6vw,5rem)">${x.title}</h1>` +
    (x.subtitle ? `<p class="hand">${x.subtitle}</p>` : '') +
    row('About', x.text.length ? x.text.map(t => `<p>${t}</p>`).join('') : '<p style="color:var(--ta)">Description coming soon.</p>') +
    `<div class="vis" style="grid-template-columns:repeat(${n ? Math.min(n, 3) : 3},1fr);max-width:${n === 1 ? '520px' : 'none'};margin-left:0">${pics}</div>` +
    `<p style="margin-top:60px"><a class="btn" href="#i-${nx.id}">Next: ${plain(nx.title)} <span>→</span></a></p>` +
    `</div></section>`;
}

/* Returns { html, nav } for an address like "p-dior", or null. */
function detailView(h) {
  if (h.startsWith('p-')) {
    const p = PROJECTS.find(x => 'p-' + x.id === h);
    return p ? { html: projectPage(p), nav: 'work' } : null;
  }
  if (h.startsWith('c-')) {
    const c = CONCEPTS.find(x => 'c-' + x.id === h);
    return c ? { html: conceptPage(c), nav: 'strategise' } : null;
  }
  if (h.startsWith('i-')) {
    const x = INTERESTS.find(y => 'i-' + y.id === h);
    return x ? { html: interestPage(x), nav: 'about' } : null;
  }
  return null;
}
