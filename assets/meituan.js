(() => {
  // Keep the original two-state figures as the static fallback.
  const gallery = document.querySelector('.mt-pairs');
  gallery.classList.add('mt-toggle-grid');
  gallery.querySelectorAll('figure').forEach(figure => {
    const pair = figure.querySelector('.mt-pair');
    const button = document.createElement('button');
    button.type='button';
    button.className='mt-like';
    button.setAttribute('aria-pressed','false');
    const label = document.createElement('span');
    label.className='mt-like-label';
    label.innerHTML=figure.querySelector('figcaption').innerHTML;
    pair.querySelector('span').remove();
    button.append(pair,label);
    figure.replaceChildren(button);
    let timer;
    const reset=()=>button.setAttribute('aria-pressed','false');
    button.addEventListener('click',()=>{
      clearTimeout(timer);
      if (button.getAttribute('aria-pressed')==='true') return reset();
      button.setAttribute('aria-pressed','true');
      timer=setTimeout(reset,3000);
    });
  });
})();
(() => {
  const demo = document.querySelector('.mt-demo');
  const screen = demo.querySelector('.mt-screen');
  const base = screen.querySelector('.mt-base');
  const side = screen.querySelector('.mt-side');
  const themes = [...demo.querySelectorAll('[data-theme]')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let active = themes[0], tap;

  function reset() {
    tap = null;
    screen.setAttribute('aria-pressed', 'false');
    screen.querySelectorAll('.mt-burst').forEach(img => img.remove());
  }
  function like(x = 50, y = 45) {
    tap = null;
    screen.setAttribute('aria-pressed', 'true');
    const icon = active.querySelector('img').cloneNode();
    icon.loading = 'eager';
    icon.className = 'mt-burst';
    icon.style.left = x + '%';
    icon.style.top = y + '%';
    screen.append(icon);
    if (!reduce.matches) {
      icon.animate([
        { scale: '.3', opacity: 0, offset: 0 },
        { scale: '1.08', opacity: 1, offset: .19 },
        { scale: '1', opacity: 1, offset: .36 },
        { scale: '1', opacity: 1, offset: .7 },
        { scale: '1', opacity: 0, translate: '0 -20%' }
      ], { duration: 1200, easing: 'ease-out', fill: 'forwards' });
    }
    setTimeout(() => icon.remove(), 1250);
  }
  screen.addEventListener('click', e => {
    if (!e.detail) return like();
    const r = screen.getBoundingClientRect();
    if (tap && e.timeStamp - tap.timeStamp < 400 &&
        Math.hypot(tap.clientX - e.clientX, tap.clientY - e.clientY) < 38) {
      like((e.clientX - r.left) * 100 / r.width, (e.clientY - r.top) * 100 / r.height);
    } else tap = e;
  });
  themes.forEach(button => button.addEventListener('click', () => {
    reset();
    active.setAttribute('aria-pressed', 'false');
    active = button;
    active.setAttribute('aria-pressed', 'true');
    const prefix = 'media/details/meituan/' + active.dataset.theme;
    base.src = prefix + '-live.webp';
    side.src = prefix + '-side.webp';
  }));
  demo.querySelector('.mt-play').addEventListener('click', () => like());
  demo.querySelector('.mt-reset').addEventListener('click', reset);
})();
