/* Case-study template runtime. Needs site.js first. Modules are found by class, so a new
   project page only has to reuse the markup in case-zhang-chun-xia-poster.html. */
(() => {
const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t;
const touch = matchMedia('(hover: none)').matches;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const CJK = '　-〿一-鿿＀-￯';

/* A1/A2 reveals ------------------------------------------------------------ */
// .mk starts fully clipped, which IntersectionObserver counts as invisible, so watch its parent instead
const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const t = e.target; (t._mk || [t]).forEach(x => x.classList.add('in')); io.unobserve(t); }), { threshold: .15 });
$$('[data-stagger]').forEach(g => [...g.children].forEach((c, i) => c.style.setProperty('--d', i * (+g.dataset.stagger || 120) + 'ms')));
$$('.rv').forEach(el => io.observe(el));
$$('.mk').forEach(el => { const p = el.parentElement; (p._mk = p._mk || []).push(el); io.observe(p); });

/* hero title: split per language ------------------------------------------ */
function hero() { $$('.m-hero h1 .line').forEach(l => { if (l.offsetParent === null) return; if (!l.dataset.src) l.dataset.src = l.innerHTML; l.innerHTML = l.dataset.src; Site.split(l); Site.animate(l, 250); }); }

/* M10 quote words ---------------------------------------------------------- */
function words() {
  $$('.m-quote .q').forEach(q => {
    if (!q.dataset.src) q.dataset.src = q.innerHTML;
    q.innerHTML = q.dataset.src;
    const re = new RegExp('[' + CJK + ']|\\s+|[^\\s' + CJK + ']+', 'g');
    (function wrap(n) { [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) { const f = document.createDocumentFragment();
        (c.textContent.match(re) || []).forEach(w => { if (/^\s+$/.test(w)) f.appendChild(document.createTextNode(w)); else { const s = document.createElement('span'); s.className = 'w'; s.textContent = w; f.appendChild(s); } });
        c.replaceWith(f);
      } else wrap(c); }); })(q);
  });
}

/* M08 drag carousel -------------------------------------------------------- */
const label = document.createElement('div'); label.className = 'drag-label'; document.body.appendChild(label);
let lx = 0, ly = 0, tx = 0, ty = 0;
let trackPointer = false;
addEventListener('mousemove', e => {
  tx = e.clientX; ty = e.clientY;
  trackPointer = !!e.target.closest('[data-zoom-frame]');
  if (trackPointer && !touch) {
    lx = tx; ly = ty;
    label.style.translate = `${lx}px ${ly}px`;
  }
});
function setLabel(txt) { if (touch) return; label.textContent = txt || ''; label.classList.toggle('on', !!txt); }
const carousels = $$('.m-drag').map(m => {
  const vp = $('.vp', m), rail = $('.rail', m), slides = $$('.slide', m), dots = $('.dots', m), cnt = $('.cnt', m);
  dots.innerHTML = slides.map(() => '<i></i>').join('');
  const st = { x: 0, target: 0, idx: 0, down: false, sx: 0, st: 0, v: 0, lastX: 0 };
  const centered = m.hasAttribute('data-center');
  const single = m.hasAttribute('data-single');
  const pos = i => {
    if (single) return 0;
    const offset = slides[i].offsetLeft - slides[0].offsetLeft;
    return centered ? (rail.clientWidth - slides[i].offsetWidth) / 2 - offset : -offset;
  };
  const render = () => { rail.style.transform = `translate3d(${st.x}px,0,0)`; };
  const align = () => { st.x = st.target = pos(st.idx); render(); };
  const maxI = () => slides.length - 1;
  const go = i => { st.idx = clamp(i, 0, maxI()); st.target = pos(st.idx); if (reduced) align(); update(); };
  const update = () => { slides.forEach((s, i) => s.classList.toggle('on', i === st.idx)); $$('i', dots).forEach((d, i) => d.classList.toggle('on', i === st.idx)); cnt.textContent = String(st.idx + 1).padStart(2, '0') + ' / ' + String(slides.length).padStart(2, '0'); };
  vp.addEventListener('pointerdown', e => { st.down = true; st.sx = e.clientX; st.st = st.x; st.lastX = e.clientX; st.v = 0; vp.setPointerCapture(e.pointerId); });
  vp.addEventListener('pointermove', e => { if (!st.down || single) return; st.v = e.clientX - st.lastX; st.lastX = e.clientX; st.target = st.st + (e.clientX - st.sx) * 1.1; });
  const up = e => { if (!st.down) return; st.down = false;
    if (single) {
      if (e.type === 'pointercancel') return;
      const distance = st.sx - e.clientX;
      if (Math.abs(distance) > 32) go(st.idx + Math.sign(distance));
      else if (Math.abs(distance) < 6) $('img', slides[st.idx]).click();
      return;
    }
    const proj = st.target + st.v * 12; // throw with inertia, then snap to the nearest slide
    let best = 0, bd = 1e9; slides.forEach((s, i) => { const d = Math.abs(pos(i) - proj); if (d < bd) { bd = d; best = i; } }); go(best); };
  vp.addEventListener('pointerup', up); vp.addEventListener('pointercancel', up);
  vp.addEventListener('mouseenter', () => setLabel(Site.t('拖动', 'DRAG'))); vp.addEventListener('mouseleave', () => setLabel(''));
  $('.prev', m).onclick = () => go(st.idx - 1); $('.next', m).onclick = () => go(st.idx + 1);
  m.addEventListener('keydown', e => {
    if (lb.classList.contains('on')) return;
    if (e.key === 'ArrowLeft') go(st.idx - 1);
    if (e.key === 'ArrowRight') go(st.idx + 1);
  });
  update();
  align();
  return {
    tick() {
      if (st.x === st.target) return;
      st.x = Math.abs(st.x - st.target) < .05 ? st.target : lerp(st.x, st.target, st.down ? .35 : .1);
      render();
    },
    go: align
  };
});

/* M09 video ---------------------------------------------------------------- */
$$('.vid').forEach(v => {
  const video = $('video', v), bar = $('.prog i', v), play = $('.play', v);
  const lab = () => play.textContent = Site.t('播放', 'PLAY');
  lab(); Site.onLang(lab);
  v.addEventListener('click', () => { video.paused ? video.play() : video.pause(); });
  video.addEventListener('play', () => v.classList.add('playing')); video.addEventListener('pause', () => v.classList.remove('playing'));
  video.addEventListener('timeupdate', () => bar.style.width = (video.currentTime / video.duration * 100) + '%');
  v.addEventListener('mouseenter', () => setLabel(Site.t('播放 / 暂停', 'PLAY / PAUSE'))); v.addEventListener('mouseleave', () => setLabel(''));
  // autoplay muted when in view, pause when out (saves battery)
  new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) video.pause(); }), { threshold: .2 }).observe(v);
});

/* M11 lightbox ------------------------------------------------------------- */
const lb = document.createElement('div'); lb.className = 'lb';
lb.innerHTML = '<img alt=""><button class="x">×</button><button class="p">←</button><button class="n">→</button><span class="cnt t-cap"></span>';
document.body.appendChild(lb);
let group = [], gi = 0;
const show = i => { gi = (i + group.length) % group.length; $('img', lb).src = group[gi].dataset.full || group[gi].src; $('.cnt', lb).textContent = (gi + 1) + ' / ' + group.length; };
const zoomTarget = target => target.closest('[data-zoom]') || target.closest('[data-zoom-frame]')?.querySelector('[data-zoom]');
document.addEventListener('click', e => { const im = zoomTarget(e.target); if (!im) return; const g = im.dataset.zoom; group = $$(`[data-zoom="${g}"]`); show(group.indexOf(im)); lb.classList.add('on'); });
$('.x', lb).onclick = () => lb.classList.remove('on'); $('.p', lb).onclick = () => show(gi - 1); $('.n', lb).onclick = () => show(gi + 1);
lb.addEventListener('click', e => { if (e.target === lb) lb.classList.remove('on'); });
addEventListener('keydown', e => { if (!lb.classList.contains('on')) return; if (e.key === 'Escape') lb.classList.remove('on'); if (e.key === 'ArrowLeft') show(gi - 1); if (e.key === 'ArrowRight') show(gi + 1); });
document.addEventListener('mouseover', e => { if (zoomTarget(e.target)) setLabel(Site.t('查看', 'VIEW')); else if (!e.target.closest('.vp,.vid')) setLabel(''); });

/* spec overlay ------------------------------------------------------------- */
const btn = document.createElement('button'); btn.className = 'spec-btn';
const grid = document.createElement('div'); grid.className = 'spec-grid'; grid.innerHTML = '<i></i>'.repeat(12);
const panel = $('#spec-panel');
document.body.append(grid, btn);
const btnLab = () => btn.textContent = document.body.classList.contains('spec') ? Site.t('关闭规范', 'Hide spec') : Site.t('显示规范 · 网格 / 模块 / 字体', 'Show spec · grid / modules / type');
btn.onclick = () => { document.body.classList.toggle('spec'); btn.classList.toggle('on'); btnLab(); };
if (new URLSearchParams(location.search).has('spec')) btn.onclick();
btnLab(); Site.onLang(btnLab);

/* scroll-driven: parallax, bleed inset, pinned h-scroll, quote, stack ---- */
const hs = $$('.m-hscroll').map(m => ({ m, pin: $('.pin', m), track: $('.track', m), bar: $('.bar i', m), cnt: $('.hcnt', m), n: $('.track', m).children.length }));
function sizeHS() { hs.forEach(h => { const extra = h.track.scrollWidth - innerWidth; h.extra = Math.max(0, extra); h.pin.style.setProperty('--h', (innerHeight + h.extra) + 'px'); }); }
addEventListener('resize', () => { sizeHS(); carousels.forEach(c => c.go()); });
function frame() {
  const vh = innerHeight;
  if (!reduced) $$('[data-speed]').forEach(el => { const r = el.parentElement.getBoundingClientRect(); const c = r.top + r.height / 2 - vh / 2; el.style.transform = `translate3d(0,${c * -(+el.dataset.speed)}px,0)`; });
  $$('.m-bleed .fr').forEach(f => { const r = f.getBoundingClientRect(); const p = clamp(1 - (r.top) / (vh * .9), 0, 1); f.style.setProperty('--ins', (6 * (1 - p)) + 'vw'); f.style.setProperty('--rad', (24 * (1 - p)) + 'px'); });
  hs.forEach(h => { const r = h.pin.getBoundingClientRect(); const p = clamp(-r.top / (h.extra || 1), 0, 1); h.track.style.transform = `translate3d(${-p * h.extra}px,0,0)`; h.bar.style.width = p * 100 + '%'; h.cnt.textContent = String(Math.min(h.n, 1 + Math.floor(p * h.n))).padStart(2, '0') + ' / ' + String(h.n).padStart(2, '0'); });
  $$('.m-quote .q').forEach(q => { const r = q.getBoundingClientRect(); const ws = $$('.w', q); const p = clamp((vh * .85 - r.top) / (r.height + vh * .35), 0, 1); const lit = Math.floor(p * ws.length * 1.05); ws.forEach((w, i) => w.classList.toggle('on', i < lit)); });
  $$('.stack').forEach(s => { const cards = $$('.card', s); cards.forEach((c, i) => { const nx = cards[i + 1]; if (!nx) { c.style.transform = ''; return; } const d = nx.getBoundingClientRect().top - c.getBoundingClientRect().top; const p = clamp(1 - d / (vh * .7), 0, 1); c.style.transform = `scale(${1 - p * .06})`; c.style.filter = `brightness(${1 - p * .45})`; }); });
  carousels.forEach(c => c.tick());
  if (!touch && !trackPointer && (Math.abs(lx - tx) > .1 || Math.abs(ly - ty) > .1)) {
    lx = lerp(lx, tx, .2); ly = lerp(ly, ty, .2);
    label.style.translate = `${lx}px ${ly}px`;
  }
  requestAnimationFrame(frame);
}

Site.onLang(() => { hero(); words(); setTimeout(() => { sizeHS(); carousels.forEach(c => c.go()); }, 50); });
Site.start();
sizeHS(); requestAnimationFrame(frame);
})();
