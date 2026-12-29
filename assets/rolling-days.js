(() => {
  const $ = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const pressed = (el, state) => el.setAttribute('aria-pressed', String(state));
  const media = all('.rd-cinema video, #rd-audio');
  media.forEach(el => el.addEventListener('play', () => {
    media.forEach(other => { if (other !== el) other.pause(); });
  }));
  window.addEventListener('pagehide', () => media.forEach(el => el.pause()));

  const films = all('.rd-switch button');
  function showFilm(current) {
    films.forEach(button => {
      const figure = document.getElementById(button.getAttribute('aria-controls'));
      pressed(button, button === current);
      if (button !== current) figure.querySelector('video').pause();
      figure.hidden = button !== current;
    });
  }
  films.forEach(button => button.addEventListener('click', () => showFilm(button)));
  showFilm(films[0]);
  $('.rd-cinema').classList.add('ready');

  const audio = $('#rd-audio');
  const listen = $('.rd-listen');
  const time = $('.rd-time');
  function updateAudio() {
    const playing = !audio.paused;
    listen.classList.toggle('playing', playing);
    $('.rd-play').hidden = playing;
    $('.rd-pause').hidden = !playing;
    const seconds = Math.ceil((audio.duration || 17.89) - (audio.ended ? 0 : audio.currentTime));
    time.textContent = '0:' + String(seconds).padStart(2, '0');
  }
  ['play','pause','timeupdate','ended'].forEach(name => audio.addEventListener(name, updateAudio));
  listen.addEventListener('click', async () => {
    if (!audio.paused) return audio.pause();
    try { await audio.play(); }
    catch { audio.controls = true; listen.hidden = true; }
  });
  listen.hidden = false;
  audio.controls = false;

  const memorial = $('.rd-remember');
  memorial.addEventListener('click', () => {
    const showFlower = $('#rd-flower').hidden;
    $('#rd-id').hidden = showFlower;
    $('#rd-flower').hidden = !showFlower;
    pressed(memorial, showFlower);
    memorial.children[0].hidden = showFlower;
    memorial.children[1].hidden = !showFlower;
  });

  const badges = all('.rd-icons button');
  const shortcuts = all('[data-badge]');
  const card = $('.rd-card');
  const frame = $('#rd-frame');
  const dir = 'media/details/rolling-days/';
  const description = i => document.getElementById(badges[i].getAttribute('aria-controls'));
  frame.addEventListener('load', () => { frame.style.visibility = ''; });
  frame.addEventListener('error', () => { frame.style.visibility = ''; });
  function selectBadge(index) {
    badges.forEach((button, i) => {
      pressed(button, i === index);
      description(i).hidden = i !== index;
    });
    shortcuts.forEach(button => pressed(button, Number(button.dataset.badge) === index));
    const memory = badges[index].dataset.memory;
    const showCard = memory === 'creator';
    frame.parentElement.hidden = showCard;
    $('.rd-cards').hidden = !showCard;
    pressed(card, false);
    if (showCard) return;
    const src = dir + memory;
    // Until the selected still loads, never show a different badge's photo.
    if (frame.getAttribute('src') !== src) {
      frame.style.visibility = 'hidden';
      frame.src = src;
      if (frame.complete) frame.style.visibility = '';
    }
    frame.alt = description(index).querySelector('strong').innerText;
  }
  card.addEventListener('click', () => pressed(card, card.getAttribute('aria-pressed') !== 'true'));
  shortcuts.forEach(button => button.addEventListener('click', () => selectBadge(Number(button.dataset.badge))));
  badges.forEach((button, i) => {
    description(i).querySelector('strong').dataset.index = String(i + 1).padStart(2,'0') + ' / 24';
    button.addEventListener('click', () => selectBadge(i));
    button.addEventListener('keydown', event => {
      const step = {ArrowDown:6, ArrowUp:-6, ArrowLeft:-1, ArrowRight:1}[event.key];
      if (!step) return;
      event.preventDefault();
      const next = (i + step + badges.length) % badges.length;
      badges[next].focus();
      selectBadge(next);
    });
  });
  const requested = Number(new URLSearchParams(location.search).get('badge'));
  selectBadge(Number.isInteger(requested) && requested >= 1 && requested <= badges.length
    ? requested - 1 : badges.length - 1);
  Site.onLang(() => {
    const selected = $('.rd-icons [aria-pressed="true"]');
    frame.alt = description(badges.indexOf(selected)).querySelector('strong').innerText;
  });
  const viewer = $('.lb');
  viewer.setAttribute('role','dialog');
  viewer.setAttribute('aria-label','图片预览 / Image preview');
  viewer.setAttribute('aria-modal','true');
  viewer.inert = true;
  const close = viewer.querySelector('.x');
  close.setAttribute('aria-label','关闭 / Close');
  viewer.querySelector('.p').setAttribute('aria-label','上一张 / Previous');
  viewer.querySelector('.n').setAttribute('aria-label','下一张 / Next');
  let origin;
  new MutationObserver(() => {
    viewer.inert = !viewer.classList.contains('on');
    if (viewer.inert) origin?.focus({preventScroll:true});
    else close.focus({preventScroll:true});
  }).observe(viewer,{attributes:true,attributeFilter:['class']});
  viewer.addEventListener('keydown', e => {
    if (e.key !== 'Tab') return;
    const controls = [...viewer.querySelectorAll('button')].filter(el => el.offsetWidth);
    const i = controls.indexOf(document.activeElement);
    e.preventDefault();
    controls[(i + (e.shiftKey ? -1 : 1) + controls.length) % controls.length].focus();
  });
  all('main [data-zoom]').forEach(img => {
    img.tabIndex = 0;
    img.addEventListener('click', () => {
      origin = img;
      viewer.dataset.single = String(img === frame);
    });
    img.setAttribute('role','button');
    img.setAttribute('aria-haspopup','dialog');
    img.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        img.click();
      }
    });
  });
})();
