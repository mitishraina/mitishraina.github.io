/* Builds the header, footer, lists and Figure 1 from the files in content/.
   You should not need to edit this to add or change content. */
{
const root = document.documentElement, main = document.querySelector('main');
const base = new URL('..', document.currentScript.src).href;      // the site's top folder, wherever it is hosted
const local = location.protocol === 'file:';                      // lets the site work by double-clicking index.html
const at = u => /^([a-z][a-z\d+.-]*:|\/\/|#)/i.test(u) ? u : base + (local ? u.replace(/\/(?=#|$)/, '/index.html') : u);

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
/* Links to other websites, and PDFs, open in a new tab */
const tab = u => /^https?:|\.pdf$/i.test(u) ? ' target="_blank" rel="noopener"' : '';
const newTabs = el => el.querySelectorAll('a[href]').forEach(a => { if (tab(a.getAttribute('href'))) { a.target = '_blank'; a.rel = 'noopener' } });
newTabs(main);
const rich = s => esc(s).replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${at(u)}"${tab(u)}>${t}</a>`).replace(/==(.+?)==/g, '<mark>$1</mark>');
/* A ↗ at the end of a link's name moves when the link is hovered */
const arrow = t => esc(t).replace(/↗$/, '<span class="arrow" aria-hidden="true">↗&#xFE0E;</span>');
const linkRow = o => Object.entries(o || {}).filter(([, u]) => u).map(([t, u]) => `<a href="${esc(at(u))}"${tab(u)}>${arrow(t)}</a>`).join('');
const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const when = d => { const [y, m, day] = String(d ?? '').split('-'); return m ? `${MON[m - 1]} ${day ? +day + ', ' : ''}${y}` : y };

/* Read the content files. A typo in one only affects that one. */
const read = f => { try { return f() } catch {} };
const C = read(() => profile) || { name: document.title, bio: [], links: {}, nav: {} };
const raw = {
  publications: read(() => publications), projects: read(() => projects), blogs: read(() => blogs),
  experience: read(() => experience), education: read(() => education), achievements: read(() => achievements),
};
const files = { education: 'experience', achievements: 'experience' };
const kinds = { publications: 'paper', projects: 'project', blogs: 'blogs' };
const lists = {};
for (const [name, list] of Object.entries(raw)) {
  if (!Array.isArray(list)) continue;
  const seen = {};
  lists[name] = list.map(x => {
    let id = String(x.title).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '').slice(0, 60);
    seen[id] = (seen[id] || 0) + 1; if (seen[id] > 1) id += '-' + seen[id];
    return { ...x, id, type: kinds[name], sort: String(x.date || x.start || ''), href: at(`${files[name] || name}/#${id}`) };
  }).sort((a, b) => b.sort.localeCompare(a.sort));
}

/* One entry of each kind */
const logo = p => p.logo === undefined ? '' : p.logo ? `<img class="logo" src="${esc(at(p.logo))}" alt="">` : `<span class="logo" aria-hidden="true">${esc(String(p.where).replace(/^\[/, '')[0])}</span>`;
const item = ({ id, title, url, time, body }) => `<article class="item" id="${esc(id)}">
  <h3><span>${url ? `<a href="${esc(at(url))}"${tab(url)}>${esc(title)}</a>` : esc(title)}</span></h3><time>${esc(time)}</time>
  <div class="body">${body}</div></article>`;
const pub = (p, brief) => item({ ...p, time: when(p.date), body:
  `<p>${esc(p.authors).split(esc(C.name)).join(`<b>${esc(C.name)}</b>`)}</p><p><em>${esc(p.venue)}</em></p>${detail(p, brief)}
   <div class="acts">${p.abstract ? `<button data-abs aria-expanded="false">Abstract</button>` : ''}${linkRow(p.links)}<button data-cite="${esc(p.id)}">Copy BibTeX</button>${more(p, brief)}</div>
   ${p.abstract ? `<p class="abs" hidden>${rich(p.abstract)}</p>` : ''}` });
/* The home page (data-brief) gets the summary; the section's own page gets the text and every bullet */
const detail = (p, brief) => {
  const t = brief ? p.summary || p.text : p.text;
  return (t ? `<p class="text">${rich(t)}</p>` : '') + (!brief && p.points?.length ? `<ul class="points">${p.points.map(x => `<li>${rich(x)}</li>`).join('')}</ul>` : '');
};
const more = (p, brief) => brief && p.points?.length ? `<a href="${esc(p.href)}">Read more</a>` : '';
const project = (p, brief) => item({ ...p, time: when(p.date), body: `${detail(p, brief)}<div class="acts">${linkRow(p.links)}${more(p, brief)}</div>` });
const post = p => item({ ...p, time: when(p.date), body: `<p>${esc(p.where)}</p>${p.links ? `<div class="acts">${linkRow(p.links)}</div>` : ''}` });
const job = (p, brief) => item({ ...p, time: p.end ? `${when(p.start)} to ${when(p.end)}` : when(p.start), body: `<p class="place">${logo(p)}<span>${rich(p.where)}</span></p>${p.note ? `<p class="note">${rich(p.note)}</p>` : ''}${detail(p, brief)}` });
const render = { publications: pub, projects: project, blogs: post, experience: job, education: job, achievements: post };

/* Header and footer, shared by every page */
const here = location.href.split(/[?#]/)[0].replace(/index\.html$/, '');
const links = Object.entries(C.nav || {}).map(([t, u]) => {
  const on = here.startsWith((base + u).replace(/index\.html$/, ''));
  return `<a href="${esc(at(u))}"${tab(u)}${on ? ' aria-current="page"' : ''}>${esc(t)}</a>`;
}).join('');
/* The mark in the top left corner, unless content/profile.js names a logo image: an M drawn as a small network. assets/icon.svg is the same drawing for the browser tab. */
const mark = `<svg viewBox="0 0 40 32" aria-hidden="true"><path pathLength="1" d="M5 27V5L20 20L35 5V27"/><circle cx="5" cy="27" r="3.6"/><circle cx="5" cy="5" r="3.6"/><circle class="mid" cx="20" cy="20" r="4.2"/><circle cx="35" cy="5" r="3.6"/><circle cx="35" cy="27" r="3.6"/></svg>`;
document.body.insertAdjacentHTML('afterbegin', `
${C.draft ? '<div class="draft"><div class="wrap">Sample content. Edit the files in content/, then set draft to false in content/profile.js.</div></div>' : ''}
<header><div class="wrap"><a class="home" href="${esc(at(local ? 'index.html' : ''))}" aria-label="${esc(C.name)}, home" title="Home">${C.logo ? `<img src="${esc(at(C.logo))}" alt="">` : mark}</a><nav aria-label="Pages">${links}</nav><button id="theme"></button></div></header>`);
main.insertAdjacentHTML('beforeend', `<footer><span>${esc(C.name)}</span><div class="links">${linkRow(C.links)}</div></footer>`);
if (!read(() => profile)) main.insertAdjacentHTML('afterbegin', '<p class="broken">content/profile.js has a typo, usually a missing comma or quote. The browser console shows the line number.</p>');

/* Section headings that link to their page */
if (local) document.querySelectorAll('h2 a[href$="/"]').forEach(a => a.href += 'index.html');

/* <div data-intro> on the home page */
const intro = document.querySelector('[data-intro]');
if (intro) intro.innerHTML = `<h1>${esc(C.name)}</h1><div class="intro">
  <div class="who">${C.photo ? `<img src="${esc(at(C.photo))}" alt="${esc(C.name)}">` : `<div class="initials" aria-hidden="true">${esc(C.name.split(/\s+/).map(w => w[0]).join(''))}</div>`}${esc(C.role)}${[].concat(C.place || []).map(x => `<span>${esc(x)}</span>`).join('')}</div>
  <div><div class="bio">${(C.bio || []).map(p => `<p>${rich(p)}</p>`).join('')}</div>${C.interests?.length ? `<p class="interests"><span>Research interests</span> ${C.interests.map(esc).join(', ')}</p>` : ''}<div class="links">${linkRow(C.links)}</div></div></div>`;

/* "On this page": built from the headings of any post or write-up that has three or more */
const prose = document.querySelector('.prose');
const contents = () => {
  const heads = [...prose.querySelectorAll('h2,h3')];
  prose.classList.toggle('with-toc', heads.length > 2);
  if (heads.length < 3) return;
  const used = new Set(['top']);
  heads.forEach(h => {
    const id = h.id || h.textContent.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'section';
    let n = 1; while (used.has(n > 1 ? `${id}-${n}` : id)) n++;
    h.id = n > 1 ? `${id}-${n}` : id; used.add(h.id);
  });
  const toc = document.createElement('aside');
  toc.className = 'toc';
  toc.setAttribute('aria-label', 'On this page');
  toc.innerHTML = `<details><summary>On this page</summary><ol><li><a href="#top">Overview</a></li>${heads.map(h =>
    `<li class="${h.tagName.toLowerCase()}"><a href="#${esc(h.id)}">${esc(h.textContent.trim().replace(/\.$/, ''))}</a></li>`).join('')}</ol></details>`;
  (prose.querySelector('.byline, .meta') || prose.querySelector('h1')).after(toc);
  const box = toc.firstElementChild, rows = [...toc.querySelectorAll('li')], wide = matchMedia('(min-width:1080px)');
  const fold = () => box.open = wide.matches;               // beside the text on wide screens, folded above it on small ones
  fold(); wide.addEventListener('change', fold);
  let now = -1;
  const spy = () => {
    const end = innerHeight + scrollY >= root.scrollHeight - 4;
    const i = end ? heads.length : heads.filter(h => h.getBoundingClientRect().top < 130).length;
    if (i === now) return;
    rows[now]?.firstElementChild.removeAttribute('aria-current');
    rows[now = i].firstElementChild.setAttribute('aria-current', 'true');
    const list = rows[i].parentElement, y = rows[i].offsetTop;
    if (y < list.scrollTop || y + rows[i].offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = y - list.clientHeight / 2;
  };
  addEventListener('scroll', spy, { passive: true }); addEventListener('resize', spy); spy();
};

/* Code blocks get a Copy button */
const codeBoxes = () => prose.querySelectorAll('pre').forEach(pre => {
  const box = document.createElement('div'), copy = document.createElement('button');
  box.className = 'codebox'; copy.textContent = 'Copy'; copy.setAttribute('aria-label', 'Copy code');
  pre.replaceWith(box); box.append(pre, copy); pre.tabIndex = 0;
  copy.onclick = async () => {
    try { await navigator.clipboard.writeText(pre.textContent.trimEnd()); copy.textContent = 'Copied' } catch { copy.textContent = 'Could not copy' }
    setTimeout(() => copy.textContent = 'Copy', 1600);
  };
});

/* <script type="text/markdown"> in a post: pasted text becomes paragraphs, headings, lists */
const paste = document.querySelector('script[type="text/markdown"]');
if (prose && !paste) { contents(); codeBoxes() }
if (paste) {
  prose?.classList.toggle('with-toc', (paste.textContent.match(/^#{2,3} /gm) || []).length > 2);   // reserve the space before the text is ready
  /* Photo, name and reading time around the date line */
  const meta = document.querySelector('.prose .meta');
  if (meta) {
    const words = paste.textContent.replace(/<math[\s\S]*?<\/math>|<[^>]+>|\]\([^)]*\)/g, ' ').match(/[\p{L}\p{N}][^\s]*/gu)?.length || 0;
    const by = document.createElement('div');
    by.className = 'byline';
    by.innerHTML = `${C.photo ? `<img src="${esc(at(C.photo))}" alt="">` : ''}<div><b>${esc(C.name)}</b></div>`;
    meta.replaceWith(by); by.lastElementChild.append(meta);
    const time = `<span>${Math.max(1, Math.round(words / 238))} min read</span>`;
    meta.firstElementChild ? meta.firstElementChild.insertAdjacentHTML('afterend', time) : meta.insertAdjacentHTML('beforeend', time);
  }
  const lib = document.createElement('script');
  lib.src = at('assets/marked.min.js');
  lib.onload = () => {
    const out = document.createElement('div');
    out.innerHTML = marked.parse(paste.textContent);
    newTabs(out);
    paste.replaceWith(out);
    if (prose) { contents(); codeBoxes(); jump() }
  };
  document.head.append(lib);
}

/* <div data-list="projects"> anywhere. Optional: data-limit="3", data-group="year" */
document.querySelectorAll('[data-list]').forEach(el => {
  const name = el.dataset.list, all = lists[name], one = render[name];
  if (!all) { el.innerHTML = `<p class="broken">content/${files[name] || name}.js has a typo, usually a missing comma or quote. The browser console shows the line number.</p>`; return }
  if (!all.length) { const s = el.closest('section'); if (s) s.hidden = true; else el.innerHTML = '<p class="broken">Nothing here yet.</p>'; return }
  if (el.dataset.group) {
    const years = [...new Set(all.map(x => x.sort.slice(0, 4)))];
    el.innerHTML = years.map(y => `<section><h2>${esc(y)}</h2><div class="list">${all.filter(x => x.sort.startsWith(y)).map(x => one(x)).join('')}</div></section>`).join('');
    return;
  }
  const some = all.slice(0, +el.dataset.limit || all.length);
  el.innerHTML = `<div class="list">${some.map(x => one(x, 'brief' in el.dataset)).join('')}</div>` + (some.length < all.length ? `<a class="more" href="${esc(at(name + '/'))}">${name === 'blogs' ? arrow('Writing archive ↗') : `All ${all.length} ${name}`}</a>` : '');
});

/* <figure data-figure> on the home page */
const works = ['publications', 'projects', 'blogs'].flatMap(k => lists[k] || []).sort((a, b) => a.sort.localeCompare(b.sort));
const topics = [...new Set(works.flatMap(w => w.topics || []))].sort();
const figure = document.querySelector('[data-figure]');
if (figure && works.length > 2) figure.innerHTML = `<svg id="plot" class="draw" role="group" aria-label="Timeline of work, joined by shared topics"></svg>
  <figcaption><p id="cap" aria-live="polite"></p><div id="topics" role="group" aria-label="Highlight a topic">${topics.map(t => `<button aria-pressed="false" data-topic="${esc(t)}"><span>${esc(t)}</span></button>`).join('')}</div></figcaption>`;

/* Theme */
const themeBtn = document.getElementById('theme');
const label = () => { const next = root.dataset.theme === 'black' ? 'White' : 'Black'; themeBtn.textContent = next; themeBtn.setAttribute('aria-label', `Switch to ${next.toLowerCase()} theme`) };
label();
/* Back button and other open tabs: pick up a theme that was changed on another page */
const sync = () => { try { root.dataset.theme = localStorage.getItem('theme') === 'black' ? 'black' : 'white' } catch {} label() };
addEventListener('pageshow', e => e.persisted && sync());
addEventListener('storage', sync);
themeBtn.onclick = () => {
  const flip = () => { root.dataset.theme = root.dataset.theme === 'black' ? 'white' : 'black'; try { localStorage.setItem('theme', root.dataset.theme) } catch {} label() };
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion:reduce)').matches) return flip();
  const r = themeBtn.getBoundingClientRect(), x = r.left + 8, y = r.top + r.height / 2;
  document.startViewTransition(flip).ready.then(() => root.animate(
    { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${Math.hypot(innerWidth, innerHeight)}px at ${x}px ${y}px)`] },
    { duration: 650, easing: 'cubic-bezier(.6,0,.2,1)', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
};

/* Figure 1: works in date order, an arc for every pair that shares a topic */
const plot = document.getElementById('plot');
if (plot) {
  const cap = document.getElementById('cap');
  const idle = '<b>Figure 1.</b> My work in order, with an arc between any two pieces that share a topic. Filled circles are papers, open circles are projects, squares are blogs.';
  const pairs = works.flatMap((a, i) => works.slice(i + 1).map((b, k) => ({ i, j: i + 1 + k, shared: (a.topics || []).filter(t => (b.topics || []).includes(t)) }))).filter(p => p.shared.length);
  let topic = null, lastW = 0;
  const show = (i = null) => {
    const on = new Set();
    plot.querySelectorAll('.arc').forEach((el, n) => {
      const p = pairs[n], hit = i !== null ? p.i === i || p.j === i : topic && p.shared.includes(topic);
      el.classList.toggle('on', !!hit);
      if (hit && i !== null) { on.add(p.i); on.add(p.j) }
    });
    if (i !== null) on.add(i); else if (topic) works.forEach((w, n) => (w.topics || []).includes(topic) && on.add(n));
    plot.classList.toggle('focus', on.size > 0);
    plot.querySelectorAll('a').forEach((el, n) => el.classList.toggle('on', on.has(n)));
    works.forEach(w => document.getElementById(w.id)?.classList.toggle('on', !!topic && (w.topics || []).includes(topic)));
    cap.innerHTML = i !== null ? `<b>${esc(works[i].title)}</b><br>${when(works[i].date)}${works[i].topics?.length ? `. ${esc(works[i].topics.join(', '))}` : ''}` : idle;
  };
  const draw = () => {
    const W = plot.clientWidth; if (!W || W === lastW) return;
    if (lastW) plot.classList.remove('draw');
    lastW = W;
    const n = works.length, step = W / n, X = i => step * (i + .5);
    const span = Math.max(1, ...pairs.map(p => p.j - p.i)), top = Math.min(330, Math.max(130, W * .29));
    const base = top + 10, labels = step >= 88, H = base + (labels ? 66 : 44);
    const fit = s => { const m = Math.floor(step / 7.4); return s.length > m ? s.slice(0, m - 1) + '…' : s };
    plot.setAttribute('viewBox', `0 0 ${W} ${H}`); plot.style.height = H + 'px';
    plot.innerHTML = pairs.map((p, k) => `<path class="arc" pathLength="1" style="animation-delay:${k * 45}ms" d="M${X(p.i)} ${base}A${(X(p.j) - X(p.i)) / 2} ${top * (p.j - p.i) / span} 0 0 1 ${X(p.j)} ${base}"/>`).join('')
      + `<line class="axis" x1="0" x2="${W}" y1="${base}" y2="${base}"/>`
      + works.map((w, i) => {
          const x = X(i), y = String(w.date).slice(0, 4), first = !i || String(works[i - 1].date).slice(0, 4) !== y, s = fit(w.short || w.title), bw = s.length * 7 + 12;
          return `<a href="${esc(w.href)}" class="${w.type}" aria-label="${esc(w.title)}, ${when(w.date)}"><rect class="hit" x="${x - step / 2}" y="${base - 24}" width="${step}" height="${H - base + 24}"/>`
            + (w.type === 'blogs' ? `<rect class="pt" x="${x - 5}" y="${base - 5}" width="10" height="10"/>` : `<circle class="pt" cx="${x}" cy="${base}" r="6"/>`)
            + (labels ? `<rect class="bg" x="${x - bw / 2}" y="${base + 16}" width="${bw}" height="21"/><text x="${x}" y="${base + 31}">${esc(s)}</text>` : '') + '</a>'
            + (first ? `<text class="year" x="${x}" y="${H - 6}">${esc(y)}</text>` : '');
        }).join('');
    plot.querySelectorAll('a').forEach((el, i) => { el.onpointerenter = el.onfocus = () => show(i); el.onpointerleave = el.onblur = () => show() });
    show();
  };
  const sizer = new ResizeObserver(draw); sizer.observe(plot); draw();
  document.getElementById('topics').onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    topic = topic === b.dataset.topic ? null : b.dataset.topic;
    document.querySelectorAll('#topics button').forEach(x => x.setAttribute('aria-pressed', x.dataset.topic === topic));
    show();
  };
}

/* Abstracts and BibTeX */
const bib = p => {
  const authors = p.authors.split(/,\s*/).join(' and '), year = String(p.date).slice(0, 4);
  const [type, field] = { conference: ['inproceedings', 'booktitle'], journal: ['article', 'journal'], thesis: ['phdthesis', 'school'] }[p.kind] || ['misc', 'howpublished'];
  const key = (p.authors.split(',')[0].trim().split(' ').pop() + year + (p.title.match(/\w{4,}/) || [''])[0]).toLowerCase();
  return `@${type}{${key},\n  title = {${p.title}},\n  author = {${authors}},\n  ${field} = {${p.venue}},\n  year = {${year}}\n}`;
};
document.addEventListener('click', async e => {
  const a = e.target.closest('[data-abs]'), c = e.target.closest('[data-cite]');
  if (a) { const box = a.closest('.item').querySelector('.abs'); box.hidden = !box.hidden; a.setAttribute('aria-expanded', !box.hidden) }
  if (c) {
    try { await navigator.clipboard.writeText(bib(lists.publications.find(p => p.id === c.dataset.cite))); c.textContent = 'Copied' } catch { c.textContent = 'Could not copy' }
    setTimeout(() => c.textContent = 'Copy BibTeX', 1600);
  }
});
/* Arriving from Figure 1: scroll to the entry and mark it */
const jump = () => {
  const el = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (!el) return;
  document.querySelectorAll('.item.on').forEach(x => x.classList.remove('on'));
  if (el.matches('.item')) el.classList.add('on');
  el.scrollIntoView();
};
addEventListener('hashchange', jump); jump();

/* Visitor stats (Umami, no cookies): page views, what people click and how far they read */
if (/[?&]me\b/.test(location.search)) { try { localStorage.setItem('umami.disabled', 1); alert('Done. Your visits from this browser are no longer counted.') } catch {} }
if (C.analytics && !local) {
  const s = document.createElement('script');
  s.defer = true; s.src = 'https://cloud.umami.is/script.js';
  s.dataset.websiteId = C.analytics; s.dataset.domains = 'mitishraina.github.io';
  document.head.append(s);
  const page = document.title.slice(0, 80), cut = (t, n) => String(t || '').trim().slice(0, n);
  const track = (name, data) => { try { window.umami?.track(cut(name, 50), { ...data, page }) } catch {} };
  document.addEventListener('click', e => {
    const el = e.target.closest('a[href],button'); if (!el) return;
    const href = el.getAttribute('href') || '', what = cut(el.getAttribute('aria-label') || el.textContent.replace(/\s*↗.*$/, ''), 80);
    const entry = cut(el.closest('.item')?.querySelector('h3').textContent, 80), about = entry && entry !== what ? { about: entry } : {};
    if (/\.pdf$/i.test(href)) track('Open CV', about);
    else if (el.target === '_blank' || /^mailto:/i.test(href)) track(`Open ${what}`, { ...about, link: href });
    else if (el.closest('.toc')) track('Jump to section', { section: what });
    else if (el.matches('button')) track(what, about);        // links inside the site already show up as page views
  }, true);
  if (prose) {
    const marks = [25, 50, 75, 100];
    addEventListener('scroll', () => {
      if (document.querySelector('script[type="text/markdown"]')) return;   // the text is not on the page yet
      const r = prose.getBoundingClientRect(), pct = (innerHeight - r.top) / r.height * 100;
      while (marks.length && pct >= marks[0]) track(`Read ${marks.shift()}%`);
    }, { passive: true });
  }
}
}
