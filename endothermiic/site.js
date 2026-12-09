/* site.js — shared engine. You normally never need to edit this file. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const pad = n => String(n).padStart(2, '0');
  const MONTHS = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
  const fmt = d => { const x = new Date(d + 'T00:00:00'); return isNaN(x) ? esc(d) : MONTHS[x.getMonth()] + ' ' + x.getFullYear(); };
  const hash = () => decodeURIComponent(location.hash.slice(1));
  const posts = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));

  /* ---- tiny markdown ---- */
  const inline = s => esc(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+|mailto:[^)\s]+|[\w./#?=&%-]+)\)/g, '<a href="$2">$1</a>');
  function md(t) {
    const out = []; let p = [], code = null, list = null;
    const flush = () => { if (p.length) { out.push('<p>' + inline(p.join(' ')) + '</p>'); p = []; } };
    const endList = () => { if (list) { out.push('<' + list.t + '>' + list.i.map(x => '<li>' + inline(x) + '</li>').join('') + '</' + list.t + '>'); list = null; } };
    for (const l of String(t).replace(/\r/g, '').trim().split('\n')) {
      if (code !== null) { if (l.trim() === '~~~') { out.push('<pre>' + esc(code.join('\n')) + '</pre>'); code = null; } else code.push(l); continue; }
      if (l.trim() === '~~~') { flush(); endList(); code = []; continue; }
      if (!l.trim()) { flush(); endList(); continue; }
      let m;
      if ((m = l.match(/^(#{2,3})\s+(.*)/))) { flush(); endList(); out.push(`<h${m[1].length}>${inline(m[2])}</h${m[1].length}>`); continue; }
      if ((m = l.match(/^>\s?(.*)/))) { flush(); endList(); out.push('<blockquote>' + inline(m[1]) + '</blockquote>'); continue; }
      if ((m = l.match(/^!\[(.*?)\]\(([^)\s]+)\)$/))) { flush(); endList(); out.push(`<figure><img src="${esc(m[2])}" alt="${esc(m[1])}"><figcaption>${esc(m[1])}</figcaption></figure>`); continue; }
      if ((m = l.match(/^([-*]|\d+\.)\s+(.*)/))) { flush(); const t2 = /\d/.test(m[1]) ? 'ol' : 'ul'; if (list && list.t !== t2) endList(); list = list || { t: t2, i: [] }; list.i.push(m[2]); continue; }
      endList(); p.push(l.trim());
    }
    flush(); endList(); return out.join('\n');
  }

  /* ---- shared pieces ---- */
  function chrome() {
    const here = document.body.dataset.section || location.pathname.split('/').pop() || 'index.html';
    const links = SITE.nav.map(([l, h]) => `<a href="${esc(h)}"${h === here ? ' aria-current="page" style="text-decoration:underline"' : ''}>${esc(l)}</a>`).join('');
    const nav = $('#nav');
    if (nav) nav.outerHTML = `<nav class="nav"><a class="logo" href="index.html"><i>${esc(SITE.initials)}</i> ${esc(SITE.name)}</a><div class="links">${links}</div><a class="btn" href="mailto:${esc(SITE.email)}">${esc(SITE.cta || "Let's talk")}</a></nav>`;
    const f = $('#footer');
    if (f) f.outerHTML = `<footer class="foot"><a class="big" href="mailto:${esc(SITE.email)}">${esc(SITE.footerCta || 'Say hello')} ↗</a><div><span>${esc(SITE.name)} · ${esc(SITE.city)} · ${esc(SITE.year || new Date().getFullYear())}</span><span>${SITE.social.map(([l, u]) => `<a href="${esc(u)}">${esc(l)}</a>`).join(' · ')}</span><span>${esc(SITE.email)}</span></div></footer>`;
    $$('[data-site]').forEach(el => { const k = el.dataset.site, v = SITE[k]; if (v == null) return; el.textContent = v; if (el.tagName === 'A' && k === 'email') el.href = 'mailto:' + v; });
    const t = document.body.dataset.title;
    document.title = t ? t + ' — ' + SITE.name : SITE.name + (SITE.role ? ' — ' + SITE.role : '');
  }
  const card = p => `<a class="card" href="project.html#${esc(p.slug)}" style="text-decoration:none">${p.cover ? `<img src="${esc(p.cover)}" alt="${esc(p.title)}">` : `<div class="ph ${esc(p.color || 'a')}">${esc(p.title)}</div>`}<div class="cap">${esc(p.title)}</div><small>${esc((p.tags || [])[0] || '')}${p.year ? ' · ' + esc(p.year) : ''}</small></a>`;
  const row = (p, i) => `<a class="lrow" href="post.html#${esc(p.slug)}"><span class="n">${pad(i + 1)}</span><span class="t">${esc(p.title)}</span><span class="d">${fmt(p.date)}</span></a>`;
  window.fitAll = () => $$('.fit').forEach(el => { el.style.fontSize = '100px'; const w = el.parentElement.clientWidth - 48; el.style.fontSize = Math.min(100 * w / el.scrollWidth, 420) + 'px'; });

  /* ---- page renderers ---- */
  const pages = {
    home() {
      $('#home-work').innerHTML = PROJECTS.slice(0, 3).map(card).join('');
      $('#home-writing').innerHTML = posts.slice(0, 3).map(row).join('');
    },
    projects() {
      const tags = [...new Set(PROJECTS.flatMap(p => p.tags || []))];
      const bar = $('#filters'), grid = $('#grid');
      const show = t => { grid.innerHTML = PROJECTS.filter(p => !t || (p.tags || []).includes(t)).map(card).join('') || '<p>Nothing here yet.</p>'; $$('button', bar).forEach(b => b.classList.toggle('on', (b.dataset.t || '') === (t || ''))); };
      bar.innerHTML = '<button data-t="">All</button>' + tags.map(t => `<button data-t="${esc(t)}">${esc(t)}</button>`).join('');
      bar.addEventListener('click', e => { if (e.target.matches('button')) show(e.target.dataset.t); });
      show('');
    },
    project() {
      const i = Math.max(0, PROJECTS.findIndex(p => p.slug === hash())), p = PROJECTS[i], n = PROJECTS[(i + 1) % PROJECTS.length];
      document.title = p.title + ' — ' + SITE.name;
      $('#ptitle').textContent = p.title; $('#psum').textContent = p.summary || '';
      $('#pmeta').innerHTML = [['Year', p.year], ['Role', p.role], ['Tags', (p.tags || []).join(', ')]].filter(x => x[1]).map(([k, v]) => `<div>${k}<b>${esc(v)}</b></div>`).join('') + (p.links || []).map(([l, u]) => `<div>Link<b><a href="${esc(u)}">${esc(l)} ↗</a></b></div>`).join('');
      $('#pbody').innerHTML = md(p.body);
      const im = $('#pimgs');
      if (p.images && p.images.length) im.innerHTML = '<div class="cards">' + p.images.map(x => `<figure class="card"><img src="${esc(x.src)}" alt="${esc(x.caption || '')}"><div class="cap" style="font-size:13px">${esc(x.caption || '')}</div></figure>`).join('') + '</div>'; else im.remove();
      $('#pnext').href = 'project.html#' + n.slug; $('#pnext').textContent = 'Next: ' + n.title + ' →';
      addEventListener('hashchange', () => location.reload());
    },
    writing() {
      const list = new URLSearchParams(location.search).get('view') === 'list';
      $('#v-scroll').classList.toggle('on', !list); $('#v-list').classList.toggle('on', list);
      const root = $('#writing-root');
      if (list) { root.innerHTML = posts.map(row).join(''); return; }
      root.innerHTML = `<div class="reader"><aside class="toc" id="toc"><div class="meta" style="margin-bottom:10px">Contents</div>${posts.map(p => `<a href="#${esc(p.slug)}" data-s="${esc(p.slug)}">${esc(p.title)}</a>`).join('')}</aside><div>${posts.map((p, i) => `<article class="post" id="${esc(p.slug)}"><div class="meta">${pad(i + 1)} / ${fmt(p.date)}${p.tags && p.tags.length ? ' / ' + esc(p.tags.join(', ')) : ''}</div><h2 class="pt">${esc(p.title)}</h2><div class="prose">${md(p.body)}</div><p style="margin-top:32px"><a class="btn" href="post.html#${esc(p.slug)}">Permalink ↗</a></p></article>`).join('')}</div></div>`;
      const links = $$('#toc a'), bar = $('#progress');
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.dataset.s === e.target.id)); }), { rootMargin: '-35% 0px -60% 0px' });
      $$('article.post').forEach(a => io.observe(a));
      addEventListener('scroll', () => { const h = document.documentElement; bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight || 1) * 100) + '%'; }, { passive: true });
      const h = hash(); if (h && document.getElementById(h)) document.getElementById(h).scrollIntoView();
    },
    post() {
      const i = Math.max(0, posts.findIndex(p => p.slug === hash())), p = posts[i];
      document.title = p.title + ' — ' + SITE.name;
      $('#ptitle').textContent = p.title;
      $('#pmeta').textContent = fmt(p.date) + (p.tags && p.tags.length ? ' / ' + p.tags.join(', ') : '');
      $('#pbody').innerHTML = md(p.body);
      const prev = posts[i + 1], next = posts[i - 1];
      $('#pprev').innerHTML = prev ? `<a href="post.html#${esc(prev.slug)}" onclick="setTimeout(()=>location.reload())">← ${esc(prev.title)}</a>` : '<span></span>';
      $('#pnext').innerHTML = next ? `<a href="post.html#${esc(next.slug)}" onclick="setTimeout(()=>location.reload())">${esc(next.title)} →</a>` : '<span></span>';
    },
    static() {}
  };

  chrome();
  const pg = document.body.dataset.page; if (pages[pg]) pages[pg]();
  window.fitAll(); addEventListener('resize', window.fitAll);
  if (document.fonts) document.fonts.ready.then(window.fitAll);
})();
