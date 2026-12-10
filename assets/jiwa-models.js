(async () => {
  const viewers = [...document.querySelectorAll('model-viewer[data-model]')];
  const showError = viewer => {
    viewer.hidden = true;
    viewer.nextElementSibling.hidden = false;
  };
  const moduleUrl = URL.createObjectURL(new Blob([window.jiwaViewerModule], { type: 'text/javascript' }));

  // The original viewer is an ES module. A blob URL also works when the
  // portfolio is opened directly from disk, where local module fetches fail.
  try {
    await import(moduleUrl);
  } catch {
    viewers.forEach(showError);
    return;
  } finally {
    URL.revokeObjectURL(moduleUrl);
    delete window.jiwaViewerModule;
  }

  for (const viewer of viewers) {
    viewer.addEventListener('error', () => showError(viewer), { once: true });
    const bytes = Uint8Array.from(atob(window.jiwaModelData[viewer.dataset.model]), ch => ch.charCodeAt(0));
    const modelUrl = URL.createObjectURL(new Blob([bytes], { type: 'model/gltf-binary' }));
    viewer.addEventListener('load', () => URL.revokeObjectURL(modelUrl), { once: true });
    viewer.src = modelUrl;
  }
  delete window.jiwaModelData;
})();
