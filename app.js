(() => {
  'use strict';
  const D = window.SHOWCASE_DATA, $ = s => document.querySelector(s), app = $('#app');
  if (!D || !Array.isArray(D.groups)) { app.innerHTML = '<p style="padding:120px 40px">No se pudo cargar data.js. Comprueba que esté junto a index.html.</p>'; return; }
  const P = D.platform, root = document.documentElement, mo = $('#mo'), scr = $('#scr'), cut = $('#cut'), cu = $('#cur'), au = $('#au'), g2 = au.getContext('2d');
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const ACC = { coral: '#ff7a59', violet: '#a58bff', lime: '#c8f060', blue: '#7aa9ff', gold: '#ffd04d', pink: '#ff8cc6' };
  const hx = a => ACC[a] || ACC.coral, rgb = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16));
  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = n => String(n).padStart(2, '0'), cnt = g => String(g.semester).startsWith('5') ? 1 : 4;
  const madeBy = P.madeBy || '5.º de Computación', school = P.school || 'IPIC';
  const flat = D.groups.flatMap(g => g.films.slice(0, cnt(g)).map((f, i) => ({ ...f, g, i })));
  flat.forEach((e, k) => { e.k = k; });
  // Orden de navegación: en 5.º semestre aparece primero Ejecutivo y después Computación.
  const groupOrderIds = ['grupo-1', 'grupo-2', 'grupo-3', 'grupo-4', 'grupo-6', 'grupo-5'];
  const groupSequence = [
    ...groupOrderIds.map(id => D.groups.find(g => g.id === id)).filter(Boolean),
    ...D.groups.filter(g => !groupOrderIds.includes(g.id))
  ];
  const R = (t, i = 0, c = '') => `<div class="r ${c}"><span style="--i:${i}">${t}</span></div>`;
  const meta = e => [e.genre, e.runtime].filter(Boolean).map(esc).join(' · ');
  // Vista previa muda del cortometraje dentro de la forma (solo archivos .mp4/.webm/.ogg)
  const prev = e => /\.(mp4|webm|ogg)(\?.*)?$/i.test(e.videoUrl || '') ? `<video class="pv" src="${esc(e.videoUrl)}" muted loop playsinline preload="metadata" aria-hidden="true" onplaying="this.style.opacity=.85" onerror="this.remove()"></video>` : '';
  const pv = (s, on) => s.querySelectorAll(on ? '.in .pv' : '.pv').forEach(v => on ? v.play().catch(() => {}) : v.pause());
  let last = null, focus = null, tgt = rgb(ACC.coral), cur = tgt.slice(), pars = [], gsel = 0;
  const setAc = a => { root.style.setProperty('--ac', hx(a)); tgt = rgb(hx(a)); };

  const filmIn = (e, big) => `<div class="bga"><i class="sh" data-par="70">${prev(e)}</i><b class="big" data-par="-40" aria-hidden="true">${pad(e.i + 1)}</b></div>
    <div class="k r"><span>${pad(e.i + 1)} / ${pad(cnt(e.g))} · ${esc(e.g.name)} · ${meta(e)}</span></div><h2>${R(esc(e.title), 1)}</h2>${big ? `<p class="ds fd" style="--i:3">${esc(e.description)}</p>` : ''}
    <div class="fb fd" style="--i:4"><span>${esc(e.team)}</span><div><button class="play" data-f="${e.k}"><i>▶</i>Ver cortometraje</button>${e.sh ? '<button class="play alt" id="shuf"><i>↻</i>Otra historia</button>' : ''}</div></div>`;
  const film = (e, big) => `<section class="fs film" style="--a:${hx(e.g.accent)}" data-s="${e.k % 4}" data-f="${e.k}" data-cur="VER">${filmIn(e, big)}</section>`;
  const randPick = () => { let e; do { e = flat[Math.floor(Math.random() * flat.length)]; } while (flat.length > 1 && e === last); last = e; return { ...e, sh: 1 }; };
  const end = full => `<section class="fs end"><div class="ring"></div>${R('Esta plataforma fue hecha por', 0, 'k')}<h2>${R(esc(madeBy), 1)}${R(`<span class="out">${esc(school)}</span>`, 2)}</h2>${full ? `<p class="tg fd" style="--i:3;margin-top:26px">${esc(P.description)}</p>` : ''}
    <div class="${full ? 'cr' : 'hb'} fd" style="--i:4">${full ? `<div><small>Creación de la plataforma</small><b>${esc(P.creator)}</b></div><div><small>Institución</small><b>${esc(P.institution)}</b></div><div><small>Edición</small><b>${esc(P.edition)}</b></div>` : `<span class="mb">${esc(P.creator)} · ${esc(P.edition)}</span><a class="cue" href="#inicio" onclick="scrollTo({top:0})"><i></i>Volver arriba</a>`}</div></section>`;
  const groupsSec = () => `<section class="fs groups"><div class="gl">${groupSequence.map((g, i) => R(`<a class="gr${i ? '' : ' on'}" href="#${esc(g.id)}" data-i="${D.groups.indexOf(g)}" data-cur="ENTRAR"><small>${esc(g.number)}</small>${esc(g.name)}</a>`, i)).join('')}</div>
    <aside class="gd fd" style="--i:3" aria-live="polite"><small id="gsem"></small><p id="gsp"></p><span class="gnum" id="gnum"></span></aside></section>`;
  function setGroup(i, color) {
    const g = D.groups[i]; gsel = i; if (color) setAc(g.accent);
    document.querySelectorAll('.gr').forEach(a => a.classList.toggle('on', +a.dataset.i === i));
    if (!$('#gsem')) return; $('#gsem').textContent = `${g.semester} · ${cnt(g)} cortometraje${cnt(g) === 1 ? '' : 's'}`; $('#gsp').textContent = g.specialty; $('#gnum').textContent = g.number;
  }

  function home() {
    const w = String(P.title || 'FUERA DE CUADRO').split(' '), half = Math.ceil(w.length / 2), tick = `<span>${flat.map(e => esc(e.title)).join('<em>✦</em>')}<em>✦</em></span>`;
    app.innerHTML = `<section class="fs hero"><div class="ring"></div><div class="rec fd" style="--i:5"><i></i>REC <b id="tc">00:00:00:00</b></div><h1 aria-label="${esc(P.title)}">${R(esc(w.slice(0, half).join(' ')))}${R(`<span class="out">${esc(w.slice(half).join(' '))}</span>`, 1)}</h1>
      <div class="mq fd" style="--i:2" aria-hidden="true"><div>${tick}${tick}</div></div>
      <div class="hb fd" style="--i:3"><p class="tg">${esc(P.tagline)}</p><span class="mb">Hecho por ${esc(madeBy)} · ${esc(school)}</span><div class="cue"><i></i>Desliza</div></div></section>
      ${groupsSec()}<section class="fs film" id="pk"></section>${end(false)}`;
    fillPick();
  }
  function fillPick() {
    const e = randPick(), s = $('#pk'); s.classList.remove('in'); s.style.setProperty('--a', hx(e.g.accent)); s.dataset.s = e.k % 4; s.dataset.f = e.k; s.dataset.cur = 'VER';
    s.innerHTML = filmIn(e, false).replace('<div class="k r">', '<div class="k r" data-x>'); setTimeout(() => { if (s.isConnected) { s.classList.add('in'); collect(); pv(s, 1); } }, 60);
  }
  function group(g) {
    const items = flat.filter(e => e.g === g), nx = groupSequence[(groupSequence.indexOf(g) + 1) % groupSequence.length];
    app.innerHTML = `<section class="fs gi"><div class="ring"></div>${R(`${esc(g.semester)} · ${items.length} cortometraje${items.length === 1 ? '' : 's'}`, 0, 'k')}<h1>${R(esc(g.name), 1)}</h1><p class="sp fd" style="--i:3">${esc(g.specialty)}</p><p class="tg fd" style="--i:4">${esc(g.intro)}</p><div class="cue fd" style="--i:5"><i></i>Desliza</div></section>
      ${items.map(e => film(e, items.length === 1)).join('')}<a class="fs nx" href="#${esc(nx.id)}" style="--a:${hx(nx.accent)}" data-cur="ENTRAR"><i class="nb"></i>${R('Siguiente grupo', 0, 'k')}<h2>${R(esc(nx.name), 1)}</h2></a>`;
  }

  function embed(url) {
    const u = String(url || '').trim(); if (!u) return '';
    const y = u.match(/(?:youtube\.com\/(?:watch\?.*v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/i), v = u.match(/vimeo\.com\/(\d+)/i), al = 'allow="autoplay; fullscreen; picture-in-picture" allowfullscreen';
    if (y) return `<iframe src="https://www.youtube-nocookie.com/embed/${y[1]}?autoplay=1&rel=0" title="Video" ${al}></iframe>`;
    if (v) return `<iframe src="https://player.vimeo.com/video/${v[1]}?autoplay=1" title="Video" ${al}></iframe>`;
    if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(u)) return `<video controls autoplay playsinline src="${esc(u)}"></video>`;
    return `<iframe src="${esc(u)}" title="Video" ${al}></iframe>`;
  }
  function openFilm(e) {
    focus = document.activeElement; pv(app, 0);
    $('#mm').textContent = `${e.g.name} · ${e.g.semester}`; $('#mt').textContent = e.title; $('#mdsc').textContent = e.description;
    $('#mch').innerHTML = [e.genre, e.runtime, e.team, ...(e.members || [])].filter(Boolean).map(t => `<span>${esc(t)}</span>`).join('');
    scr.innerHTML = embed(e.videoUrl) || 'Video pendiente<small>Agrega el enlace en videoUrl dentro de data.js</small>';
    mo.classList.add('on'); mo.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; $('#mx').focus();
  }
  function closeFilm() {
    if (!mo.classList.contains('on')) return;
    mo.classList.remove('on'); mo.setAttribute('aria-hidden', 'true'); scr.innerHTML = ''; document.body.style.overflow = ''; pv(app, 1);
    if (focus && focus.focus) focus.focus();
  }
  mo.addEventListener('click', e => { if (e.target === mo) closeFilm(); });
  $('#mx').addEventListener('click', closeFilm);
  addEventListener('keydown', e => {
    if (e.key === 'Escape') closeFilm();

    // Evita que las flechas del teclado desplacen o naveguen por la página.
    // Se conservan las flechas cuando el usuario está interactuando con el reproductor.
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
      const target = e.target;
      const playerControl = target instanceof Element && !!target.closest('.scr video, .scr iframe, input, textarea, select, [contenteditable="true"]');
      if (!playerControl) e.preventDefault();
    }
  }, { passive: false });
  app.addEventListener('click', e => {
    if (e.target.closest('#shuf')) { fillPick(); return; }
    const b = e.target.closest('[data-f]'); if (b) openFilm(flat[+b.dataset.f]);
  });
  app.addEventListener('mouseover', e => { const a = e.target.closest('.gr'); if (a) setGroup(+a.dataset.i, true); });
  app.addEventListener('focusin', e => { const a = e.target.closest('.gr'); if (a) setGroup(+a.dataset.i, true); });

  // Revelado por pantalla y parallax suave
  const io = new IntersectionObserver(es => es.forEach(e => { const r = e.intersectionRatio; if (r >= .3) { e.target.classList.add('in'); pv(e.target, 1); } else if (r === 0) { e.target.classList.remove('in'); pv(e.target, 0); } }), { threshold: [0, .3] });
  const collect = () => { pars = [...app.querySelectorAll('[data-par]')]; };
  function render() {
    closeFilm(); io.disconnect();
    const h = (location.hash || '#inicio').slice(1), g = D.groups.find(x => x.id === h);
    if (g) group(g); else if (h === 'grupos') app.innerHTML = groupsSec(); else if (h === 'creditos') app.innerHTML = end(true); else home();
    setAc(g ? g.accent : 'coral'); if (!g && (h === 'grupos' || !['creditos'].includes(h))) setGroup(0, false);
    app.querySelectorAll('.fs').forEach(s => io.observe(s)); collect();
    document.querySelectorAll('.top nav a').forEach(a => a.classList.toggle('on', a.dataset.r === (g ? 'grupos' : h === 'grupos' || h === 'creditos' ? h : 'inicio')));
    scrollTo({ top: 0, behavior: 'instant' });
  }
  addEventListener('hashchange', () => { cut.classList.remove('go'); void cut.offsetWidth; cut.classList.add('go'); setTimeout(render, 540); });
  $('#ftl').textContent = `© ${new Date().getFullYear()} · Hecho por ${madeBy} · ${school}`; $('#ftr').textContent = P.title || '';

  // Fondo aurora, cursor y parallax
  const BL = [[0, .13, .17, 0, .45], [0, .09, .11, 2, .4], [1, .11, .07, 4, .45], [2, .07, .13, 1, .4], [3, .1, .08, 3, .35]], FIX = [[109, 93, 224], [60, 140, 255], [255, 100, 190]];
  let W = 0, H = 0, tx = innerWidth / 2, ty = innerHeight / 2, cx = tx, cy = ty;
  const size = () => { W = au.width = Math.ceil(innerWidth / 5); H = au.height = Math.ceil(innerHeight / 5); };
  const draw = t => {
    g2.globalCompositeOperation = 'source-over'; g2.fillStyle = '#050408'; g2.fillRect(0, 0, W, H); g2.globalCompositeOperation = 'lighter';
    BL.forEach(([k, fx, fy, ph, r]) => {
      const c = (k ? FIX[k - 1] : cur).map(Math.round), x = W * (.5 + .42 * Math.sin(t * fx + ph)), y = H * (.5 + .42 * Math.cos(t * fy + ph * 1.7)), gr = g2.createRadialGradient(x, y, 0, x, y, Math.max(W, H) * r);
      gr.addColorStop(0, `rgba(${c},.26)`); gr.addColorStop(1, `rgba(${c},0)`); g2.fillStyle = gr; g2.fillRect(0, 0, W, H);
    });
  };
  size(); addEventListener('resize', size);
  if (fine) addEventListener('pointermove', e => {
    tx = e.clientX; ty = e.clientY;
    const t = e.target.closest('[data-cur]'), isFilm = !!(t && t.classList.contains('film'));
    cu.dataset.t = isFilm ? '' : (t ? t.dataset.cur : '');
    cu.classList.toggle('big', !!t);
    cu.classList.toggle('play', isFilm);
  }, { passive: true });
  (function loop(now) {
    cur = cur.map((v, i) => v + (tgt[i] - v) * .04); draw(now / 1000);
    if (fine) { cx += (tx - cx) * .16; cy += (ty - cy) * .16; cu.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`; app.style.setProperty('--mx', (cx / innerWidth - .5).toFixed(3)); app.style.setProperty('--my', (cy / innerHeight - .5).toFixed(3)); }
    pars.forEach(el => { const r = el.closest('.fs').getBoundingClientRect(); if (r.bottom < -200 || r.top > innerHeight + 200) return; const t = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; el._v = (el._v || 0) + (t - (el._v || 0)) * .1; el.style.translate = `0 ${(-el._v * +el.dataset.par).toFixed(1)}px`; });
    if (!RM) requestAnimationFrame(loop);
  })(0);
  // Barra de progreso y código de tiempo de cámara
  const pg = $('#pg'), t0 = performance.now();
  addEventListener('scroll', () => { pg.style.transform = `scaleX(${(scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)).toFixed(4)})`; }, { passive: true });
  setInterval(() => { const t = $('#tc'); if (!t) return; const m = performance.now() - t0; t.textContent = [m / 3.6e6, m / 6e4 % 60, m / 1e3 % 60].map(v => pad(Math.floor(v))).join(':') + ':' + pad(Math.floor(m / 1e3 * 24) % 24); }, 42);
  render();
})();
