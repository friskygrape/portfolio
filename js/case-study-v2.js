/* CASE STUDY TEMPLATE v2: side TOC, carousel, variant toggle, looping videos, hero meta, the nav's night state.
   Pair with css/case-study-v2.css. */
/* TOC items over a dark band: light text (the nav's night state is set at the end of this file) */
(function () {
  const dark = [...document.querySelectorAll('.band--night, .more')];
  const over = y => dark.some(d => { const r = d.getBoundingClientRect(); return r.top <= y && r.bottom >= y; });
  const items = [...document.querySelectorAll('.toc-list a, .toc-link, .toc-back')];
  const check = () => {
    items.forEach(a => { const r = a.getBoundingClientRect(); a.classList.toggle('on-night', r.height > 0 && over(r.top + r.height / 2)); });
  };
  addEventListener('scroll', check, { passive: true }); addEventListener('resize', check); check();
})();

/* (The section pill's script was removed with the glass nav, 2026-11-27: ../Portfolio-archive/glass-nav-2026-11-27/pages/case-study-v2.js) */

/* Side TOC: marks the section you're in (its dash grows into a line and pushes the text inward). Clicks use the browser's smooth scroll,
   which turns off under reduced motion. */
(function () {
  const links = [...document.querySelectorAll('.toc-link')];
  if (!links.length) return;
  const secs = links.map(a => document.getElementById(a.getAttribute('href').slice(1)));
  const update = () => {
    const line = 180;   /* just under the nav */
    let i = 0; secs.forEach((s, k) => { if (s && s.getBoundingClientRect().top <= line) i = k; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) i = secs.length - 1;
    links.forEach((a, k) => { a.classList.toggle('is-on', k === i); if (k === i) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  };
  addEventListener('scroll', update, { passive: true }); addEventListener('resize', update); update();
})();


/* The nav's behaviour lives in js/site-nav.js (its night state over dark bands: the end of this file). */


/* The page width without the scrollbar, so the column and variant B's bleed line up exactly. */
(function () {
  const set = () => document.documentElement.style.setProperty('--vw', document.body.getBoundingClientRect().width + 'px');
  set(); addEventListener('resize', set);
})();

/* Carousel variant: B (extends past the column) is the default; the A/B switch was removed from the pages. */
(function () {
  const root = document.documentElement;
  const btns = document.querySelectorAll('.variant button');
  function set(v, push) {
    root.classList.toggle('is-b', v === 'b');
    btns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === v)));
    if (push) { const u = new URL(location.href); u.searchParams.set('v', v); history.replaceState(null, '', u); }
    document.querySelectorAll('[data-carousel]').forEach(c => c._sync && c._sync(true));
  }
  btns.forEach(b => b.addEventListener('click', () => set(b.dataset.v, true)));
  set(new URLSearchParams(location.search).get('v') === 'a' ? 'a' : 'b', false);   /* B (extends) on every page for now (Deron, 2026-11-27); ?v=a still shows A */
})();

/* Carousel slides: fetch every slide's image as the carousel nears the screen, so a swipe never lands on a blank slide
   (lazy images off to the side of a scroller otherwise wait until they're scrolled into it). */
if ('IntersectionObserver' in window) {
  const near = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    near.unobserve(e.target);
    e.target.querySelectorAll('img[loading="lazy"]').forEach(img => { img.loading = 'eager'; });
  }), { rootMargin: '0px 0px 1200px 0px' });
  document.querySelectorAll('[data-carousel]').forEach(c => near.observe(c));
}

/* Carousel: scroll-snap track, arrows and a count. */
document.querySelectorAll('[data-carousel]').forEach(c => {
  const track = c.querySelector('.carousel-track');
  const slides = [...track.children];
  const prev = c.querySelector('[data-prev]'), next = c.querySelector('[data-next]');
  const cur = c.querySelector('[data-cur]');
  const pad = n => String(n).padStart(2, '0');   /* 01 / 05, like the eyebrow numbers (Deron, 2026-11-27) */
  c.querySelector('[data-total]').textContent = pad(slides.length);
  const index = () => {
    const x = track.scrollLeft; let best = 0, d = Infinity;
    slides.forEach((s, i) => { const dd = Math.abs(s.offsetLeft - track.offsetLeft - x); if (dd < d) { d = dd; best = i; } });
    return best;
  };
  const update = () => { const i = index(); cur.textContent = pad(i + 1); prev.disabled = i === 0; next.disabled = i === slides.length - 1; c.classList.toggle('at-end', i === slides.length - 1); };
  const go = i => { const s = slides[Math.max(0, Math.min(slides.length - 1, i))]; track.scrollTo({ left: s.offsetLeft - track.offsetLeft }); };
  prev.addEventListener('click', () => go(index() - 1));
  next.addEventListener('click', () => go(index() + 1));
  track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); go(index() + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(index() - 1); } });
  let t; track.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(update, 60); }, { passive: true });
  c._sync = reset => { if (reset) track.scrollTo({ left: 0, behavior: 'instant' }); update(); };
  update();
});

/* Case-study videos (class="lazy-video") are loaded and played by js/lazy-video.js (2026-11-26, off Cloudinary). */
/* Videos autoplay, muted and looping, only while in view (the site's rule). */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const io = new IntersectionObserver(es => es.forEach(e => { e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause(); }), { threshold: 0.25 });
  document.querySelectorAll('.js-loop').forEach(v => io.observe(v));
})();

/* Data visualisation (Discounts research, .dv-*): each [data-dv] plays its moment once when it enters view.
   Only when motion is allowed; otherwise the end states show. The channel numerals count to their real figures with the seats. */
(function () {
  const sets = document.querySelectorAll('[data-dv]');
  if (!sets.length || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ease = t => 1 - Math.pow(1 - t, 3);
  const count = (el, delay, dur) => {
    const to = +el.dataset.count; let t0;
    const tick = now => { t0 ??= now; const t = Math.min(1, Math.max(0, (now - t0 - delay) / dur)); el.textContent = Math.round(to * ease(t)); if (t < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  };
  sets.forEach(s => {
    s.querySelectorAll('.dv-chan').forEach((c, k) => {
      c.style.setProperty('--c', k);
      c.querySelectorAll('.dv-waffle i').forEach((d, i) => d.style.setProperty('--fd', (k * 220 + 200 + i * 9) + 'ms'));
    });
    s.querySelectorAll('[data-count]').forEach(el => { el.textContent = '0'; });
    /* jump straight to the empty state: without this the seats fade out on their staggered delays,
       and a chart already in view on refresh is told to fill before it ever emptied (so it "just appears") */
    s.classList.add('dv-instant', 'dv-armed');
    void s.offsetWidth;
    s.classList.remove('dv-instant');
  });
  const play = s => requestAnimationFrame(() => requestAnimationFrame(() => {   /* let the empty state paint first */
    s.classList.add('is-in');
    s.querySelectorAll('.dv-chan').forEach((c, k) => { const el = c.querySelector('[data-count]'); count(el, k * 220 + 200, Math.max(500, +el.dataset.count * 9 + 250)); });
  }));
  const start = () => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); play(e.target); } }), { threshold: 0.35 });
    sets.forEach(s => io.observe(s));
  };
  /* after load: before the images above have their height, a chart can sit briefly in the first screen and play unseen */
  document.readyState === 'complete' ? start() : addEventListener('load', start, { once: true });
})();

/* Text reveal: every text block fades up as it scrolls into view, list items stagger in, stats count up.
   Units are the text elements themselves, or a whole <li> for list items. Skips the side TOC and [data-dv] charts. */
(function () {
  const html = document.documentElement;
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) { html.classList.remove('rv-pre'); return; }
  const TEXT = '.eyebrow, .display, .page-title, .heading, .subheading, .item-title, .lead, .body, .caption-title, .caption, .label, .stat, .quote';
  const SKIP = '.cs-rail, nav, [data-dv]';
  const main = document.querySelector('main');
  if (!main) { html.classList.remove('rv-pre'); return; }
  const units = [];
  /* media first (a carousel moves as one, captions with it), so text inside them isn't animated twice */
  main.querySelectorAll('.carousel, .shot, .visual').forEach(el => {
    if (el.closest(SKIP) || (el.parentElement && el.parentElement.closest('.rv'))) return;
    el.classList.add('rv', 'rv--media'); units.push(el);
  });
  main.querySelectorAll(TEXT).forEach(el => {
    if (el.closest(SKIP)) return;
    const li = el.closest('li');
    const unit = li && main.contains(li) && !li.closest(SKIP) ? li : el;
    if (!unit.classList.contains('rv') && !unit.parentElement.closest('.rv')) { unit.classList.add('rv'); units.push(unit); }
  });
  /* stats: wrap each number so it can count up, keeping prefixes and suffixes ($6.7M, 18 → 12 min, 96%) */
  const counters = new Map();
  main.querySelectorAll('.stat').forEach(st => {
    if (st.closest(SKIP)) return;
    const nums = [];
    const walk = n => {
      if (n.nodeType === 3) {
        const parts = n.textContent.split(/(\d[\d,]*(?:\.\d+)?)/);
        if (parts.length < 2) return;
        const frag = document.createDocumentFragment();
        parts.forEach((t, i) => {
          if (i % 2) { const sp = document.createElement('span'); sp.className = 'rv-num'; sp.textContent = t; sp.dataset.to = t; frag.append(sp); nums.push(sp); }
          else if (t) frag.append(t);
        });
        n.replaceWith(frag);
      } else [...n.childNodes].forEach(walk);
    };
    walk(st);
    if (!nums.length) return;
    /* the number keeps its natural width as it counts, so it only shifts a little as digits change; nothing is reserved or reset */
    /* reserve the stat's widest width so the layout around it (its column, its neighbours) never moves while it counts;
       the number itself is left (or centre) aligned inside and keeps its natural width. Re-measured once the fonts land. */
    const lock = () => {
      const now = nums.map(sp => sp.textContent);
      /* digits aren't equal widths (0 and 7 are wider than 1), so a number on its way up can be wider than where it lands:
         reserve the width of the number with every digit set to the font's widest digit */
      const r = document.createRange(); r.selectNodeContents(st);
      let wide = '0', best = 0;
      '0123456789'.split('').forEach(dg => { nums.forEach(sp => { sp.textContent = sp.dataset.to.replace(/\d/g, dg); }); const w = r.getBoundingClientRect().width; if (w > best) { best = w; wide = dg; } });
      nums.forEach(sp => { sp.textContent = sp.dataset.to.replace(/\d/g, wide); });
      st.style.minWidth = Math.ceil(r.getBoundingClientRect().width) + 'px';
      /* each number counts inside a fixed box as wide as its widest value, right-aligned, so the text beside it ($, M, +, %)
         stays put while the digits change; the box is released when the count lands (2026-11-28: Discounts layout shift) */
      nums.forEach(sp => { if (sp.dataset.done) return; sp.style.display = 'inline-block'; sp.style.textAlign = 'right'; sp.style.width = ''; sp.style.width = Math.ceil(sp.getBoundingClientRect().width) + 'px'; });
      /* and its tallest height: on phones a before → after stat can wrap partway through the count (Optik's 200 → 2,500+),
         which pushed everything below down mid-count. Reserving the final height keeps the page still. */
      st.style.minHeight = '';
      /* if the finished stat breaks after its arrow, keep that break for the whole count so the number doesn't hop between lines */
      const nw = st.querySelector('.nw');
      if (nw) {
        st.classList.remove('is-split'); nums.forEach(sp => { sp.textContent = sp.dataset.to; });
        st.classList.toggle('is-split', nw.getBoundingClientRect().top > st.getBoundingClientRect().top + 4);
      }
      const tall = [wide, ...'0123456789'.split('')].reduce((h, dg) => { nums.forEach(sp => { sp.textContent = sp.dataset.to.replace(/\d/g, dg); }); return Math.max(h, st.getBoundingClientRect().height); }, 0);
      nums.forEach(sp => { sp.textContent = sp.dataset.to; }); st.style.minHeight = Math.ceil(Math.max(tall, st.getBoundingClientRect().height)) + 'px';
      nums.forEach((sp, i) => { sp.textContent = now[i]; });
    };
    nums.forEach(sp => { sp.textContent = (0).toFixed((sp.dataset.to.split('.')[1] || '').length); });   /* starts on the same 0 the count begins with (0, 0.0) */
    lock(); if (document.fonts) document.fonts.ready.then(lock);
    addEventListener('resize', lock);
    counters.set(st, nums);
    (st.closest('.rv') || st).classList.add('rv--stat');
  });
  const ease = t => 1 - Math.pow(1 - t, 3);
  const count = (sp, delay) => {
    const raw = sp.dataset.to, to = parseFloat(raw.replace(/,/g, '')), dec = (raw.split('.')[1] || '').length, comma = raw.includes(',');
    let t0;
    const tick = now => {
      t0 ??= now;
      const t = Math.min(1, Math.max(0, (now - t0 - delay) / 1200));   /* same length as the stat's fade and rise */
      const v = (to * ease(t)).toFixed(dec);
      sp.textContent = comma ? Number(v).toLocaleString('en-CA', { minimumFractionDigits: dec }) : v;
      if (t < 1) requestAnimationFrame(tick); else { sp.textContent = raw; sp.dataset.done = '1'; sp.style.display = sp.style.textAlign = sp.style.width = ''; }
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver(es => {
    const ins = es.filter(e => e.isIntersecting).map(e => e.target)
      .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top || a.getBoundingClientRect().left - b.getBoundingClientRect().left);
    ins.forEach((u, i) => {
      io.unobserve(u);
      const d = Math.min(i, 8) * 90;
      u.style.setProperty('--rv-d', d + 'ms');
      u.classList.add('is-in');
      [u, ...u.querySelectorAll('.stat')].forEach(st => (counters.get(st) || []).forEach(sp => count(sp, d)));   /* counts while it fades and rises */
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  units.forEach(u => io.observe(u));
  requestAnimationFrame(() => html.classList.remove('rv-pre'));
})();

/* Full size: an image opens large in a dialog on click (Escape or a click closes it), a video gets an expand button
   that takes it full screen with the browser's own controls, and shows those controls on hover. Ported from the v1 template (js/case-study.js). */
(function () {
  const main = document.querySelector('main');
  if (!main) return;
  const lb = document.createElement('dialog');
  lb.className = 'lb'; lb.setAttribute('aria-label', 'Image, full size');
  lb.innerHTML = '<button type="button" class="lb-x" aria-label="Close">Close</button><img alt="" />';
  document.body.appendChild(lb);
  const lbImg = lb.querySelector('img');
  let opener = null;
  lb.addEventListener('click', () => { if (lb.open) lb.close(); });
  lb.addEventListener('close', () => { if (opener) opener.focus(); });
  if (lb.showModal) main.querySelectorAll('.shot img, .visual img').forEach(img => {
    if (img.closest('a, .cs-rail, [data-dv]')) return;
    const m = img.closest('.shot') || img.parentElement;
    if (m.classList.contains('is-zoom')) return;
    m.classList.add('is-zoom'); m.tabIndex = 0; m.setAttribute('role', 'button');
    m.setAttribute('aria-label', 'View full size' + (img.alt ? ': ' + img.alt : ''));
    const open = () => { opener = m; lbImg.src = img.currentSrc || img.src; lbImg.alt = img.alt; lb.showModal(); };
    m.addEventListener('click', open);
    m.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  });
  main.querySelectorAll('.shot video, .visual video').forEach(v => {
    if (v.controls) return;
    const m = v.closest('.shot') || v.parentElement;
    m.classList.add('has-vfs');
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'vfs'; b.setAttribute('aria-label', 'Watch full screen');
    b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
    m.appendChild(b);
    b.addEventListener('click', () => {
      if (v.dataset.src && !v.getAttribute('src')) v.src = v.dataset.src;
      v.controls = true;
      const go = v.requestFullscreen || v.webkitRequestFullscreen;
      if (go) { const r = go.call(v); if (r && r.catch) r.catch(() => { v.controls = false; }); }
      else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();   /* iPhone */
    });
    /* Controls on hover (Deron, 2026-12-02): a mouse over the video shows the browser's controls (play, pause, scrub,
       full screen) and hides them again on the way out. A tap on a touch screen turns them on, and the browser fades
       them while it plays. Keyboard focus shows them too. The expand button steps aside while the controls are up. */
    const fs = () => document.fullscreenElement === v || document.webkitFullscreenElement === v;
    const on = () => { v.controls = true; m.classList.add('has-controls'); };
    const off = () => { if (fs() || m.matches(':hover') || m.contains(document.activeElement) || m.dataset.touched) return; v.controls = false; m.classList.remove('has-controls'); };
    v.tabIndex = 0;
    m.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') on(); });
    m.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') off(); });
    m.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' && !v.controls) { m.dataset.touched = '1'; on(); } });
    v.addEventListener('focus', on);
    v.addEventListener('blur', () => setTimeout(off));
    document.addEventListener('fullscreenchange', off); document.addEventListener('webkitfullscreenchange', off);
    v.addEventListener('webkitendfullscreen', off);
  });
})();

/* ════════ HERO META: one row, or two by two (Deron, 2026-11-27) ════════
   The meta (Role, Team, Timeline, Areas) sits in one row when every value fits on its line,
   otherwise two by two (never three). Under 560px the CSS makes it one column. */
(function () {
  const meta = document.querySelector('.band--hero .meta');
  if (!meta) return;
  const fit = () => {
    meta.classList.remove('meta--grid');
    if (meta.scrollWidth > meta.clientWidth + 1) meta.classList.add('meta--grid');
  };
  fit();
  new ResizeObserver(fit).observe(meta.parentElement);
  if (document.fonts) document.fonts.ready.then(fit);
})();

/* ════════ NAV NIGHT STATE over the dark bands (2026-11-27) ════════
   The live nav (css/nav.css + js/site-nav.js) has an .is-night look. Here it turns on while a .band--night
   sits under the nav's bar. */
(function () {
  const nav = document.querySelector('nav.nav');
  const bands = [...document.querySelectorAll('.band--night')];
  if (!nav || !bands.length) return;
  let queued = false;
  const check = () => {
    queued = false;
    const y = nav.offsetHeight / 2;
    nav.classList.toggle('is-night', bands.some((b) => { const r = b.getBoundingClientRect(); return r.top <= y && r.bottom >= y; }));
  };
  const q = () => { if (!queued) { queued = true; requestAnimationFrame(check); } };
  addEventListener('scroll', q, { passive: true }); addEventListener('resize', q); check();
})();

/* ════════ RETENTION CHARTS (Onboarding Impact): the bars grow in (2026-11-27) ════════
   Each chart plays once when it enters view: per month, the Without bar rises, then the With bar, and each
   percentage counts up from 0 as its bar grows (Deron, 2026-11-27). Reduced motion or no script: the finished chart. */
(function () {
  const charts = [...document.querySelectorAll('.cs-retention-chart')];
  if (!charts.length || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const DUR = 900, ease = t => 1 - Math.pow(1 - t, 3);   /* matches the bars' --out ease and 900ms */
  const delayOf = el => { const m = el.getAttribute('class').match(/--g(\d)-(with|without)/); return m ? 200 + (+m[1] - 1) * 120 + (m[2] === 'with' ? 50 : 0) : 0; };
  charts.forEach(c => {
    c.querySelectorAll('.cs-retention-bar, .cs-retention-label').forEach(el => el.style.setProperty('--d', delayOf(el) + 'ms'));
    /* each number rides on top of its bar: it starts lowered by the bar's height and rises with it */
    c.querySelectorAll('.cs-retention-label').forEach(t => { const g = (t.getAttribute('class').match(/--g\d-(?:with|without)/) || [])[0]; const bar = g && c.querySelector('.cs-retention-bar' + g); if (bar) t.style.setProperty('--h', bar.getAttribute('height') + 'px'); });
    c.querySelectorAll('.cs-retention-label').forEach(t => { const m = t.textContent.trim().match(/^([\d.]+)(.*)$/); if (!m) return; t.dataset.to = m[1]; t.dataset.dp = (m[1].split('.')[1] || '').length; t.dataset.unit = m[2]; t.textContent = (0).toFixed(+t.dataset.dp) + m[2]; });
    c.classList.add('rt-instant', 'is-armed');   /* hide the bars without animating them down */
    void c.offsetWidth;
    c.classList.remove('rt-instant');
  });
  const count = t => { const to = +t.dataset.to, dp = +t.dataset.dp, u = t.dataset.unit, d = delayOf(t); let t0;
    const tick = now => { t0 ??= now; const k = Math.min(1, Math.max(0, (now - t0 - d) / DUR)); t.textContent = (to * ease(k)).toFixed(dp) + u; if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick); };
  const play = c => requestAnimationFrame(() => { c.classList.add('is-in'); c.querySelectorAll('.cs-retention-label[data-to]').forEach(count); });
  const start = () => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); play(e.target); } }), { threshold: 0.45 });
    charts.forEach(c => io.observe(c));
  };
  document.readyState === 'complete' ? start() : addEventListener('load', start, { once: true });
})();

/* Support chat (Optik): plays out like a live conversation when it scrolls into view. Each message first shows as a small
   typing bubble with bouncing dots, then the bubble grows into the full message and its text fades in. The agent speaks first,
   then the customer's three replies follow one after another. Reduced motion shows the whole chat at once. */
(function () {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.chat').forEach(chat => {
    const bubbles = [...chat.querySelectorAll('.bubble')];
    if (!bubbles.length) return;
    const dots = document.createElement('span');
    dots.className = 'chat-typing'; dots.setAttribute('aria-hidden', 'true');
    dots.innerHTML = '<i></i><i></i><i></i>';
    chat.append(dots);
    const DW = 72, DH = 44;   /* the typing bubble's size, matching .chat-typing */
    /* each bubble's clip: its full shape, and the small typing bubble in its tail corner, with the same corner radii */
    const shape = () => bubbles.forEach(b => {
      const cs = getComputedStyle(b), w = b.offsetWidth, h = b.offsetHeight, right = b.classList.contains('bubble--agent');
      const r = [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius].join(' ');
      const top = Math.max(0, h - DH), side = Math.max(0, w - DW);
      b.style.setProperty('--clip-full', `inset(0 0 0 0 round ${r})`);
      b.style.setProperty('--clip-typing', right ? `inset(${top}px 0 0 ${side}px round ${r})` : `inset(${top}px ${side}px 0 0 round ${r})`);
    });
    chat.classList.add('chat--armed');
    shape(); addEventListener('resize', shape);
    if (document.fonts) document.fonts.ready.then(shape);
    const wait = ms => new Promise(r => setTimeout(r, ms));
    const play = async () => {
      await wait(250);
      for (const [i, b] of bubbles.entries()) {
        const right = b.classList.contains('bubble--agent');
        dots.classList.toggle('is-right', right);
        dots.style.top = (b.offsetTop + b.offsetHeight - DH) + 'px';
        dots.style.left = right ? (b.offsetLeft + b.offsetWidth - DW) + 'px' : b.offsetLeft + 'px';
        b.classList.add('is-typing'); dots.classList.add('is-on');
        await wait(500);   /* typing; the whole chat finishes within 4s (Deron, 2026-11-28) */
        dots.classList.remove('is-on');
        b.classList.add('is-on');   /* the typing bubble grows into the message */
        if (i < bubbles.length - 1) await wait(300);
      }
    };
    const io = new IntersectionObserver(es => {
      if (es.some(e => e.isIntersecting)) { io.disconnect(); play(); }
    }, { threshold: 0.6 });
    io.observe(chat);
  });
})();
