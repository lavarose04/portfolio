(() => {
  const section = document.querySelector('#character-models');
  const viewers = [...section.querySelectorAll('model-viewer[data-model]')];

  function loadScript(path) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = path;
      script.onload = resolve;
      script.onerror = reject;
      document.head.append(script);
    });
  }

  function unpack(encoded) {
    const bytes = Uint8Array.from(atob(encoded), char => char.charCodeAt(0));
    return new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
  }

  function showError(viewer) {
    viewer.hidden = true;
    viewer.nextElementSibling.hidden = false;
  }

  async function loadModels() {
    try {
      await Promise.all([loadScript(section.dataset.viewerSource), loadScript(section.dataset.modelSource)]);
      const module = await new Response(unpack(window.jiwaViewerModule)).text();
      const moduleUrl = URL.createObjectURL(new Blob([module], {type: 'text/javascript'}));
      try {
        await import(moduleUrl);
      } finally {
        URL.revokeObjectURL(moduleUrl);
      }

      await Promise.all(viewers.map(async viewer => {
        const bytes = await new Response(unpack(window.jiwaModelData[viewer.dataset.model])).arrayBuffer();
        const modelUrl = URL.createObjectURL(new Blob([bytes], {type: 'model/gltf-binary'}));
        viewer.addEventListener('error', () => {
          URL.revokeObjectURL(modelUrl);
          showError(viewer);
        }, {once:true});
        viewer.addEventListener('load', () => URL.revokeObjectURL(modelUrl), {once:true});
        viewer.src = modelUrl;
      }));
    } catch {
      viewers.forEach(showError);
    } finally {
      delete window.jiwaViewerModule;
      delete window.jiwaModelData;
    }
  }

  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    loadModels();
  }, {rootMargin:'500px 0px'});
  observer.observe(section);
})();
