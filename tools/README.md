# Local preview build

Run commands from the repository root. Do not publish this directory until the user approves the preview.

- `python3 previews/orbit-polish/tools/build-media.py` rebuilds responsive WebP variants from `media-inventory.json`. It retains the source assets and writes `media-manifest.js`.
- `node previews/orbit-polish/tools/prerender-work.mjs` prerenders the archive cards and filter options using native Chrome. Requires port 4188 and Google Chrome on macOS.
- `node previews/orbit-polish/tools/capture-case-snapshots.mjs` captures the 17 case renderers without redirecting legacy URLs. Requires port 4188 and Google Chrome on macOS.
- `python3 previews/orbit-polish/tools/build-pages.py` rebuilds case HTML, canonical URLs, descriptions and 1200 × 630 sharing images from those snapshots and `project-records.json`.

Update the inventory and project records when adding projects. Recapture snapshots after changing case markup. Keep generated `project-*.html`, `media/`, `media-manifest.js`, `media-runtime.js` and `project-routing.js` together when preparing a later approved publication. Original image files remain the source for explicit full-resolution viewing.

QA evidence and the local audit report are in `output/impeccable-fixes-20261125/`.

## Shared design-system assets

- `fonts/` contains local Geist normal/italic and a current-copy Noto Sans SC subset, with OFL licenses. See `fonts/README.md` before adding Chinese copy.
- `image-sizes.js` records image/video intrinsic sizes for pre-layout reservation; keep it updated when adding assets.
- Case pages run the original shared scripts as one deferred bundle to avoid exposing intermediate hydration layouts. After editing those sources, run `python3 previews/orbit-polish/tools/build-project-runtime.py`, recapture `page-snapshots.json`, then run `build-pages.py`. The original execution order is in `project-runtime-sources.json`.
- The resume is available at `assets/resume.pdf`. Keep the original uploaded PDF bytes, the `download` attribute, and a new cache version when replacing it.
