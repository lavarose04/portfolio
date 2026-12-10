(() => {
  const style = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  style.setAttribute('width', '0');
  style.setAttribute('height', '0');
  style.setAttribute('aria-hidden', 'true');
  style.style.position = 'absolute';
  style.innerHTML = `<defs>
    <filter id="reverse-paper" color-interpolation-filters="sRGB">
      <feColorMatrix type="matrix" values="0 0 0 0 .94  0 0 0 0 .93  0 0 0 0 .9  -.26 -.65 -.09 0 1"/>
      <feComposite in2="SourceAlpha" operator="in"/>
    </filter>
    <filter id="stone-paper" color-interpolation-filters="sRGB">
      <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .333 .333 .334 0 0"/>
      <feComponentTransfer result="paper"><feFuncA type="linear" slope="10" intercept="-8.62"/></feComponentTransfer>
      <feComposite in="SourceGraphic" in2="paper" operator="out"/>
    </filter>
    <filter id="qr-paper" color-interpolation-filters="sRGB">
      <feColorMatrix type="matrix" values="0 0 0 0 .77  0 0 0 0 .66  0 0 0 0 1  -.32 -.65 -.03 0 1"/>
      <feComponentTransfer><feFuncA type="linear" slope="3.5" intercept="-.17"/></feComponentTransfer>
      <feComposite in2="SourceAlpha" operator="in"/>
    </filter>
  </defs>`;
  document.body.prepend(style);

  // Remove a connected backdrop from the displayed preview. Interior white
  // areas on the cards and toys keep their original pixels.
  async function displayWithoutBackdrop(image) {
    await image.decode();
    const {naturalWidth: width, naturalHeight: height} = image;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d', {willReadFrequently: true});
    ctx.drawImage(image, 0, 0);
    const frame = ctx.getImageData(0, 0, width, height);
    const pixels = frame.data;
    const gray = image.dataset.matte === 'gray';
    const visited = new Uint8Array(width * height);
    const pending = new Int32Array(width * height);
    let tail = 0;
    const queue = index => {
      if (visited[index]) return;
      visited[index] = 1;
      const p = index * 4;
      const low = Math.min(pixels[p], pixels[p + 1], pixels[p + 2]);
      const high = Math.max(pixels[p], pixels[p + 1], pixels[p + 2]);
      const y = Math.floor(index / width) / height;
      const nearGround = [0.267, 0.612, 0.950].some(line => Math.abs(y - line) < .018);
      const minWhite = nearGround ? 220 : 242;
      const background = gray ? low >= 161 && high <= 224 && high - low <= 17 : low >= minWhite && high - low <= 16;
      if (background) pending[tail++] = index;
    };
    for (let x = 0; x < width; x++) {
      queue(x);
      queue((height - 1) * width + x);
    }
    for (let y = 1; y < height - 1; y++) {
      queue(y * width);
      queue(y * width + width - 1);
    }
    for (let index = 0; index < tail; index++) {
      const pixel = pending[index];
      pixels[pixel * 4 + 3] = 0;
      const x = pixel % width;
      if (x > 0) queue(pixel - 1);
      if (x < width - 1) queue(pixel + 1);
      if (pixel >= width) queue(pixel - width);
      if (pixel < width * (height - 1)) queue(pixel + width);
    }
    ctx.putImageData(frame, 0, 0);
    image.src = canvas.toDataURL('image/png');
    await image.decode();
    image.dataset.matteReady = 'true';
  }
  document.querySelectorAll('img[data-matte]').forEach(image => {
    image.loading = 'eager';
    displayWithoutBackdrop(image).catch(error => console.warn('Preview backdrop', error));
  });

  document.querySelectorAll('.review-pin .track').forEach(track => {
    track.tabIndex = 0;
    track.setAttribute('aria-label', '横向图组 / Horizontal gallery');
    track.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      const distance = track.scrollWidth - track.clientWidth;
      if (distance <= 0) return;
      const direction = event.key === 'ArrowRight' ? 1 : -1;
      event.preventDefault();
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        track.scrollBy({left: direction * track.clientWidth * .65});
        return;
      }
      const pin = track.closest('.pin');
      const now = Math.max(0, -pin.getBoundingClientRect().top);
      const next = Math.min(distance, Math.max(0, now + direction * track.clientWidth * .65));
      window.scrollTo({top: window.scrollY + pin.getBoundingClientRect().top + next, behavior:'smooth'});
    });
  });

  document.querySelectorAll('.review-video .vid').forEach(player => {
    const overlay = player.querySelector('.play');
    const video = player.querySelector('video');
    video.addEventListener('click', event => event.stopPropagation());
    const label = () => overlay.setAttribute('aria-label', Site.t('播放演示', 'Play demo'));
    label();
    Site.onLang(label);
    video.addEventListener('play', () => { overlay.tabIndex = -1; });
    video.addEventListener('pause', () => { overlay.tabIndex = 0; });
  });

  const zoom = document.querySelector('.lb img');
  if (zoom) {
    let source;
    document.addEventListener('click', event => {
      const selected = event.target.closest('[data-zoom]');
      if (selected) source = selected;
    }, true);
    new MutationObserver(() => {
      const current = [...document.querySelectorAll('[data-zoom]')].find(img => img.dataset.zoom === source?.dataset.zoom && img.src === zoom.src);
      if (current?.dataset.ink && current.dataset.ink !== 'qr') zoom.dataset.ink = current.dataset.ink;
      else delete zoom.dataset.ink;
      if (current?.dataset.bookMask) zoom.dataset.bookMask = current.dataset.bookMask;
      else delete zoom.dataset.bookMask;
    }).observe(zoom, {attributes:true, attributeFilter:['src']});
  }
})();
