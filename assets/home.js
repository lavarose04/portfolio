const I18N_ZH = {
"load": "加载中",
"n1": "<span data-t=\"作品\">作品</span>",
"n2": "<span data-t=\"关于\">关于</span>",
"n3": "<span data-t=\"方向\">方向</span>",
"n4": "<span data-t=\"联系\">联系</span>",
"status": "2027 · 期待新的合作",
"eyebrow": "<span>#欢迎来到</span><span>#视觉与AI设计</span><span>@lavarose</span>",
"h1a": "<span class=\"accent\">M</span><span class=\"outline\">ING</span><span class=\"accent\">Y</span><span class=\"outline\">UE</span><span class=\"outline cjk-s\">的</span>",
"h1b": "小小世界",
"intro": "视觉与AI设计师，游走在#品牌、#角色IP、#新媒体、#书籍编辑与#空间设计之间——造一些可以拿在手里、滑动浏览、也可以玩的世界。",
"internship": "实习项目 →",
"cta": "查看精选作品 →",
"scroll": "向下，认识我",
"mq": "<span>#品牌与视觉传播 Brand</span><span>#IP与角色设计 Character</span><span>#数字与新媒体 New Media</span><span>#书籍与编辑设计 Editorial</span><span>#装置与空间 Space</span>",
"lAbout": "#关于我",
"about": "#我是 <em>李铭玥</em> Li Mingyue，也叫Lavarose。#2004年4月出生 金牛座 Taurus，INFJ / INTJ。#爱好 睡大觉并且非常喜欢做梦 Dreaming，偶尔精力旺盛的运动天才；<em>#奶茶高级品鉴师</em> 无条件支持正山小种和金骏眉；#歌单 常驻欧美摇滚 Rock 和电子乐 Electronic。#宇宙探索编辑部 如果你也喜欢<em>《宇宙探索编辑部》</em>，那我们会成为好朋友。",
"s1": "个项目",
"s2": "个设计方向",
"s3": "年持续创作",
"s4": "% 奶茶驱动",
"wh": "#精选作品<br>Selected Work",
"lSvc": "#我做了什么",
"lCt": "#有想法？聊聊吧",
"b1": "一起造个梦吧",
"circ": "联系我 ↗",
"contactTitle": "联系我",
"closeContact": "关闭",
"phone": "手机号",
"rednote": "小红书号",
"wechat": "微信号",
"pendingContact": "待填写",
"copyContact": "复制",
"copy": "© 2026 李铭玥 · Lavarose",
"f1": "全部作品",
"allw": "全部 21 个作品 →",
"f2": "简历",
"f3": "邮箱",
"b2": "Let's work together",
"ct0": "书籍设计 · 2026",
"ct1": "IP形象 · 2026",
"ct2": "包装 · 2025",
"ct3": "品牌 · 2025",
"ct4": "游戏设计 · 2025",
"ct5": "手工书 · 2025",
"cn0": "张春霞相当一般",
"cc0": "书籍与编辑设计",
"cn1": "海淀鸡娃",
"cc1": "IP 与角色设计",
"cn2": "房山好柿",
"cc2": "品牌与视觉传播",
"cn3": "小沙江金银花茶",
"cc3": "品牌与视觉传播",
"cn4": "新共和国候选人",
"cc4": "数字与新媒体",
"cn5": "春分之歌",
"cc5": "书籍与编辑设计",
"sv0": "品牌<span class=\"en\">Brand</span>",
"sp0": "品牌与视觉传播、包装与识别系统。",
"sv1": "角色IP<span class=\"en\">Character</span>",
"sp1": "吉祥物、IP世界观与潮玩角色。",
"sv2": "新媒体<span class=\"en\">New Media</span>",
"sp2": "交互海报、游戏、小程序与AI视觉。",
"sv3": "书籍编辑<span class=\"en\">Editorial</span>",
"sp3": "书籍设计、手工书与字体设计。",
"sv4": "装置空间<span class=\"en\">Space</span>",
"sp4": "装置与空间体验。"
};
(() => {
const $ = (s, c=document) => c.querySelector(s), $$ = (s, c=document) => [...c.querySelectorAll(s)];
const lerp = (a,b,t) => a+(b-a)*t, clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const touch = matchMedia('(hover: none)').matches;

/* ---------- Contact popover ---------- */
const contactPanel = $('#contact-panel');
$$('dd', contactPanel).forEach(field => {
  const label = field.previousElementSibling;
  const text = field.textContent.trim();
  const value = label.dataset.i === 'phone' ? text.replace(/\s/g, '') : text;
  const button = document.createElement('button');
  button.className = 'magnetic';
  button.type = 'button';
  button.dataset.i = 'copyContact';
  button.textContent = 'Copy';
  button.setAttribute('aria-live', 'polite');
  label.id = 'contact-' + label.dataset.i;
  button.setAttribute('aria-describedby', label.id);
  field.after(button);
  if (!value) {
    field.dataset.i = 'pendingContact';
    field.textContent = 'Pending';
    button.disabled = true;
    return;
  }

  let resetTimer;
  function resetCopy() {
    clearTimeout(resetTimer);
    button.classList.remove('copied');
    button.textContent = lang === 'zh' ? I18N_ZH.copyContact : EN.copyContact;
  }
  contactPanel.addEventListener('toggle', resetCopy);
  button.addEventListener('click', async () => {
    resetCopy();
    try {
      await navigator.clipboard.writeText(value);
      button.classList.add('copied');
      button.textContent = lang === 'zh' ? '已复制' : 'Copied';
    } catch {
      window.getSelection().selectAllChildren(field);
      button.textContent = lang === 'zh' ? '请手动复制' : 'Copy manually';
    }
    resetTimer = setTimeout(resetCopy, 2000);
  });
});

/* ---------- i18n: capture English, split helpers, apply ---------- */
const EN = {}; $$('[data-i]').forEach(el => EN[el.dataset.i] = el.innerHTML);
const about = $('#aboutText'), mq = $('#mq');
let words = [];
const CJK = '\u3000-\u303f\u4e00-\u9fff\uff00-\uffef';
function splitHero(){
  $$('.split').forEach(line => {
    const walk = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          [...n.textContent].forEach(ch => { const s=document.createElement('span'); s.className='char'; s.textContent=ch; frag.appendChild(s); });
          n.replaceWith(frag);
        } else if (!n.classList.contains('char')) walk(n);
      });
    }; walk(line);
  });
}
function wrapAbout(){
  const re = new RegExp('[' + CJK + ']|\\s+|[^\\s' + CJK + ']+', 'g');
  (function wrapWords(node){
    [...node.childNodes].forEach(n=>{
      if(n.nodeType===3){
        const frag=document.createDocumentFragment();
        (n.textContent.match(re)||[]).forEach(w=>{ if(/^\s+$/.test(w)) frag.appendChild(document.createTextNode(w)); else {const s=document.createElement('span');s.className='w';s.textContent=w;frag.appendChild(s);} });
        n.replaceWith(frag);
      } else wrapWords(n);
    });
  })(about);
  words = $$('.w', about);
}
function animateHero(base){
  if (reduced) return;
  $$('.hero .char').forEach((el,i)=>{
    el.animate([{transform:'translateY(110%) rotate(8deg)'},{transform:'translateY(0) rotate(0)'}],
      {duration:1400,delay:base+i*45,easing:'cubic-bezier(.16,1,.3,1)',fill:'forwards'});
  });
}
let lang = (new URLSearchParams(location.search).get('lang') || (()=>{try{return localStorage.getItem('lang')}catch(e){}})() || 'en') === 'zh' ? 'zh' : 'en';
function applyLang(l){
  lang = l;
  document.documentElement.lang = l === 'zh' ? 'zh-CN' : 'en';
  const d = l === 'zh' ? I18N_ZH : EN;
  $$('[data-i]').forEach(el => { const v = d[el.dataset.i]; if (v != null) el.innerHTML = v; });
  mq.innerHTML += mq.innerHTML;
  splitHero(); wrapAbout();
  $$('#lang span').forEach(x => x.classList.toggle('on', x.dataset.l === l));
  document.title = l === 'zh' ? '李铭玥 Lavarose — 视觉与 AI 设计师' : 'Li Mingyue (Lavarose) — Visual & AI Designer';
  try { localStorage.setItem('lang', l); } catch(e) {}
  dispatchEvent(new Event('resize'));
}
applyLang(lang);
const curtain = $('#curtain');
document.addEventListener('click', e => {
  const a = e.target.closest('a'); if (!a || e.metaKey || e.ctrlKey || a.target === '_blank') return;
  const href = a.getAttribute('href') || '';
  if (!/\.html/.test(href) || /^(https?:|mailto:)/.test(href)) return;
  e.preventDefault();
  curtain.animate([{transform:'translateY(100%)'},{transform:'translateY(0)'}],{duration:reduced?1:550,easing:'cubic-bezier(.76,0,.24,1)',fill:'forwards'}).finished.then(()=>location.href=href);
});
addEventListener('pageshow', e => { if (e.persisted) curtain.animate([{transform:'translateY(0)'},{transform:'translateY(-100%)'}],{duration:600,fill:'forwards'}); });
let switching = false;
$('#lang').addEventListener('click', async () => {
  if (switching) return; switching = true;
  const next = lang === 'zh' ? 'en' : 'zh';
  if (reduced) { applyLang(next); animateHero(0); switching = false; return; }
  const ez = 'cubic-bezier(.76,0,.24,1)';
  await curtain.animate([{transform:'translateY(100%)'},{transform:'translateY(0)'}],{duration:550,easing:ez,fill:'forwards'}).finished;
  applyLang(next); animateHero(250);
  await curtain.animate([{transform:'translateY(0)'},{transform:'translateY(-100%)'}],{duration:650,easing:ez,fill:'forwards'}).finished;
  switching = false;
});

/* ---------- Preloader ---------- */
const countEl = $('#loader .count'), bar = $('#loader .bar');
let c = 0;
const tick = () => {
  c += Math.max(1, Math.round((100 - c) * 0.08));
  if (c > 100) c = 100;
  countEl.textContent = c; bar.style.width = c + '%';
  if (c < 100) setTimeout(tick, 28); else setTimeout(intro, 300);
};
tick();

function intro(){
  $('#loader').classList.add('out');
  document.body.classList.add('ready');
  animateHero(500);
  $$('.fade-up').forEach((el,i)=>{
    el.animate([{opacity:0,transform:'translateY(30px)'},{opacity:1,transform:'none'}],
      {duration:1200,delay:1100+i*120,easing:'cubic-bezier(.16,1,.3,1)',fill:'forwards'});
  });
}

/* ---------- Smooth scroll (lerp) ---------- */
const scroller = $('#scroll');
let cur = 0, target = 0;
const setHeight = () => { document.body.style.height = scroller.getBoundingClientRect().height + 'px'; };
addEventListener('resize', setHeight); setTimeout(setHeight, 50); addEventListener('load', setHeight);
addEventListener('scroll', () => target = scrollY, {passive:true});
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href'); if (id.length < 2) return;
  e.preventDefault(); const el = $(id); if (!el) return;
  scrollTo({top: el.offsetTop, behavior: 'instant'});
}));

/* ---------- Cursor ---------- */
const cur1 = $('.cursor'), dot = $('.cursor-dot');
// Native popovers paint above the page cursor, regardless of z-index.
if (!touch) {
  const restoreCursor = () => {
    if (cur1.parentNode !== contactPanel) return;
    cur1.classList.remove('hover');
    document.body.prepend(cur1, dot);
  };
  contactPanel.addEventListener('mouseenter', () => contactPanel.append(cur1, dot));
  contactPanel.addEventListener('mouseleave', restoreCursor);
  contactPanel.addEventListener('beforetoggle', event => {
    if (event.newState === 'closed') restoreCursor();
  });
}
let mx = innerWidth/2, my = innerHeight/2, cx = mx, cy = my;
addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px,${my}px)`; });
const h1 = $('.hero h1');

$$('a,button,.card').forEach(el => {
  el.addEventListener('mouseenter', () => cur1.classList.add('hover'));
  el.addEventListener('mouseleave', () => cur1.classList.remove('hover'));
});

/* ---------- Magnetic ---------- */
if (!touch) $$('.magnetic').forEach(el => {
  const inPanel = contactPanel.contains(el);
  if (inPanel && reduced) return;
  el.addEventListener('mousemove', e => {
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left - r.width/2, y = e.clientY - r.top - r.height/2;
    el.style.transform = `translate(${x*(inPanel ? .14 : .35)}px,${y*(inPanel ? .2 : .45)}px)`;
  });
  el.addEventListener('mouseleave', () => el.style.transform = '');
});

/* ---------- Card tilt ---------- */
$$('.card').forEach(card => {
  const inner = $('.inner', card);
  card.addEventListener('mousemove', e => {
    const r = inner.getBoundingClientRect();
    const px = (e.clientX - r.left)/r.width, py = (e.clientY - r.top)/r.height;
    inner.style.transform = `rotateY(${(px-.5)*14}deg) rotateX(${(.5-py)*14}deg)`;
  });
  card.addEventListener('mouseleave', () => inner.style.transform = '');
});

/* ---------- Reveal & counters ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  const b = $('[data-count]', e.target);
  if (b && !b.done) { b.done = 1; const end = +b.dataset.count, t0 = performance.now();
    const step = t => { const p = Math.min(1,(t-t0)/1800), v = 1-Math.pow(1-p,4); b.textContent = Math.round(end*v) + (end>=99?'':'+'); if(p<1) requestAnimationFrame(step); };
    requestAnimationFrame(step); }
  io.unobserve(e.target);
}), {threshold:.2});
$$('.reveal').forEach(el => io.observe(el));

/* ---------- Marquee ---------- */
let mqX = 0, mqVel = 0;

/* ---------- WebGL shader background ---------- */
const cv = $('#gl'), gl = reduced ? null : cv.getContext('webgl');
cv.addEventListener('webglcontextlost', () => cv.classList.remove('has-webgl'));
let prog, uT, uR, uM, uS, uK;
if (gl) {
  const vs = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
  const fs = `precision highp float;
  uniform float t,s,k;uniform vec2 r,m;
  void main(){
    vec2 px=gl_FragCoord.xy, uv=px/r;
    vec2 d=px-m; float R=220.*k; float f=exp(-dot(d,d)/(R*R));
    vec2 q=px;
    q+=(m-.5*r)*.06;                 // whole grid drifts with the mouse (parallax)
    q-=d*.32*f;                      // dots near the cursor are pushed outward
    q+=vec2(t*6.,t*3.)*k;            // very slow ambient drift
    float cell=16.*k;
    vec2 g=mod(q,cell)-.5*cell;
    float rad=(1.05+.9*f)*k;
    float dotm=1.-smoothstep(rad-.4*k,rad+.6*k,length(g));
    vec3 base=vec3(.027,.027,.04);
    vec3 dc=mix(vec3(.12,.075,.23),vec3(.21,.13,.42),f);   // dark purple, a bit brighter near the cursor
    vec3 col=mix(base,dc,dotm);
    col*=1.-smoothstep(.35,1.35,length(uv-.5)*1.5);
    col=mix(base,col,1.-clamp(s/r.y,0.,1.)*.16);
    gl_FragColor=vec4(max(col,base*.6),1.);
  }`;
  const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); return o; };
  prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(prog); gl.useProgram(prog);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  uT = gl.getUniformLocation(prog,'t'); uR = gl.getUniformLocation(prog,'r'); uM = gl.getUniformLocation(prog,'m'); uS = gl.getUniformLocation(prog,'s'); uK = gl.getUniformLocation(prog,'k');
}
const DPR = Math.min(devicePixelRatio, 2); // full res: dot grid is cheap and needs crisp edges
const resizeGL = () => { cv.width = innerWidth*DPR; cv.height = innerHeight*DPR; gl && gl.viewport(0,0,cv.width,cv.height); };
addEventListener('resize', resizeGL); resizeGL();
let gmx = innerWidth/2, gmy = innerHeight/2;

/* ---------- Horizontal work ---------- */
const work = $('#work'), stk = $('#work .sticky'), hz = $('#hz'), wIdx = $('#wIdx');

/* ---------- Clock ---------- */
const clock = $('#clock');
setInterval(() => clock.textContent = (lang === 'zh' ? '本地时间 ' : 'Local time ') + new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit'}), 1000);

/* ---------- Main loop ---------- */
let last = 0;
function raf(t){
  const dt = Math.min(64, t - last) / 16.67; last = t;
  const prev = cur;
  cur = reduced ? target : lerp(cur, target, 0.085);
  if (Math.abs(cur-target) < .05) cur = target;
  const vel = cur - prev;
  scroller.style.transform = `translate3d(0,${-cur}px,0)`;

  // cursor
  cx = lerp(cx, mx, .16); cy = lerp(cy, my, .16);
  cur1.style.transform = `translate(${cx}px,${cy}px)`;

  // marquee reacts to scroll velocity
  mqVel = lerp(mqVel, vel*0.6, .1);
  mqX -= (1.2 + Math.abs(mqVel)) * dt * (mqVel < -0.05 ? -1 : 1);
  const half = mq.scrollWidth/2;
  if (mqX <= -half) mqX += half; if (mqX > 0) mqX -= half;
  mq.style.transform = `translate3d(${mqX}px,0,0) skewX(${clamp(-mqVel*.6,-12,12)}deg)`;

  // about words light up
  const ar = about.getBoundingClientRect();
  const prog2 = clamp((innerHeight*.85 - ar.top) / (ar.height + innerHeight*.4), 0, 1);
  const lit = Math.floor(prog2 * words.length * 1.05);
  words.forEach((w,i) => w.classList.toggle('on', i < lit));

  // horizontal work scroll
  const wr = work.getBoundingClientRect();
  const wp = clamp(-wr.top / (wr.height - innerHeight), 0, 1);
  stk.style.transform = `translate3d(0,${clamp(-wr.top,0,wr.height-innerHeight)}px,0)`;
  const maxX = Math.max(0, hz.offsetWidth - work.clientWidth);
  hz.style.transform = `translate3d(${-wp*maxX}px,0,0)`;
  wIdx.textContent = String(Math.min(6, 1 + Math.floor(wp*6))).padStart(2,'0');
  const skew = clamp(vel*.15, -6, 6);
  $$('.card', hz).forEach(cd=>{ const r=cd.getBoundingClientRect(), o=clamp((r.left+r.width/2-innerWidth/2)/innerWidth,-1,1); $('.art img',cd).style.translate = `${-o*r.width*0.03}px 0`; });
  hz.style.setProperty('--sk', skew);

  // contact big text parallax
  const ct = $('.contact .big');
  const cr = ct.getBoundingClientRect();
  const cp = clamp((innerHeight - cr.top) / (innerHeight * .35), 0, 1); // reaches 1 once the text is in the upper 65% of the screen, so it is never left half-slid (and clipped) at the page bottom
  $$('.line>span', ct).forEach((s,i)=> s.style.transform = `translateX(${(1-cp)*(i?-20:20)}vw)`);

  // shader
  if (gl && !gl.isContextLost() && (cur < innerHeight * 1.6 || (wr.top < innerHeight && wr.bottom > 0))) {
    gmx = lerp(gmx, mx, .08); gmy = lerp(gmy, my, .08);
    gl.uniform1f(uT, t/1000); gl.uniform2f(uR, cv.width, cv.height);
    gl.uniform2f(uM, gmx*DPR, (innerHeight-gmy)*DPR); gl.uniform1f(uS, cur*DPR); gl.uniform1f(uK, DPR);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!cv.classList.contains('has-webgl')) cv.classList.add('has-webgl');
  }
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);
})();

/* v17: hover disc follows the cursor (sets --dx/--dy on .stage) */
document.addEventListener('pointermove', e => {
  const st = e.target.closest && e.target.closest('a, .stage'); const s = st && (st.classList.contains('stage') ? st : st.querySelector('.stage'));
  if (!s) return; const r = s.getBoundingClientRect();
  s.style.setProperty('--dx', ((e.clientX - r.left) / r.width - .5) * r.width * .16 + 'px');
  s.style.setProperty('--dy', ((e.clientY - r.top) / r.height - .5) * r.height * .16 + 'px');
}, { passive: true });
document.addEventListener('pointerout', e => { const a = e.target.closest && e.target.closest('a, .stage'); const s = a && (a.classList.contains('stage') ? a : a.querySelector('.stage')); if (s && !a.contains(e.relatedTarget)) { s.style.setProperty('--dx', '0px'); s.style.setProperty('--dy', '0px'); } });
