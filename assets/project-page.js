(() => {
  const params = new URLSearchParams(location.search);
  const projects = window.PROJECTS;
  const projectIndex = projects.findIndex(project => project.id === params.get('id'));
  const project = projects[projectIndex];
  const app = document.querySelector('#app');
  const escape = value => value.replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
  const pair = (zh, en, classes = '') =>
    `<span class="L-zh ${classes}">${escape(zh)}</span><span class="L-en ${classes}">${escape(en)}</span>`;
  const link = item => item.page || `project.html?id=${encodeURIComponent(item.id)}`;
  const cover = (item, ratio) => item[ratio] || item.cover.replace('img/', `img/${ratio}/`).replace(/\.svg$/, '.webp');
  const title = item => pair(item.zh, item.en);

  if (!project) {
    app.innerHTML = `<section class="m m-hero"><h1 class="t-h2">${pair('未找到这个项目', 'Project not found')}</h1>
      <a href="work.html">${pair('← 查看全部作品', '← All work')}</a></section>`;
    return;
  }
  if (project.page) {
    params.delete('id');
    const query = params.toString();
    location.replace(project.page + (query ? '?' + query : '') + location.hash);
    return;
  }

  const content = window.CASES[project.id];
  const category = window.CATS.find(item => item.id === project.cat);
  const next = projects[(projectIndex + 1) % projects.length];
  const previous = projects[(projectIndex + projects.length - 1) % projects.length];
  const meta = (label, value) => `<div><span class="t-cap">${pair(...label)}</span><p>${value}</p></div>`;
  let chapter = 0;
  const heading = (zh, en) => `<div class="sec-h"><span class="t-cap">${String(++chapter).padStart(2, '0')}</span>
    <h2 class="t-h2">${pair(zh, en)}</h2></div>`;
  const picture = image => `<img src="${image.src}" width="${image.width}" height="${image.height}"
    alt="${escape(Site.t(...image.caption))}" loading="lazy" data-zoom="case">`;
  const figure = (image, classes) => `<figure class="${classes}">
    <div class="fr case-photo hz">${picture(image)}</div><figcaption class="t-cap">${pair(...image.caption)}</figcaption>
  </figure>`;

  const hero = `<section class="m m-hero" data-spec="M01 · 标题区 7+5">
    <div class="g case-hero-grid">
      <div class="c7">
        <div class="crumb">
          <a href="work.html?type=${category.id}">${pair('← 返回 ' + category.zh, '← Back to ' + category.en)}</a>
        </div>
        <h1 class="t-display">${pair(project.zh, project.en, 'line split')}</h1>
        <p class="sub L-zh">${escape(project.en)}</p>
        <div class="meta case-meta rv">
          ${meta(['时间', 'Date'], escape(project.date))}
          ${meta(['方向', 'Discipline'], pair(category.zh, category.en))}
          ${meta(['设计内容', 'Scope'], pair(...[0,1].map(index => project.tags.map(tag => tag[index]).join(' · '))))}
          ${content.tools ? meta(['工具', 'Tools'], pair(...content.tools)) : ''}
        </div>
        <p class="t-lead rv case-summary">${pair(...project.sum)}</p>
      </div>
      <figure class="c5 poster">
        <div class="case-cover-mask mk"><div class="case-cover stage"><img src="${cover(project, 'c45')}"
          alt="${escape(Site.t(project.zh, project.en))}"></div></div>
      </figure>
    </div>
  </section>`;

  const [conceptPhoto, ...gallery] = content.photos;
  const concept = `<section class="m m-split" data-spec="M03 · 文字与图片">
    ${heading('作品介绍', 'About the project')}
    <div class="g">
      <div class="c5 case-copy"><p class="t-body rv">${pair(...content.body)}</p></div>
      ${figure(conceptPhoto, 'c6 s7 rv')}
    </div>
  </section>`;

  const video = content.video ? `<section class="m m-video" data-spec="M09 · 视频演示">
    ${heading(...content.video.caption)}
    <div class="g"><div class="c10 s2 fr case-video rv"><video controls playsinline preload="metadata"
      src="${content.video.src}" poster="${conceptPhoto.src}"></video></div></div>
  </section>` : '';

  function galleryModule(images) {
    if (images.length === 0) return '';
    if (images.length <= 3) {
      return `<section class="m ${images.length === 2 ? 'm-two' : 'm-three'}" data-spec="${images.length === 2 ? 'M04' : 'M05'} · 作品图组">
        ${heading('作品细节', 'Project details')}
        <div class="g" data-stagger="120">${images.map((image, index) =>
          figure(image, images.length === 2 ? (index === 1 ? 'c6 lo rv' : 'c6 rv') : 'c4 rv')).join('')}</div>
      </section>`;
    }
    return `<section class="m m-mosaic" data-spec="M11 · 拼贴与大图浏览">
      ${heading('作品细节', 'Project details')}
      <div class="mosaic" data-stagger="80">${images.map(image => `<div class="fr hz rv case-mosaic-photo">${picture(image)}</div>`).join('')}</div>
    </section>`;
  }

  const ending = `<section class="m m-next" data-spec="M14 · 下一个项目">
    <a class="next case-next hov" href="${link(next)}">
      <span class="t-cap">${pair('#下一个项目', 'Next project')}</span>
      <div class="case-next-art stage"><img src="${cover(next, 'c43')}" alt="" loading="lazy"></div>
      <h2 class="t-h2">${title(next)}</h2>
    </a>
    <div class="t-cap case-nav">
      <a href="${link(previous)}">← ${title(previous)}</a>
      <a href="${Site.ORIG}project-${project.id}.html" target="_blank" rel="noopener">${pair('原版完整项目 ↗', 'Original full project ↗')}</a>
      <a href="work.html">${pair('全部作品', 'All work')}</a>
    </div>
  </section>`;

  app.innerHTML = hero + concept + video + galleryModule(gallery) + ending;
  const updateTitle = () => { document.title = Site.t(project.zh, project.en) + ' — Lavarose'; };
  Site.onLang(updateTitle);
  updateTitle();
})();
