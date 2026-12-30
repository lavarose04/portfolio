// Each Meituan cover has one layout for the archive, list preview and case hero.
// A layer has a source, centre (in %), width, rotation and its expanded pose.
(() => {
  const layouts = {
    'meituan-ai': [
      ['host-f2',63,50,64,0,74,48,0],
      ['host-m',37,50,63,0,26,51,0]
    ],
    'meituan-templates': [
      ['hair',27,51,36,-13,22,42,-15],
      ['hotel',73,51,36,13,78,42,15],
      ['sushi',50,47,45,0,50,58,0]
    ],
    'meituan-live': [
      ['love1',49,51,96,-10,50,50,2],
      ['beach1',22,23,34,-15,14,17,-30],
      ['moon1',74,23,38,13,77,16,23],
      ['fish0',16,64,27,-15,11,57,-28],
      ['leaf0',84,49,33,22,86,43,42],
      ['fire1',37,80,24,-10,26,84,-25],
      ['snow0',64,82,32,8,63,85,34],
      ['shop1',83,70,34,15,84,71,25]
    ]
  };
  // Closed-form damped spring. A retarget changes only the destination, never
  // the position or velocity. Frame times can vary between displays.
  function spring(frequency, damping) {
    const decay = damping * frequency;
    const wave = frequency * Math.sqrt(1 - damping * damping);
    let value = 0, velocity = 0;
    return (target, dt) => {
      const delta = value - target;
      const envelope = Math.exp(-decay * dt);
      const c = envelope * Math.cos(wave * dt);
      const s = envelope * Math.sin(wave * dt) / wave;
      value = target + delta * c + (velocity + decay * delta) * s;
      velocity = velocity * c - (decay * velocity + frequency * frequency * delta) * s;
      if (Math.abs(value - target) < .0003 && Math.abs(velocity) < .006) {
        value = target;
        velocity = 0;
      }
      return value;
    };
  }

  // The archive recreates cards on each filter/language change.
  class LikeCover extends HTMLElement {
    connectedCallback() {
      const stage = this.closest('.stage');
      if (!stage) return; // list preview uses its own positioning
      const trigger = stage.closest('.item') || stage;
      const motion = matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
      const controller = new AbortController();
      const options = { signal: controller.signal, passive: true };
      const layers = [...this.children].map((img,i) => {
        const [,x,y,,rotation,endX,endY,endRotation] = layouts['meituan-live'][i];
        const spread = i === 0 ? spring(22,.9) : spring(18 + (i % 3),.81);
        return { img, spread, dx:endX-x, dy:endY-y, rotation, turn:endRotation-rotation };
      });
      const halo = spring(20,.91);
      const followX = spring(31,.96), followY = spring(31,.96);
      let over = false, px = 0, py = 0, frame = 0, last = 0;
      let rect, measure = true;
      function draw(now) {
        frame = 0;
        const dt = Math.min(.05, Math.max(0, (now - last) / 1000));
        last = now;
        if (measure) {
          rect = stage.getBoundingClientRect();
          measure = false;
        }
        const active = motion.matches && (over || trigger.matches(':focus-visible'));
        const goal = active ? 1 : 0;
        const offset = (mouse, start, size) => active && over && size
          ? Math.min(.5, Math.max(-.5, (mouse-start)/size - .5)) : 0;
        const tx = offset(px, rect.left, rect.width), ty = offset(py, rect.top, rect.height);
        const t = motion.matches ? dt : 1;
        const x = followX(tx,t), y = followY(ty,t), glow = halo(goal,t);
        let moving = glow !== goal || x !== tx || y !== ty;
        const sx = rect.width / 100, sy = rect.height / 100;
        stage.style.setProperty('--like-disc',
          `translate3d(calc(-50% + ${x*sx*15}px),calc(-50% + ${y*sy*15}px),0) scale(${Math.max(0,glow)})`);
        layers.forEach(({img,spread,dx,dy,rotation,turn},i) => {
          const progress = spread(goal,t);
          moving ||= progress !== goal;
          // The envelope moves less than the small floating objects around it.
          const depth = i === 0 ? 1.7 : 3.3;
          const left = (dx*progress - x*depth)*sx;
          const top = (dy*progress - y*depth)*sy;
          const scale = i === 0 ? 1 - .1*progress : 1;
          img.style.transform = `translate3d(calc(-50% + ${left}px),calc(-50% + ${top}px),0) rotate(${rotation+turn*progress}deg) scale(${scale})`;
        });
        if (moving && motion.matches) frame = requestAnimationFrame(draw);
      }
      function wake() {
        if (frame) return;
        last = performance.now();
        frame = requestAnimationFrame(draw);
      }
      function point(e) {
        if (!motion.matches || e.pointerType === 'touch') return;
        if (!over) measure = true;
        over = true;
        px = e.clientX;
        py = e.clientY;
        wake();
      }
      function leave() {
        over = false;
        wake();
      }
      function refresh() {
        measure = true;
        if (over || trigger.matches(':focus-visible')) wake();
      }
      trigger.addEventListener('pointerenter', point, options);
      trigger.addEventListener('pointermove', point, options);
      trigger.addEventListener('pointerleave', leave, options);
      trigger.addEventListener('pointercancel', leave, options);
      trigger.addEventListener('focus', wake, options);
      trigger.addEventListener('blur', wake, options);
      window.addEventListener('blur', leave, options);
      window.addEventListener('resize', refresh, options);
      window.addEventListener('scroll', refresh, options);
      motion.addEventListener('change', leave, options);
      this.dispose = () => {
        controller.abort();
        cancelAnimationFrame(frame);
        stage.style.removeProperty('--like-disc');
      };
    }
    disconnectedCallback() {
      this.dispose?.();
    }
  }
  customElements.define('mt-like-cover', LikeCover);

  function cover(id) {
    if (!Object.hasOwn(layouts,id)) return '';
    const layers = layouts[id].map(([asset,x,y,w,r,xx,yy,rr],i) => {
      const style = `--x:${x}%;--y:${y}%;--w:${w}%;--r:${r}deg;--xx:${xx}%;--yy:${yy}%;--rr:${rr}deg;--lag:${i*14}ms`;
      return `<img class="mt-part" src="media/details/meituan/${asset}.webp" style="${style}" loading="lazy" alt="">`;
    }).join('');
    const tag = id === 'meituan-live' ? 'mt-like-cover' : 'span';
    return `<${tag} class="mt-art ${id}" aria-hidden="true">${layers}</${tag}>`;
  }
  window.meituanCover = cover;
  const hero = document.querySelector('.case-cover.stage');
  if (hero) hero.insertAdjacentHTML('beforeend',cover(document.body.dataset.project));
})();
