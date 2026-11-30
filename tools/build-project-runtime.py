from pathlib import Path
import json
root=Path(__file__).resolve().parents[1]
sources=json.loads((root/'tools/project-runtime-sources.json').read_text())
(root/'project-runtime.js').write_text('\n;\n'.join('/* '+name+' */\n'+(root/name).read_text() for name in sources))
print('Bundled',len(sources),'existing case scripts in their original order')
