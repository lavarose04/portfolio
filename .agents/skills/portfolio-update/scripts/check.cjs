// Run on a trusted local copy of this static site. No external dependencies.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(process.argv[2] || '.');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const exists = file => fs.existsSync(path.join(root, file));
const context = { window: {} };
vm.runInNewContext(read('data/projects.js'), context, { timeout: 1000 });
const { PROJECTS: projects, CATS: cats } = context.window;
const problems = [];
const ids = new Set();
const count = projects.length;
const home = read('index.html') + (exists('assets/home.js') ? read('assets/home.js') : '');
for (const pattern of [/data-count="(\d+)">0<\/b><small data-i="s1"/, /All\s+(\d+)\s+projects/i, /全部\s*(\d+)\s*个作品/]) {
  if (Number(home.match(pattern)?.[1]) !== count) problems.push('核对首页计数 ' + pattern);
}
for (const [i, p] of projects.entries()) {
  const report = message => problems.push(p.id + ' ' + message);
  if (!p.id || ids.has(p.id)) report('缺失或重复 id');
  ids.add(p.id);
  if (!p.zh || !p.en || !cats.some(c => c.id === p.cat)) report('检查双语标题或类别');
  for (const file of [p.cover, p.c45 || p.cover.replace('img/', 'img/c45/').replace(/\.svg$/, '.webp')]) {
    if (!exists(file)) report('缺封面 ' + file);
  }
  if (!p.page) continue;
  if (!exists(p.page)) { report('缺页面 ' + p.page); continue; }
  const html = read(p.page);
  const next = projects[(i + 1) % count];
  const nextURL = next.page || 'project.html?id=' + next.id;
  const anchor = html.match(/<a\b[^>]*\bcase-next\b[^>]*>/)?.[0];
  if (!anchor?.includes('href="' + nextURL + '"')) report('下一篇应为 ' + nextURL);
  for (const [, file] of html.matchAll(/\s(?:src|poster|href)="((?:assets|media|img|data)\/[^"?#]+)/g)) {
    if (!exists(file)) report('缺资源 ' + file);
  }
}
console.log(count + ' 个项目，' + problems.length + ' 项待检查');
if (problems.length) { console.error(problems.join('\n')); process.exitCode = 1; }
