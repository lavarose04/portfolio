(() => {
  const copy = document.querySelector('.hero-copy');
  const button = copy.querySelector('.my-word');
  const title = document.querySelector('#hero-title');
  const caption = document.querySelector('#hero-caption-readable');
  let hovered = false;
  let activated = false;

  function render() {
    const expanded = hovered || activated;
    copy.classList.toggle('kinetic-expanded', expanded);
    button.setAttribute('aria-expanded', String(expanded));
    button.setAttribute('aria-label', expanded ? '收起铭玥的名字' : '展开铭玥的名字');
    title.setAttribute('aria-label', expanded ? "MINGYUE'S WORLD" : 'MY WORLD');
    caption.textContent = expanded ? '欢迎来到「铭玥」的世界' : '欢迎来到「我」的世界';
  }

  copy.classList.add('kinetic-ready');
  render();
  button.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse') return;
    hovered = true;
    render();
  });
  button.addEventListener('pointerleave', () => {
    hovered = false;
    render();
  });
  button.addEventListener('click', event => {
    // Keyboard activation and taps provide the same reveal on devices without hover.
    if (event.detail !== 0 && event.pointerType === 'mouse') return;
    activated = !activated;
    render();
  });
  button.addEventListener('blur', () => {
    activated = false;
    render();
  });
  button.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    hovered = false;
    activated = false;
    render();
  });
})();
