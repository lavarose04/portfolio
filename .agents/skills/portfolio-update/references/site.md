# 站点与验收参考

先检查实际引用。站点有内联脚本版和拆分脚本版，两台设备可能不同。下面的路径是检索入口，随仓库演进核实。

- 作品数据在 data/projects.js。沿用现有 id、日期排序、分类、双语标签和可搜索简介。完整页通过 page 关联 case-*.html。通用详情查 project.html 和 data/cases.js，避免给独立详情重复维护永远读不到的文案。
- 网格、列表悬停与详情封面核对 img/c45 和 cover。选图需在 4∶5 中保留主体，正文维护原比例。查 work.html 或 assets/work.js 的取图规则。核对 index.html 的计数器、英文链接和中文词典（可能位于 assets/home.js）。精选数和总数分别处理。
- 查看上一个、当前、下一个项目的链接、文字及首尾闭环。优先采用 assets/site、case、project-layout、detail 的样式与运行时。独立详情常用标题区 7+5、review-section、review-index、review-main、review-media、case-next。沿用 L-zh / L-en 和真实图片尺寸，非首屏图延迟加载，按章节设置 data-zoom。游戏参考 case-united-nations-candidate.html，交互参考 case-super-jiwa.html，书籍参考 case-spring-equinox.html。
- 缩小与放大均检查。封面和主体避免误裁、白边和文字遮挡。视频需要封面、原生控制、内联播放和可理解的文字说明。外链在新标签页打开并隔离 opener。确认源链接能实际到达项目。
- 有 Node 时从仓库根运行 node .agents/skills/portfolio-update/scripts/check.cjs <预览根目录> 核对当前静态结构。没有 Node 或架构改变时按相同目标手动检查。脚本不作网络请求，不代替浏览器验收。
- 启动本地静态服务器，在 1440、1024、768、390 像素宽下实看中文和英文，检查换行、裁切、加载及动效。实测中英文切换、网格与列表、分类、搜索、封面、图片放大和关闭、视频、本案例交互、返回及上下篇。检查控制台、资源错误、移动触摸和减少动态效果。保留可复查的截图，报告与本次修改无关的既有问题。
