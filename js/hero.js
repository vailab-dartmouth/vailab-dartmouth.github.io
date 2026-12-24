/* Home hero: the lab name "denoises" into focus, like a diffusion sample.
   Move the pointer over it to push noise back in; it heals again.
   Respects prefers-reduced-motion (draws the final title only). */
(function () {
  'use strict';
  const hero = document.querySelector('[data-hero]');
  if (!hero) return;
  const canvas = hero.querySelector('canvas');
  const ctx = canvas && canvas.getContext('2d');
  if (!ctx) return;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const PX = 2;          // CSS pixels per low-res cell while animating
  const HS = 3;          // heat grid cell = 2^HS low-res cells
  const HOLD = 250, DUR = 2800;
  const BG = [10, 40, 28], FG = [232, 243, 234], PINE = [0, 105, 62], MINT = [160, 208, 170], VIO = [143, 123, 255];
  const FONT = s => `800 ${s}px "Bricolage Grotesque","Avenir Next","Segoe UI",system-ui,sans-serif`;
  const rgb = c => `rgb(${c[0]},${c[1]},${c[2]})`;

  let title = '', cssW, cssH, dpr, lw, lh, alpha, clean, d32, img, low, lctx, heat, hw, layout;
  let g = 0, introActive = false, t0 = 0, running = false, raf = 0, ready = false, bannerVisible = true, introPlayed = false;

  function computeLayout(left) {
    const words = title.split(/\s+/);
    const narrow = cssW < 760 && words.length > 1;
    const lines = narrow ? [words.slice(0, -1).join(' '), words[words.length - 1]] : [title];
    const m = document.createElement('canvas').getContext('2d');
    const base = 100;
    m.font = FONT(base);
    if ('letterSpacing' in m) m.letterSpacing = (-0.04 * base) + 'px';
    const widest = Math.max(...lines.map(l => m.measureText(l).width));
    const size = Math.min((cssW - left * 2) / widest * base, narrow ? 190 : 280);
    const lineH = size * 0.92;
    const top = cssH * 0.4 - (lineH * lines.length) / 2;
    return { lines, size, left, lineH, top };
  }
  function drawText(c, lay, color) {
    c.font = FONT(lay.size);
    if ('letterSpacing' in c) c.letterSpacing = (-0.04 * lay.size) + 'px';
    c.fillStyle = color; c.textBaseline = 'alphabetic';
    lay.lines.forEach((l, i) => c.fillText(l, lay.left, lay.top + lay.lineH * i + lay.size * 0.78));
  }

  function build() {
    const r = hero.getBoundingClientRect();
    cssW = Math.round(r.width); cssH = Math.round(r.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = cssW * dpr; canvas.height = cssH * dpr;
    const inner = hero.querySelector('.hero-inner');
    const left = inner.getBoundingClientRect().left - r.left + parseFloat(getComputedStyle(inner).paddingLeft);
    layout = computeLayout(left);

    lw = Math.ceil(cssW / PX); lh = Math.ceil(cssH / PX);
    low = document.createElement('canvas'); low.width = lw; low.height = lh; lctx = low.getContext('2d');
    const mk = document.createElement('canvas'); mk.width = lw; mk.height = lh;
    const mc = mk.getContext('2d'); mc.scale(1 / PX, 1 / PX); drawText(mc, layout, '#fff');
    const data = mc.getImageData(0, 0, lw, lh).data;
    alpha = new Uint8Array(lw * lh); clean = new Uint32Array(lw * lh);
    for (let i = 0; i < alpha.length; i++) {
      const a = alpha[i] = data[i * 4 + 3], k = a / 255;
      const r_ = BG[0] + (FG[0] - BG[0]) * k, g_ = BG[1] + (FG[1] - BG[1]) * k, b_ = BG[2] + (FG[2] - BG[2]) * k;
      clean[i] = 0xff000000 | ((b_ | 0) << 16) | ((g_ | 0) << 8) | (r_ | 0);
    }
    img = lctx.createImageData(lw, lh); d32 = new Uint32Array(img.data.buffer);
    hw = (lw >> HS) + 1; heat = new Float32Array(hw * ((lh >> HS) + 1));
  }

  function crisp() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = rgb(BG); ctx.fillRect(0, 0, cssW, cssH);
    drawText(ctx, layout, rgb(FG));
  }

  function step() {
    let i = 0;
    for (let y = 0; y < lh; y++) {
      const hy = (y >> HS) * hw;
      for (let x = 0; x < lw; x++, i++) {
        let lvl = g + heat[hy + (x >> HS)]; if (lvl > 1) lvl = 1;
        if (lvl < 0.004) { d32[i] = clean[i]; continue; }
        const s = 1 + ((lvl * lvl * 12) | 0);
        let sx = x - (x % s) + (s >> 1); if (sx >= lw) sx = lw - 1;
        let sy = y - (y % s) + (s >> 1); if (sy >= lh) sy = lh - 1;
        const k = alpha[sy * lw + sx] / 255;
        const cr = BG[0] + (FG[0] - BG[0]) * k, cg = BG[1] + (FG[1] - BG[1]) * k, cb = BG[2] + (FG[2] - BG[2]) * k;
        const n = Math.random();
        let nr, ng, nb;
        if (n > 0.996) { nr = VIO[0]; ng = VIO[1]; nb = VIO[2]; }
        else if (n < 0.72) { const q = n / 0.72; nr = BG[0] + (PINE[0] - BG[0]) * q; ng = BG[1] + (PINE[1] - BG[1]) * q; nb = BG[2] + (PINE[2] - BG[2]) * q; }
        else { const q = (n - 0.72) / 0.28; nr = PINE[0] + (MINT[0] - PINE[0]) * q; ng = PINE[1] + (MINT[1] - PINE[1]) * q; nb = PINE[2] + (MINT[2] - PINE[2]) * q; }
        const m = Math.min(1, lvl * 1.3);
        const R = (cr + (nr - cr) * m) | 0, G = (cg + (ng - cg) * m) | 0, B = (cb + (nb - cb) * m) | 0;
        d32[i] = 0xff000000 | (B << 16) | (G << 8) | R;
      }
    }
    lctx.putImageData(img, 0, 0);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(low, 0, 0, lw * PX * dpr, lh * PX * dpr);
  }

  function loop(now) {
    if (introActive) {
      if (!t0) t0 = now;
      const t = Math.min(1, Math.max(0, (now - t0 - HOLD) / DUR));
      g = 1 - t * t * (3 - 2 * t);
      if (t >= 1) { introActive = false; g = 0; }
    }
    let maxH = 0;
    for (let k = 0; k < heat.length; k++) {
      let v = heat[k];
      if (v > 0) { v *= 0.955; if (v < 0.01) v = 0; heat[k] = v; if (v > maxH) maxH = v; }
    }
    if (!introActive && maxH === 0) { running = false; g = 0; crisp(); if (!introPlayed) { introPlayed = true; scheduleVideos(); } return; }
    step();
    raf = requestAnimationFrame(loop);
  }
  function kick() { if (!running) { running = true; raf = requestAnimationFrame(loop); } }

  hero.addEventListener('pointermove', e => {
    if (!ready || reduce || !bannerVisible) return;
    const r = canvas.getBoundingClientRect();
    const px = (e.clientX - r.left) / PX, py = (e.clientY - r.top) / PX;
    const R = 120 / PX, cell = 1 << HS, rr = Math.ceil(R / cell) + 1;
    const cx = (px / cell) | 0, cy = (py / cell) | 0, rows = heat.length / hw;
    for (let yy = Math.max(0, cy - rr); yy <= Math.min(rows - 1, cy + rr); yy++) {
      for (let xx = Math.max(0, cx - rr); xx <= Math.min(hw - 1, cx + rr); xx++) {
        const d = Math.hypot((xx + 0.5) * cell - px, (yy + 0.5) * cell - py) / R;
        if (d < 1) { const v = 0.15 + 0.7 * (1 - d) * (1 - d); if (v > heat[yy * hw + xx]) heat[yy * hw + xx] = v; }
      }
    }
    kick();
  });

  let rt;
  window.addEventListener('resize', () => {
    if (!ready) return;
    clearTimeout(rt);
    rt = setTimeout(() => { cancelAnimationFrame(raf); running = false; introActive = false; g = 0; build(); crisp(); }, 150);
  });

  function init() {
    title = (hero.querySelector('h1').textContent || '').trim();
    if (!title) return;
    build();
    hero.classList.add('canvas-on');
    ready = true;
    if (reduce) { crisp(); return; }
    introActive = true; g = 1; running = true;
    raf = requestAnimationFrame(loop);
  }


  /* ---------- Video banner ----------
     After the title has resolved, fade into a random research video (YouTube links in data/research.js).
     When a video ends, fade back to the title, then play another random one. */
  const root = document.getElementById('hero-now');
  const ytId = u => { const m = String(u || '').match(/(?:youtu\.be\/|[?&]v=|embed\/)([\w-]{11})/); return m ? m[1] : null; };
  const clips = (window.RESEARCH || []).filter(p => p.video && p.banner !== false)
    .map(p => ({ id: ytId(p.video), p })).filter(c => c.id);
  const saveData = navigator.connection && navigator.connection.saveData;
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let bag = [], lastId = null, player = null, errors = 0, userPaused = false, scheduled = false, watchdog = 0, curClip = null, soundOn = false;
  const log = (...a) => console.log('[hero-video]', ...a);

  function nextClip() {
    if (!bag.length) {
      bag = clips.slice().sort(() => Math.random() - 0.5);
      if (bag.length > 1 && bag[bag.length - 1].id === lastId) bag.unshift(bag.pop());
    }
    const c = bag.pop(); lastId = c.id; curClip = c; return c;
  }
  function caption(c) {
    if (!root) return;
    const short = c.p.title.split(':')[0];
    const name = short.length <= 26 ? short : c.p.title;
    const url = c.p.project || c.p.paper;
    root.hidden = false;
    root.innerHTML = `<span>Now playing: ${url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(name)}</a>` : esc(name)}, ${esc(c.p.venue)} ${esc(c.p.year)}</span>` +
      `<span class="ctl"><button type="button" data-a="next">Next video</button><button type="button" data-a="pause">${userPaused ? 'Play' : 'Pause'}</button><button type="button" data-a="sound">${soundOn ? 'Mute' : 'Unmute'}</button></span>`;
    root.classList.toggle('blocked', userPaused && !hero.classList.contains('video-on'));
  }
  function fit() {
    const f = hero.querySelector('.hero-video iframe'); if (!f) return;
    const W = hero.clientWidth, H = hero.clientHeight;
    const w = Math.min(W, H * 16 / 9);               // fit the whole 16:9 frame: nothing is cropped
    f.style.width = w + 'px'; f.style.height = (w * 9 / 16) + 'px';
  }
  // If the video has not started a few seconds after loading, retry once; if the browser still refuses
  // (autoplay blocked), turn the caption button into "Play" and also start on the next tap or key press.
  function arm() {
    clearTimeout(watchdog);
    watchdog = setTimeout(() => {
      if (!bannerVisible) return;
      log('not playing yet, retrying');
      if (soundOn) { soundOn = false; try { player.mute(); } catch (e) {} if (curClip) caption(curClip); }   // sound may be what the browser refused
      try { player.playVideo(); } catch (e) {}
      watchdog = setTimeout(() => { if (bannerVisible) needGesture(); }, 3000);
    }, 3500);
  }
  function needGesture() {
    log('autoplay seems blocked: waiting for a click or tap');
    userPaused = true; if (curClip) caption(curClip);
    const go = () => { if (userPaused && player) { userPaused = false; try { player.playVideo(); } catch (e) {} if (curClip) caption(curClip); } };
    ['pointerdown', 'keydown'].forEach(ev => document.addEventListener(ev, go, { once: true, passive: true }));
  }
  function playNext() {
    const c = nextClip(); caption(c);
    userPaused = false;
    player.loadVideoById({ videoId: c.id });
    arm();
  }
  function onState(e) {
    const st = e.data; log('state', st);
    if (st === 5) { try { player.playVideo(); } catch (err) {} }   // cued but not started
    if (st === 1) {                                   // playing: fade video in, banner out
      clearTimeout(watchdog); errors = 0; userPaused = false; fit();
      try { soundOn ? player.unMute() : player.mute(); } catch (err) {}
      if (curClip) caption(curClip);
      hero.classList.add('video-on'); bannerVisible = false;
    } else if (st === 0) {                            // ended: fade back to banner, then next clip
      clearTimeout(watchdog); hero.classList.remove('video-on'); bannerVisible = true;
      setTimeout(playNext, 1800);
    }
  }
  function onError(e) {
    log('error', e && e.data); clearTimeout(watchdog);
    hero.classList.remove('video-on'); bannerVisible = true;
    if (++errors > 4) { if (root) root.hidden = true; return; }
    setTimeout(playNext, 600);
  }
  function createPlayer() {
    const c = nextClip(); caption(c);
    player = new YT.Player('hero-yt', {
      host: 'https://www.youtube-nocookie.com', videoId: c.id,
      playerVars: Object.assign({ autoplay: 1, mute: 1, controls: 0, playsinline: 1, rel: 0, modestbranding: 1, iv_load_policy: 3, fs: 0, disablekb: 1, enablejsapi: 1 },
        /^https?:$/.test(location.protocol) ? { origin: location.origin } : {}),
      events: { onReady: e => { log('ready'); e.target.mute(); e.target.playVideo(); fit(); arm(); }, onStateChange: onState, onError, onAutoplayBlocked: needGesture }
    });
    if (location.protocol === 'file:') log('opened from file://: YouTube usually refuses to play embeds here. Preview with a local server (python3 -m http.server) or publish the site.');
    if ('ResizeObserver' in window) new ResizeObserver(fit).observe(hero);
  }
  if (root) root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || !player) return;
    if (b.dataset.a === 'next') { playNext(); }
    else if (b.dataset.a === 'sound') {
      soundOn = !soundOn;
      try { if (soundOn) { player.unMute(); player.setVolume(100); } else player.mute(); } catch (err) {}
      b.textContent = soundOn ? 'Mute' : 'Unmute';
    }
    else if (b.dataset.a === 'pause') {
      userPaused = !userPaused;
      userPaused ? player.pauseVideo() : player.playVideo();
      b.textContent = userPaused ? 'Play' : 'Pause';
      if (!userPaused) clearTimeout(watchdog);
    }
  });
  function scheduleVideos() {
    if (scheduled || reduce || saveData || !clips.length) return;
    scheduled = true;
    setTimeout(() => {
      const start = () => createPlayer();
      if (window.YT && YT.Player) return start();
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { if (prev) prev(); start(); };
      const sc = document.createElement('script'); sc.src = 'https://www.youtube.com/iframe_api'; sc.async = true;
      document.head.appendChild(sc);
    }, 1800);                                         // let the finished title sit for a moment
  }

  const fonts = document.fonts && document.fonts.load
    ? Promise.race([document.fonts.load('800 100px "Bricolage Grotesque"'), new Promise(r => setTimeout(r, 1800))])
    : Promise.resolve();
  fonts.catch(() => {}).then(init);
})();
