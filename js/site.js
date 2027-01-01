/* Visual AI Lab site: shared header/footer and page renderers.
   Students: you normally never need to edit this file. Content lives in /data. */
(function () {
  'use strict';
  const L = window.LAB || {};
  const page = document.body.dataset.page || '';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r) => (r || document).querySelector(s);

  /* ---------- helpers ---------- */
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const isExt = u => /^https?:/i.test(u);
  const ok = u => !/^\s*(javascript|data|vbscript):/i.test(u);
  const tgt = u => (isExt(u) ? ' target="_blank" rel="noopener"' : '');
  const a = (text, url) => `<a href="${esc(url)}"${tgt(url)}>${esc(text)}</a>`;

  // Tiny markdown: [text](url), **bold**, *italic*
  function md(s) {
    if (!s) return '';
    let t = esc(s);
    t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, txt, u) => {
      const raw = u.replace(/&amp;/g, '&');
      return ok(raw) ? `<a href="${esc(raw)}"${tgt(raw)}>${txt}</a>` : txt;
    });
    return t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>');
  }
  const initials = n => n.split(/\s+/).filter(Boolean).map(w => w[0]).filter((c, i, arr) => i === 0 || i === arr.length - 1).join('').toUpperCase();
  const slug = n => n.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const photoOf = p => p.photo || `images/people/${slug(p.name)}.jpg`;
  const hue = n => [...n].reduce((h, c) => h + c.charCodeAt(0), 0) % 4;

  /* ---------- header / footer ---------- */
  const NAV = [['Research', 'research.html'], ['Dataset & Benchmark', 'datasets.html'], ['People', 'people.html'], ['Teaching', 'teaching.html'], ['Join', 'join.html']];

  function mark() {
    const ops = [.18, .32, .5, .32, .55, .8, .5, .8, 1];
    const r = ops.map((o, i) => `<rect x="${(i % 3) * 9}" y="${Math.floor(i / 3) * 9}" width="8" height="8" rx="1" fill="${i === 8 ? '#8F7BFF' : 'currentColor'}" opacity="${o}"/>`).join('');
    return `<svg viewBox="0 0 26 26" width="26" height="26" aria-hidden="true">${r}</svg>`;
  }

  const head = $('#site-header');
  if (head) {
    head.className = 'site-header';
    head.innerHTML = `<div class="wrap">
      <a class="brand" href="index.html">${mark()}<span>${esc(L.name)}</span></a>
      <button class="menu-btn" aria-expanded="false" aria-controls="nav">Menu</button>
      <nav class="nav" id="nav" aria-label="Main">${NAV.map(([t, u]) => `<a href="${u}"${u.replace('.html', '') === page ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
    </div>`;
    const btn = $('.menu-btn', head), nav = $('#nav', head);
    btn.addEventListener('click', () => { const o = nav.classList.toggle('open'); btn.setAttribute('aria-expanded', o); });
  }

  const foot = $('#site-footer');
  if (foot) {
    foot.className = 'site-footer';
    foot.innerHTML = `<div class="wrap">
      <p>© ${new Date().getFullYear()} ${esc(L.name)}, ${esc(L.affiliation)}</p>
      <nav aria-label="Footer">
        ${a('Dartmouth College', 'https://www.dartmouth.edu/')}
        ${a('Dartmouth CS', 'https://cs.dartmouth.edu/')}
        ${L.scholar ? a('Google Scholar', L.scholar) : ''}
      </nav></div>`;
  }

  /* ---------- media wiring (images, videos) ---------- */
  function wireMedia(root) {
    root.querySelectorAll('img').forEach(img => img.addEventListener('error', () => {
      if (img.dataset.ini) { // person photo missing: fall back to initials
        const sp = document.createElement('span');
        sp.className = img.className; sp.dataset.c = img.dataset.c; sp.textContent = img.dataset.ini; img.replaceWith(sp);
      } else { img.parentElement.classList.add('missing'); img.remove(); }
    }, { once: true }));
    // Size each thumbnail box to its own picture so nothing is cropped (clamped so extreme shapes stay reasonable)
    const fitBox = (el, w, h) => { if (w && h) el.parentElement.style.aspectRatio = Math.min(3, Math.max(0.6, w / h)); };
    root.querySelectorAll('.media img').forEach(img => {
      const go = () => fitBox(img, img.naturalWidth, img.naturalHeight);
      img.complete && img.naturalWidth ? go() : img.addEventListener('load', go, { once: true });
    });
    root.querySelectorAll('.media video').forEach(v => {
      const go = () => fitBox(v, v.videoWidth, v.videoHeight);
      v.readyState >= 1 ? go() : v.addEventListener('loadedmetadata', go, { once: true });
    });
    const vids = root.querySelectorAll('video');
    if (!vids.length) return;
    const tryPlay = v => { const pr = v.play(); if (pr && pr.catch) pr.catch(() => { v.controls = true; }); };  // browser refused: let the visitor press play
    vids.forEach(v => {
      v.muted = true; v.defaultMuted = true; v.playsInline = true;   // set as properties too: the HTML attribute alone is not always honoured
      v.addEventListener('error', () => { if (v.poster) { v.controls = false; } else { v.parentElement.classList.add('missing'); v.remove(); } }, { once: true });
      v.addEventListener('click', () => { v.paused ? tryPlay(v) : v.pause(); });
    });
    if (reduce) { vids.forEach(v => { v.autoplay = false; v.pause(); v.controls = true; }); return; }
    if (!('IntersectionObserver' in window)) { vids.forEach(tryPlay); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { e.isIntersecting ? tryPlay(e.target) : e.target.pause(); }), { threshold: .25 });
    vids.forEach(v => io.observe(v));
  }

  /* ---------- news ---------- */
  function renderNews(root, limit) {
    const items = window.NEWS || [];
    const li = (n, i) => `<li${i >= limit ? ' class="extra" hidden' : ''}>
      <span class="tag is-${esc(slug(n.tag || 'news'))}">${esc(n.tag || '')}${n.date ? `<small>${esc(n.date)}</small>` : ''}</span>
      <div><p>${md(n.text)}</p>${n.items && n.items.length ? `<ul>${n.items.map(x => `<li>${md(x)}</li>`).join('')}</ul>` : ''}</div></li>`;
    root.innerHTML = `<ul class="news">${items.map(li).join('')}</ul>` +
      (items.length > limit ? '<button class="more" aria-expanded="false">Show older news</button>' : '');
    const b = $('.more', root);
    if (b) b.addEventListener('click', () => {
      const open = b.getAttribute('aria-expanded') === 'true';
      root.querySelectorAll('li.extra').forEach(e => { e.hidden = open; });
      b.setAttribute('aria-expanded', !open);
      b.textContent = open ? 'Show older news' : 'Show fewer';
    });
  }

  /* ---------- research ---------- */
  function paperHTML(p) {
    const m = p.teaser
      ? `<video src="${esc(p.teaser)}" muted loop playsinline autoplay preload="metadata"${p.image ? ` poster="${esc(p.image)}"` : ''}></video>`
      : p.image ? `<img src="${esc(p.image)}" alt="" loading="lazy">` : '';
    const links = [];
    if (p.paper) links.push(['Paper', p.paper]);
    if (p.project) links.push(['Project', p.project]);
    if (p.code) links.push(['Code', 'https://github.com/' + p.code]);
    if (p.video) links.push(['Video', p.video]);
    (p.extra || []).forEach(x => links.push([x.label, x.url]));
    return `<article class="paper" data-year="${esc(p.year)}">
      <div class="media${m ? '' : ' none'}">${m}</div>
      <div><h3>${esc(p.title)}</h3>
        <p class="venue">${esc(p.venue)} ${esc(p.year)}</p>
        <p class="authors">${esc(p.authors)}</p>
        <p class="blurb">${md(p.summary)}</p>
        <p class="links">${links.map(([t, u]) => a(t, u)).join('')}</p></div></article>`;
  }
  function renderPapers(root, list) { root.innerHTML = list.map(paperHTML).join(''); wireMedia(root); }

  /* ---------- people ---------- */
  const ROLES = [['postdoc', 'Postdocs'], ['phd', 'Ph.D. students'], ['ms', 'M.S. students'], ['undergrad', 'Undergraduate researchers'], ['visitor', 'Visitors']];
  const ROLE_LABEL = { postdoc: 'Postdoc', phd: 'Ph.D.', ms: 'M.S.', undergrad: 'Undergraduate', visitor: 'Visitor' };
  const nameHTML = p => (p.url ? a(p.name, p.url) : esc(p.name));
  const thesisHTML = p => p.thesis ? `Thesis${p.thesis.honors ? ' (' + esc(p.thesis.honors) + ')' : ''}: ${p.thesis.url ? a(p.thesis.title, p.thesis.url) : esc(p.thesis.title)}` : '';

  const avatarHTML = p => `<img class="avatar" src="${esc(photoOf(p))}" alt="" loading="lazy" data-ini="${esc(initials(p.name))}" data-c="${hue(p.name)}">`;
  // Optional per-person sections, each hidden until clicked. A button is only drawn for sections the person filled in:
  // topics, bio, services, awards, news.
  let xid = 0;
  const ul = lines => `<ul class="list">${lines.map(l => `<li>${l}</li>`).join('')}</ul>`;
  function extrasHTML(p) {
    const arr = v => [].concat(v || []).filter(Boolean);
    const sections = [];   // [label, html]
    const topics = arr(p.topics);
    if (topics.length) sections.push(['Research topics', `<div class="topics"><ul>${topics.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>`]);
    const bio = arr(p.bio);
    if (bio.length) sections.push(['Bio', bio.map(t => `<p>${md(t)}</p>`).join('')]);
    const svc = arr(p.services);   // strings, or groups { title, items }
    if (svc.length) {
      const plain = svc.filter(g => typeof g === 'string').map(md);
      sections.push(['Academic services', (plain.length ? ul(plain) : '') +
        svc.filter(g => typeof g !== 'string' && g.items).map(g => `<h4>${esc(g.title || '')}</h4>${ul(arr(g.items).map(md))}`).join('')]);
    }
    const awards = arr(p.awards);
    if (awards.length) sections.push(['Awards', ul(awards.map(a => typeof a === 'string' ? md(a) : `${a.date ? `<strong>${esc(a.date)}</strong> ` : ''}${md(a.text)}`))]);
    const news = arr(p.news);      // strings, or { date, text }
    if (news.length) sections.push(['News', ul(news.map(n => typeof n === 'string' ? md(n) : `${n.date ? `<strong>${esc(n.date)}</strong> ` : ''}${md(n.text)}`))]);
    return togglesHTML(sections);
  }
  // Buttons + hidden panels for a list of [label, html] sections (nothing is drawn for an empty list).
  function togglesHTML(sections) {
    if (!sections.length) return '';
    const id = 'x' + (++xid);
    return `<div class="extras">${sections.map(([label], k) => `<button type="button" class="tog" aria-expanded="false" aria-controls="${id}-${k}">${esc(label)}</button>`).join('')}</div>` +
      sections.map(([label, html], k) => `<div class="panel" id="${id}-${k}" hidden><p class="ph">${esc(label)}</p>${html}</div>`).join('');
  }
  function wireToggles(root) {
    root.addEventListener('click', e => {
      const c = e.target.closest('.copy');
      if (c) { const pre = c.parentElement.querySelector('pre'); navigator.clipboard && navigator.clipboard.writeText(pre.textContent).then(() => { c.textContent = 'Copied'; setTimeout(() => { c.textContent = 'Copy'; }, 1500); }); return; }
      const b = e.target.closest('.tog'); if (!b) return;
      const panel = document.getElementById(b.getAttribute('aria-controls'));
      const open = b.getAttribute('aria-expanded') === 'true';
      b.setAttribute('aria-expanded', !open); panel.hidden = open;
    });
  }
  function personHTML(p) {
    const av = avatarHTML(p);
    return `<div class="person">${av}<div>
      <div class="name">${nameHTML(p)}</div>
      ${p.years ? `<p class="sub">${esc(p.years)}</p>` : ''}
      ${p.note ? `<p class="sub">${md(p.note)}</p>` : ''}
      ${p.thesis ? `<p class="thesis">${thesisHTML(p)}</p>` : ''}
      ${extrasHTML(p)}</div></div>`;
  }
  function alumniHTML(p) {
    const years = [p.role ? ROLE_LABEL[p.role] : '', p.years].filter(Boolean).join(', ');
    return `<li><div class="who">${avatarHTML(p)}<div class="name">${nameHTML(p)}${years ? `<span class="years">${esc(years)}</span>` : ''}</div></div>
      <div><p class="now">${md(p.now || '')}</p>${p.thesis ? `<span class="thesis">${thesisHTML(p)}</span>` : ''}${p.note ? `<span class="thesis">${md(p.note)}</span>` : ''}${extrasHTML(p)}</div></li>`;
  }
  function renderPeople(showPI) {
    const root = $('#people'); if (!root) return;
    const all = window.PEOPLE || [];
    const cur = all.filter(p => !p.alumni), past = all.filter(p => p.alumni);
    const pi = L.pi || {};
    let html = showPI === false ? '' : `<div class="pi">
      ${pi.photo ? `<img class="avatar" src="${esc(pi.photo)}" alt="${esc(pi.name)}" data-ini="${esc(initials(pi.name || ''))}" data-c="0">` : `<span class="avatar" data-c="0">${esc(initials(pi.name || ''))}</span>`}
      <div><h2>${pi.url ? a(pi.name, pi.url) : esc(pi.name)}</h2><p class="title">${esc(pi.title)}</p>
        ${pi.summary ? `<p class="summary">${md(pi.summary)}</p>` : ''}
        ${(pi.topics || []).length ? `<div class="topics"><span class="topics-h">Research interests</span><ul>${pi.topics.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>` : ''}
        ${(pi.bio || []).length ? `<details class="bio"><summary>Bio</summary>${pi.bio.map(t => `<p>${md(t)}</p>`).join('')}</details>` : ''}
        ${(pi.services || []).length ? `<details class="bio svc"><summary>Academic services</summary>${pi.services.map(g => `<h4>${esc(g.title)}</h4><ul>${g.items.map(i => `<li>${md(i)}</li>`).join('')}</ul>`).join('')}</details>` : ''}
        <p class="links">${(pi.links || []).map(l => a(l.label, l.url)).join('')}</p></div></div>`;
    ROLES.forEach(([k, label]) => {
      const g = cur.filter(p => p.role === k);
      if (g.length) html += `<section class="group"><h3>${label}</h3><div class="people-grid">${g.map(personHTML).join('')}</div></section>`;
    });
    if (past.length) html += `<section class="group"><h3>Alumni</h3><ul class="alumni">${past.map(alumniHTML).join('')}</ul></section>`;
    root.innerHTML = html;
    wireMedia(root);
    wireToggles(root);
  }

  /* ---------- dataset & benchmark ---------- */
  function renderDatasets() {
    const root = $('#datasets'); if (!root) return;
    const table = t => {
      const num = v => /^[\d.\s%×-]+$/.test(v);
      const left = t.columns.map((_, i) => !num(t.rows[0][i]));   // text columns are left-aligned, number columns right-aligned
      return `<div class="tbl-wrap">${t.caption ? `<p class="cap">${esc(t.caption)}</p>` : ''}<table><thead><tr>${t.columns.map((c, i) => `<th${left[i] ? ' class="l"' : ''}>${esc(c)}</th>`).join('')}</tr></thead><tbody>` +
        t.rows.map(r => `<tr>${r.map((v, i) => `<td${left[i] ? ' class="l"' : ''}>${esc(v)}</td>`).join('')}</tr>`).join('') + '</tbody></table></div>';
    };
    root.innerHTML = (window.DATASETS || []).map(d => {
      const links = [];
      if (d.paper) links.push(['Paper', d.paper]);
      if (d.project) links.push(['Project', d.project]);
      if (d.code) links.push(['Code', 'https://github.com/' + d.code]);
      (d.extra || []).forEach(x => links.push([x.label, x.url]));
      const sections = (d.sections || []).map(sec => {
        if (sec.list) return [sec.label, `<ul class="list">${sec.list.map(i => `<li>${md(i)}</li>`).join('')}</ul>`];
        if (sec.tables) return [sec.label, sec.tables.map(table).join('')];
        if (sec.figures) return [sec.label, sec.figures.map(f => `<figure><img src="${esc(f.image)}" alt="${esc(f.caption || '')}" loading="lazy"><figcaption>${md(f.caption || '')}</figcaption></figure>`).join('')];
        if (sec.bibtex) return [sec.label, `<div class="bib"><button type="button" class="copy">Copy</button><pre>${esc(sec.bibtex)}</pre></div>`];
        return null;
      }).filter(Boolean);
      return `<article class="paper dataset">
        <div class="media${d.image ? '' : ' none'}">${d.image ? `<img src="${esc(d.image)}" alt="" loading="lazy">` : ''}</div>
        <div><h3>${esc(d.title)}</h3>
          <p class="venue">${esc(d.venue)} ${esc(d.year)}</p>
          <p class="authors">${esc(d.authors)}</p>
          <p class="blurb">${md(d.summary)}</p>
          ${(d.stats || []).length ? `<ul class="stats">${d.stats.map(x => `<li><strong>${esc(x.value)}</strong><span>${esc(x.label)}</span></li>`).join('')}</ul>` : ''}
          <p class="links">${links.map(([t, u]) => a(t, u)).join('')}</p>
          ${togglesHTML(sections)}</div></article>`;
    }).join('');
    wireMedia(root); wireToggles(root);
  }

  /* ---------- teaching ---------- */
  function renderTeaching() {
    const root = $('#courses'); if (!root) return;
    root.innerHTML = (window.COURSES || []).map(c => {
      const links = [];
      if (c.url) links.push(['Course page', c.url]);
      (c.links || []).forEach(l => links.push([l.label, l.url]));
      const ex = (c.extras || []).length
        ? `<details><summary>${esc(c.extrasTitle || 'More')}</summary><dl>${c.extras.map(g => `<dt>${esc(g.label)}</dt><dd>${g.links.map(l => a(l.text, l.url)).join('')}</dd>`).join('')}</dl></details>` : '';
      return `<article class="course">
        <div class="media${c.image ? '' : ' none'}">${c.image ? `<img src="${esc(c.image)}" alt="" loading="lazy">` : ''}</div>
        <div><h3>${esc(c.code)}: ${esc(c.title)}</h3>
          <p class="term">${esc(c.term)}${c.instructors ? ', with ' + esc(c.instructors) : ''}</p>
          <p class="links">${links.map(([t, u]) => a(t, u)).join('')}</p>${ex}</div></article>`;
    }).join('');
    wireMedia(root);
  }

  /* ---------- join / contact ---------- */
  function renderJoin() {
    const root = $('#join'); if (!root) return;
    root.innerHTML = `<div class="prose">${(L.join || []).map(t => `<p>${md(t)}</p>`).join('')}</div>
      <dl class="contact">
        <dt>Email</dt><dd>${(L.emails || []).map(e => a(e, 'mailto:' + e)).join('<br>')}</dd>
        <dt>Office</dt><dd>${esc(L.office)}</dd>
        <dt>Publications</dt><dd>${a('Google Scholar', L.scholar)}</dd></dl>`;
  }

  /* ---------- page wiring ---------- */
  const research = window.RESEARCH || [];

  if (page === 'home') {
    const h1 = $('.hero h1'); if (h1) h1.textContent = L.name;
    const tag = $('#hero-tag'); if (tag) tag.textContent = L.tagline;
    const intro = $('#intro');
    if (intro) intro.innerHTML = `<p class="lead">${md(L.intro)}</p><div class="focus">${(L.focus || []).map(f => `<div class="focus-item"><h3>${esc(f.title)}</h3><p>${md(f.text)}</p></div>`).join('')}</div>`;
    const news = $('#news'); if (news) renderNews(news, 6);
  }

  if (page === 'news') {
    const q = parseInt(new URLSearchParams(location.search).get('limit'), 10);
    const root = $('#news');
    if (root) { const all = (window.NEWS || []); renderNews(root, q > 0 ? q : all.length); if (q > 0) $('.more', root)?.remove(); }
  }

  if (page === 'research' || page === 'research-only') {
    const qs = new URLSearchParams(location.search);
    const lim = parseInt(qs.get('limit'), 10);
    const list = lim > 0 ? research.slice(0, lim) : research;
    const root = $('#papers'), bar = $('#years');
    const years = [...new Set(list.map(p => p.year))].sort((x, y) => y - x);
    bar.innerHTML = ['All', ...years].map((y, i) => `<button class="chip" aria-pressed="${i === 0}" data-y="${y}">${y}</button>`).join('');
    const draw = y => renderPapers(root, y === 'All' ? list : list.filter(p => String(p.year) === String(y)));
    draw('All');
    if (qs.get('filter') === '0') bar.remove();
    bar.addEventListener('click', e => {
      const b = e.target.closest('.chip'); if (!b) return;
      bar.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', c === b));
      draw(b.dataset.y);
    });
  }

  if (page === 'bio-only') {
    const root = $('#bio'), pi = L.pi || {};
    const bio = (pi.bio || []).map(t => `<p>${md(t)}</p>`).join('');
    const svc = (pi.services || []).map(g => `<h3>${esc(g.title)}</h3><ul>${g.items.map(i => `<li>${md(i)}</li>`).join('')}</ul>`).join('');
    if (root) root.innerHTML = (bio ? `<section class="bio-sec"><h2>Bio</h2>${bio}</section>` : '') +
      (svc ? `<section class="bio-sec svc"><h2>Academic services</h2>${svc}</section>` : '');
  }

  if (page === 'people') renderPeople(true);
  if (page === 'team-only') renderPeople(false);
  if (page === 'teaching' || page === 'teaching-only') renderTeaching();
  if (page === 'datasets') renderDatasets();
  if (page === 'join') renderJoin();
})();
