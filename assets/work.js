(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const P = window.PROJECTS, C = window.CATS, T = (z, e) => Site.t(z, e);
const params = new URLSearchParams(location.search);
let type = params.get('type') || 'all', q = params.get('q') || '', view = params.get('view') || 'grid';
const catName = id => { const c = C.find(c => c.id === id); return c ? T(c.zh, c.en) : ''; };
const idx = p => String(P.indexOf(p) + 1).padStart(2, '0');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const inCategory = (p, key) => key === 'all' || (key === 'internship' ? p.internship : p.cat === key);
function matches(p) {
  if (!inCategory(p, type)) return false;
  if (!q) return true;
  const c = C.find(c => c.id === p.cat);
  const hay = [p.zh, p.en, p.date, c.zh, c.en, ...p.tags.flat(), ...p.sum].join(' ').toLowerCase();
  return q.toLowerCase().split(/\s+/).every(w => hay.includes(w));
}
function renderFilters() {
  const internship = type === 'internship';
  const head = $('.head');
  const isNew = internship !== head.classList.contains('internship');
  head.classList.toggle('internship', internship);
  const label = $('.head .label');
  const years = [...new Set(P.filter(p => p.internship).map(p => p.date.slice(0, 4)))].sort();
  const period = years.length > 1 ? years[0] + ' — ' + years.at(-1) : years[0];
  label.textContent = internship ? T('#作品检索 · ', 'Archive · ') + period : T(window.PAGE_ZH.lab, 'Archive · 2024 — 2026');
  document.title = internship
    ? T('实习项目 — 李铭玥 Lavarose', 'Internships — Li Mingyue (Lavarose)')
    : T('作品检索 — 李铭玥 Lavarose', 'Archive — Li Mingyue (Lavarose)');
  if (internship) $('.intern-title').innerHTML = T('实习<span class="outline">项目</span>', 'Internships');
  if (isNew || internship) revealHeading();
  const all = [{ id: 'all' , zh: '全部', en: 'All' }, { id: 'internship', zh: '实习项目', en: 'Internships' }, ...C];
  $('#filters').innerHTML = all.map(c => {
    const n = P.filter(p => inCategory(p, c.id)).length;
    return `<button class="chip ${type === c.id ? 'on' : ''}" data-t="${c.id}">${T(c.zh, c.en)}<sup>${n}</sup></button>`;
  }).join('');
  const filters = $('#filters'), selected = filters.querySelector('.on');
  if (selected && filters.scrollWidth > filters.clientWidth) {
    filters.scrollLeft += Math.min(0, selected.getBoundingClientRect().left - filters.getBoundingClientRect().left)
      + Math.max(0, selected.getBoundingClientRect().right - filters.getBoundingClientRect().right);
  }
  $('#q').placeholder = T('搜索项目、年份、标签…', 'Search projects, years, tags…');
  $$('.view button').forEach(b => b.classList.toggle('on', b.dataset.v === view));
}
const CV = p => p.c45 || p.cover.replace('img/', 'img/c45/').replace('.svg', '.webp');
function card(p) {
  return `<a class="item reveal" href="${p.page || 'project.html?id=' + p.id}">
    <div class="cv stage"><img src="${CV(p)}" alt="${esc(T(p.zh, p.en))}" loading="lazy">${meituanCover(p.id)}
      <div class="no">${idx(p)}</div><div class="go">↗</div></div>
    <div class="mt"><div><h2>${T(p.zh, p.en)}</h2><span class="tg">${p.tags.map(t => T(t[0], t[1])).join(' · ')}</span></div><small>${p.date}<br>${catName(p.cat)}</small></div></a>`;
}
function row(p) {
  return `<a class="row" href="${p.page || 'project.html?id=' + p.id}" data-id="${p.id}"><span class="n">${idx(p)}</span>
    <h2>${T(p.zh, p.en)}</h2><span class="c">${catName(p.cat)}</span><span class="y">${p.date}</span><span class="ar">→</span></a>`;
}
function render(animate = true) {
  closePreview();
  const list = P.filter(matches);
  $('#cnt').textContent = list.length;
  const box = $('#results');
  const draw = () => {
    box.innerHTML = !list.length
      ? `<div class="empty"><b>${T('没有找到', 'Nothing here')}</b>${T('换个关键词或方向试试。', 'Try another keyword or category.')}</div>`
      : view === 'grid' ? `<div class="grid">${list.map(card).join('')}</div>` : `<div class="list">${list.map(row).join('')}</div>`;
    if (view === 'list') $$('.row').forEach((r, i) => r.animate([{ opacity: 0, transform: 'translateY(30px)' }, { opacity: 1, transform: 'none' }], { duration: 700, delay: i * 35, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }));
    Site.observe($$('.reveal'));
  };
  if (animate && box.children.length) box.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, fill: 'forwards' }).finished.then(() => { draw(); box.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, fill: 'forwards' }); });
  else draw();
  const u = new URLSearchParams(); if (type !== 'all') u.set('type', type); if (q) u.set('q', q); if (view !== 'grid') u.set('view', view);
  history.replaceState(null, '', location.href.split(/[?#]/)[0] + (u.toString() ? '?' + u : ''));
}

$('#filters').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; type = b.dataset.t; renderFilters(); render(); });
$('#q').value = q;
let qt; $('#q').addEventListener('input', e => { clearTimeout(qt); qt = setTimeout(() => { q = e.target.value.trim(); render(); }, 160); });
$('.view').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.dataset.v === view) return; view = b.dataset.v; renderFilters(); render(); });

/* List hover preview. Only animate while a preview is visible and moving. */
const preview = $('#pv');
const previewImage = preview.querySelector('img');
const results = $('#results');
const pointerHover = matchMedia('(hover:hover) and (pointer:fine)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let previewX = 0, previewY = 0, targetX = 0, targetY = 0, previewFrame = 0;

function placePreview() {
  previewFrame = 0;
  if (!preview.classList.contains('on')) return;
  const dx = targetX - previewX;
  const dy = targetY - previewY;
  const moving = !reducedMotion.matches && Math.max(Math.abs(dx), Math.abs(dy)) > .5;
  previewX = moving ? previewX + dx * .14 : targetX;
  previewY = moving ? previewY + dy * .14 : targetY;
  preview.style.translate = `${previewX + 40}px ${previewY - 180}px`;
  preview.style.rotate = `${moving ? Math.max(-12, Math.min(12, dx * .084)) : 0}deg`;
  if (moving) previewFrame = requestAnimationFrame(placePreview);
}

function closePreview() {
  preview.classList.remove('on');
  if (previewFrame) cancelAnimationFrame(previewFrame);
  previewFrame = 0;
}

results.addEventListener('pointerover', event => {
  const row = event.target.closest('.row');
  if (!row || !pointerHover.matches || event.pointerType === 'touch') {
    closePreview();
    return;
  }
  const project = P.find(project => project.id === row.dataset.id);
  const image = CV(project);
  if (previewImage.getAttribute('src') !== image) {
    previewImage.src = image;
    preview.querySelector('.mt-art')?.remove();
    preview.insertAdjacentHTML('beforeend', meituanCover(project.id));
  }
  if (!preview.classList.contains('on')) {
    previewX = targetX = event.clientX;
    previewY = targetY = event.clientY;
    preview.classList.add('on');
    placePreview();
  }
});

results.addEventListener('pointermove', event => {
  if (!preview.classList.contains('on') || event.pointerType === 'touch') return;
  targetX = event.clientX;
  targetY = event.clientY;
  if (!previewFrame) previewFrame = requestAnimationFrame(placePreview);
});
results.addEventListener('pointerleave', closePreview);

function revealHeading() {
  const h = $(type === 'internship' ? '.intern-title' : '.head h1 [data-i="h1"]');
  Site.split(h);
  Site.animate(h, 200);
}
Site.onLang(() => { renderFilters(); render(false); if(type !== 'internship') revealHeading(); });
Site.start();
})();
