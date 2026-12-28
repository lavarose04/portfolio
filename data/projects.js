/* page: optional full case page (built from the case template); otherwise project.html?id= is used.
   Project data shared by work.html and project.html.
   Edit here to add / change projects. cover = path under portfolio/.
   Full case text and galleries live in cases.js. */
window.CATS = [
  { id: 'brand',   zh: '品牌与视觉传播', en: 'Brand & Communication' },
  { id: 'ip',      zh: 'IP 与角色设计',  en: 'Character & IP' },
  { id: 'digital', zh: '数字与新媒体',   en: 'Digital & New Media' },
  { id: 'book',    zh: '书籍与编辑设计', en: 'Book & Editorial' },
  { id: 'space',   zh: '装置与空间',     en: 'Installation & Space' }
];
window.PROJECTS = [
  { id: 'rolling-days', zh: '在情人坡打滚', en: 'Rolling Days', date: '2026.12', cat: 'digital', cover: 'img/rolling-days.webp', page: 'case-rolling-days.html',
    tags: [['游戏', 'Game'], ['3D', '3D']], sum: ['在清华的情人坡滚下草地，或是躺上五分钟，什么也不做。', 'Roll down Lovers’ Slope at Tsinghua or spend five minutes in the grass doing nothing.'] },
  { id: 'zhang-chun-xia-poster', zh: '张春霞相当一般 · 交互海报', en: 'Zhang Chunxia · Interactive Poster', date: '2026.10', cat: 'digital', cover: 'img/poster.webp', page: 'case-zhang-chun-xia-poster.html',
    tags: [['交互', 'Interactive'], ['海报', 'Poster']], sum: ['一组可以被点击、被打扰的交互海报。', 'A set of posters that react when you poke them.'] },
  { id: 'zhang-chun-xia', zh: '张春霞相当一般', en: 'Poems By Sun Yitong', date: '2026.10', cat: 'book', cover: 'img/zcx-book.webp', page: 'case-zhang-chun-xia.html',
    tags: [['书籍', 'Book'], ['叙事', 'Narrative']], sum: ['关于一个普通人的书籍设计。', 'A book about a perfectly ordinary person.'] },
  { id: 'super-jiwa', zh: '超级鸡娃', en: 'Super Jiwa Mini-app', date: '2026.06', cat: 'digital', cover: 'img/superjiwa.svg', page: 'case-super-jiwa.html',
    tags: [['小程序', 'Mini-app'], ['UI', 'UI']], sum: ['粉紫色的鸡娃扭蛋机小程序界面。', 'A pink-and-violet gashapon mini-app.'] },
  { id: 'jiwa-gashapon', zh: '鸡娃扭蛋机', en: 'Jiwa Gashapon', date: '2026.06', cat: 'space', cover: 'img/gashapon.webp', page: 'case-jiwa-gashapon.html',
    tags: [['装置', 'Installation'], ['潮玩', 'Toy']], sum: ['透明扭蛋球与鸡娃人物模型装置。', 'Clear capsules and little Jiwa figures.'] },
  { id: 'huangzhuang-dream', zh: '黄庄一梦', en: 'A Dream in Huangzhuang', date: '2026.06', cat: 'digital', cover: 'img/huangzhuang.webp', page: 'case-huangzhuang-dream.html',
    tags: [['视频', 'Video'], ['AI', 'AI']], sum: ['两位戴鸡形头套的人物撑伞走过天桥。', 'Two chicken-headed figures crossing a footbridge.'] },
  { id: 'haidian-jiwa', zh: '海淀鸡娃', en: 'Haidian Jiwa', date: '2026.05', cat: 'ip', cover: 'img/haidian.webp', page: 'case-haidian-jiwa.html',
    tags: [['IP', 'IP'], ['角色', 'Character']], sum: ['海淀鸡娃 IP 形象设计。', 'A character IP born in Haidian.'] },
  { id: 'fangshan-haoshi', zh: '房山好柿', en: 'Fangshan Persimmon', date: '2025.10', cat: 'brand', cover: 'img/fangshan.webp', page: 'case-fangshan-haoshi.html',
    tags: [['包装', 'Packaging'], ['品牌', 'Branding']], sum: ['橙色礼盒搭配金色柿子与藤蔓纹样。', 'Orange gift box with gold persimmon vines.'] },
  { id: 'united-nations-candidate', zh: '新共和国候选人', en: 'United Nations Candidate', date: '2025.09', cat: 'digital', cover: 'img/candidate.webp', page: 'case-united-nations-candidate.html',
    tags: [['游戏', 'Game'], ['像素', 'Pixel']], sum: ['紫粉色城市街道里的叙事游戏。', 'A narrative game in a violet-pink city.'] },
  { id: 'poti', zh: 'Poti', en: 'Poti', date: '2025.08', cat: 'ip', cover: 'img/poti.webp', page: 'case-poti.html', light: true,
    tags: [['IP', 'IP'], ['3D', '3D']], sum: ['银蓝色圆筒身体、绿色像素表情的 IP 形象。', 'A silver-blue tin with a pixel face.'] },
  { id: 'the-seventh-day', zh: '第七天', en: 'The Seventh Day', date: '2025.05', cat: 'book', cover: 'img/seventh.webp', page: 'case-the-seventh-day.html',
    tags: [['书籍', 'Book'], ['装帧', 'Binding']], sum: ['灰色书封与日历式小册子。', 'Grey cover with a tear-off calendar booklet.'] },
  { id: 'spring-equinox', zh: '春分之歌', en: 'Song of the Spring Equinox', date: '2025.04', cat: 'book', cover: 'img/equinox.webp', page: 'case-spring-equinox.html',
    tags: [['手工书', 'Handmade'], ['版画', 'Print']], sum: ['黄绿色树林与飞鸟版画手工书。', 'A handmade book of woodland prints.'] },
  { id: 'tranquil-utopia', zh: '宁静乌托邦', en: 'Tranquil Utopia', date: '2025.03', cat: 'digital', cover: 'img/utopia.webp', page: 'case-tranquil-utopia.html',
    tags: [['概念设计', 'Concept'], ['AI', 'AI']], sum: ['蓝白色未来建筑与环形水道。', 'Blue-white architecture and ring canals.'] },
  { id: 'lost-property', zh: '情人坡失物簿', en: "Lovers' Slope Lost & Found", date: '2025.03', cat: 'space', cover: 'img/lostprop.webp', page: 'case-lost-property.html',
    tags: [['装置', 'Installation'], ['校园', 'Campus']], sum: ['蓝天下悬挂失物图像的气球。', 'Balloons carrying pictures of lost things.'] },
  { id: 'xiaoshajiang-tea', zh: '小沙江金银花茶', en: 'Xiaoshajiang Honeysuckle Tea', date: '2025.01', cat: 'brand', cover: 'img/tea.webp', page: 'case-xiaoshajiang-tea.html',
    tags: [['品牌', 'Branding'], ['包装', 'Packaging']], sum: ['渐变花卉图案礼盒与配方茶包装。', 'Gradient floral boxes for blended teas.'] },
  { id: 'tianshili-cod-sausage', zh: '力诚儿童鳕鱼肠', en: 'Licheng Kids Cod Sausage', date: '2024.10', cat: 'ip', cover: 'img/codsausage.webp', page: 'case-tianshili-cod-sausage.html',
    tags: [['IP', 'IP'], ['盲盒', 'Blind box']], sum: ['白紫色盲盒包装与彩色角色。', 'White-violet blind boxes, colourful cast.'] },
  { id: 'quanying-type', zh: '隶书全瑛体', en: 'Quanying Lishu Typeface', date: '2024.05', cat: 'book', cover: 'img/quanying.webp', page: 'case-quanying-type.html',
    tags: [['字体', 'Type'], ['隶书', 'Clerical']], sum: ['圆润的起收笔与舒展的撇捺。', 'Rounded strokes, generous sweeps.'] },
  { id: 'tiangou', zh: '《山海经》天狗', en: 'Tiangou · Shan Hai Jing', date: '2024.03', cat: 'ip', cover: 'img/tiangou.webp', page: 'case-tiangou.html',
    tags: [['IP', 'IP'], ['神话', 'Myth']], sum: ['白首、灰褐斑纹与金色绣球。', 'White head, brown spots, a golden ball.'] }
];
