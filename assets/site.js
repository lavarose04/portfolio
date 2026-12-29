/* Shared runtime for sub-pages: nav + footer injection, EN/中 switch, page-transition curtain,
   custom cursor, magnetic buttons, dot-grid WebGL background, reveal-on-scroll.
   Page scripts use: Site.lang, Site.t(zh,en), Site.onLang(fn), Site.split(el), Site.animate(el,delay), Site.observe(els) */
(() => {
const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const lerp = (a, b, t) => a + (b - a) * t;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const touch = matchMedia('(hover: none)').matches;
const page = document.body.dataset.page || '';
const ORIG = 'https://lavarose04.github.io/portfolio-orbit/';

// Only point at confirmed counterparts. New or exclusive cases open the other home.
const projectId = document.body.dataset.project ||
  location.pathname.match(/\/case-([\w-]+)\.html$/)?.[1] ||
  (page === 'project' ? new URLSearchParams(location.search).get('id') : null);
const pairedProjects = new Set([
    'fangshan-haoshi',
    'haidian-jiwa',
    'huangzhuang-dream',
    'jiwa-gashapon',
    'lost-property',
    'poti',
    'quanying-type',
    'rolling-days',
    'spring-equinox',
    'super-jiwa',
    'the-seventh-day',
    'tiangou',
    'tianshili-cod-sausage',
    'tranquil-utopia',
    'united-nations-candidate',
    'xiaoshajiang-tea',
    'zhang-chun-xia',
    'zhang-chun-xia-poster',
  ]);
const worldPath = pairedProjects.has(projectId) ? 'project-' + projectId + '.html' :
  page === 'work' ? 'work.html' : '';

/* ---------- inject shared chrome ---------- */
document.body.insertAdjacentHTML('afterbegin', `
<div id="curtain" style="transform:translateY(0)"></div>
<div class="cursor"></div><div class="cursor-dot"></div>
<div class="grain"></div>
<canvas id="gl"></canvas>
<nav>
  <a href="index.html" class="logo magnetic">Lavarose®</a>
  <ul>
    <li><a href="index.html" data-i="nHome"><span data-t="Home">Home</span></a></li>
    <li><a href="work.html" class="${page === 'work' || page === 'project' ? 'cur' : ''}" data-i="nWork"><span data-t="Work">Work</span></a></li>
    <li><a href="index.html#about" data-i="nAbout"><span data-t="About">About</span></a></li>
    <li><a href="index.html#contact" data-i="nContact"><span data-t="Contact">Contact</span></a></li>
  </ul>
  <div class="nav-r"><a class="edition-link" href="../portfolio-orbit/${worldPath}" aria-label="切换到 MY WORLD · Switch to MY WORLD"><svg aria-hidden="true" viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.35"><circle cx="10" cy="10" r="8"/><ellipse cx="10" cy="10" rx="3.7" ry="8"/><path d="M2 10h16"/></svg>MY WORLD<svg aria-hidden="true" viewBox="0 0 12 12" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.45"><path d="M2 10 10 2M2 2h8v8"/></svg></a><button class="lang magnetic" id="lang" aria-label="Switch language / 切换语言"><span data-l="en">EN</span><span data-l="zh">中</span><i></i></button></div>
</nav>`);
document.body.insertAdjacentHTML('beforeend', `
<footer>
  <div class="label" data-i="fLabel" style="margin-bottom:4vh">Got a project?</div>
  <a class="big magnetic-off" href="mailto:myrose2004@outlook.com" data-i="fBig">Let's work <span class="accent">together ↗</span></a>
  <div class="foot">
    <span data-i="fCopy">© 2026 Li Mingyue · Lavarose</span>
    <div class="socials"><a href="work.html" data-i="fWork">All Work</a><a href="${ORIG}assets/resume.pdf" target="_blank" rel="noopener" data-i="fCv">Resume (PDF)</a><a href="mailto:myrose2004@outlook.com" data-i="fMail">Email</a></div>
    <span id="clock">—</span>
  </div>
</footer>`);

const SHARED_ZH = {
  nHome: '<span data-t="首页">首页</span>', nWork: '<span data-t="作品">作品</span>', nAbout: '<span data-t="关于">关于</span>', nContact: '<span data-t="联系">联系</span>',
  fLabel: '#有想法？聊聊吧', fBig: '一起造个梦吧 <span class="accent">Let\'s work together ↗</span>',
  fCopy: '© 2026 李铭玥 · Lavarose', fWork: '全部作品', fCv: '简历', fMail: '邮箱'
};

/* ---------- i18n ---------- */
const EN = {}; $$('[data-i]').forEach(el => EN[el.dataset.i] = el.innerHTML);
const ZH = Object.assign({}, SHARED_ZH, window.PAGE_ZH || {});
const listeners = [];
let lang = (new URLSearchParams(location.search).get('lang') || (() => { try { return localStorage.getItem('lang'); } catch (e) {} })() || 'en') === 'zh' ? 'zh' : 'en';

function split(root) {
  const walk = node => [...node.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const f = document.createDocumentFragment();
      [...n.textContent].forEach(ch => { const s = document.createElement('span'); s.className = 'char'; s.textContent = ch === ' ' ? ' ' : ch; f.appendChild(s); });
      n.replaceWith(f);
    } else if (!n.classList.contains('char')) walk(n);
  });
  walk(root);
}
function animate(root, base = 0) {
  if (reduced) return;
  $$('.char', root).forEach((el, i) => el.animate(
    [{ transform: 'translateY(110%) rotate(8deg)' }, { transform: 'translateY(0) rotate(0)' }],
    { duration: 1300, delay: base + i * 40, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'forwards' }));
}
function applyLang(l) {
  lang = Site.lang = l;
  document.documentElement.lang = l === 'zh' ? 'zh-CN' : 'en';
  const d = l === 'zh' ? ZH : EN;
  $$('[data-i]').forEach(el => { const v = d[el.dataset.i]; if (v != null) el.innerHTML = v; });
  $$('#lang span').forEach(x => x.classList.toggle('on', x.dataset.l === l));
  try { localStorage.setItem('lang', l); } catch (e) {}
  listeners.forEach(fn => fn(l));
}

/* ---------- observe reveals ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
const observe = els => els.forEach(el => io.observe(el));

window.Site = {
  lang, ORIG, split, animate, observe,
  t: (zh, en) => lang === 'zh' ? zh : en,
  onLang: fn => listeners.push(fn),
  start() { applyLang(lang); observe($$('.reveal')); reveal(); }
};

/* ---------- curtain: page enter / leave / language switch ---------- */
const curtain = $('#curtain');
const ez = 'cubic-bezier(.76,0,.24,1)';
const cover = () => curtain.animate([{ transform: 'translateY(100%)' }, { transform: 'translateY(0)' }], { duration: reduced ? 1 : 550, easing: ez, fill: 'forwards' }).finished;
const uncover = () => curtain.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-100%)' }], { duration: reduced ? 1 : 750, easing: ez, fill: 'forwards' }).finished;
function reveal() { requestAnimationFrame(() => uncover().then(() => document.dispatchEvent(new Event('site:entered')))); }
addEventListener('pageshow', e => { if (e.persisted) uncover(); });
document.addEventListener('click', e => {
  const a = e.target.closest('a'); if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || a.target === '_blank') return;
  const href = a.getAttribute('href') || '';
  if (!/\.html/.test(href) || /^(https?:|mailto:)/.test(href)) return;
  e.preventDefault();
  cover().then(() => { location.href = href; });
});
let switching = false;
document.addEventListener('click', async e => {
  if (!e.target.closest('#lang') || switching) return;
  switching = true;
  await cover(); applyLang(lang === 'zh' ? 'en' : 'zh'); window.scrollBy(0, 0);
  await uncover(); switching = false;
});

/* ---------- cursor + magnetic ---------- */
const cur = $('.cursor'), dot = $('.cursor-dot');
let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px,${my}px)`; });
document.addEventListener('mouseover', e => cur.classList.toggle('hover', !!e.target.closest('a,button,input,label,.hov')));
if (!touch) {
  document.addEventListener('mousemove', e => {
    const el = e.target.closest('.magnetic'); $$('.magnetic.pull').forEach(m => { if (m !== el) { m.classList.remove('pull'); m.style.transform = ''; } });
    if (!el) return; el.classList.add('pull');
    const r = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .3}px,${(e.clientY - r.top - r.height / 2) * .4}px)`;
  });
}

/* ---------- dot-grid background (same shader as the home page) ---------- */
const cv = $('#gl'), gl = reduced ? null : cv.getContext('webgl');
cv.addEventListener('webglcontextlost', () => cv.classList.remove('has-webgl'));
let uT, uR, uM, uS, uK;
const DPR = Math.min(devicePixelRatio, 2);
if (gl) {
  const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const fs = `precision highp float;uniform float t,s,k;uniform vec2 r,m;
  void main(){vec2 px=gl_FragCoord.xy,uv=px/r;vec2 d=px-m;float R=220.*k;float f=exp(-dot(d,d)/(R*R));
  vec2 q=px;q+=(m-.5*r)*.06;q-=d*.32*f;q+=vec2(t*6.,t*3.)*k;q.y+=s*.15;
  float cell=16.*k;vec2 g=mod(q,cell)-.5*cell;float rad=(1.05+.9*f)*k;
  float dm=1.-smoothstep(rad-.4*k,rad+.6*k,length(g));vec3 base=vec3(.027,.027,.04);
  vec3 dc=mix(vec3(.12,.075,.23),vec3(.21,.13,.42),f);vec3 col=mix(base,dc,dm);
  col*=1.-smoothstep(.35,1.35,length(uv-.5)*1.5);gl_FragColor=vec4(max(col,base*.6),1.);}`;
  const sh = (t, src) => { const o = gl.createShader(t); gl.shaderSource(o, src); gl.compileShader(o); return o; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  [uT, uR, uM, uS, uK] = ['t', 'r', 'm', 's', 'k'].map(n => gl.getUniformLocation(pr, n));
}
const resize = () => { cv.width = innerWidth * DPR; cv.height = innerHeight * DPR; gl && gl.viewport(0, 0, cv.width, cv.height); };
addEventListener('resize', resize); resize();
let gx = mx, gy = my;
const clock = $('#clock');
function raf(t) {
  cx = lerp(cx, mx, .16); cy = lerp(cy, my, .16); cur.style.transform = `translate(${cx}px,${cy}px)`;
  if (gl && !gl.isContextLost()) {
    gx = lerp(gx, mx, .08); gy = lerp(gy, my, .08);
    gl.uniform1f(uT, t / 1000); gl.uniform2f(uR, cv.width, cv.height); gl.uniform2f(uM, gx * DPR, (innerHeight - gy) * DPR);
    gl.uniform1f(uS, scrollY * DPR); gl.uniform1f(uK, DPR); gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!cv.classList.contains('has-webgl')) cv.classList.add('has-webgl');
  }
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);
setInterval(() => clock.textContent = (lang === 'zh' ? '本地时间 ' : 'Local time ') + new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' }), 1000);

/* v17: hover disc follows the cursor (sets --dx/--dy on .stage) */
document.addEventListener('pointermove', e => {
  const st = e.target.closest && e.target.closest('a, .stage'); const s = st && (st.classList.contains('stage') ? st : st.querySelector('.stage'));
  if (!s) return; const r = s.getBoundingClientRect();
  s.style.setProperty('--dx', ((e.clientX - r.left) / r.width - .5) * r.width * .16 + 'px');
  s.style.setProperty('--dy', ((e.clientY - r.top) / r.height - .5) * r.height * .16 + 'px');
}, { passive: true });
document.addEventListener('pointerout', e => { const a = e.target.closest && e.target.closest('a, .stage'); const s = a && (a.classList.contains('stage') ? a : a.querySelector('.stage')); if (s && !a.contains(e.relatedTarget)) { s.style.setProperty('--dx', '0px'); s.style.setProperty('--dy', '0px'); } });
})();
