# jichangx.top（机场X指南）纯静态原生 HTML / CSS 站点

零构建器、零外部重型框架、秒开级加载。所有 CSS、JS、图片与站内跳转链接均严格采用标准相对路径（无任何 `/` 根绝对路径），支持本地直接双击 `index.html`（`file://` 协议）离线浏览，也可直接上传到任意静态主机部署至 `https://jichangx.top`。

## 本地预览方式

- **方式一（最简单）**：直接双击打开根目录的 `index.html`，所有页面跳转、样式、图片、移动端菜单与站内搜索均可离线运行。
- **方式二（可选本地静态服务器）**：如需以 HTTP 方式预览，可在根目录运行任意轻量静态服务（如 `python -m http.server 8080` 或 VS Code Live Server）。

## 目录结构

```text
jichangx.top/
├── index.html                    # 首页
├── 404.html                      # 404 页面
├── robots.txt                    # 爬虫规则（指向 sitemap.xml）
├── sitemap.xml                   # 站点地图
├── css/style.css                 # 原生响应式样式表
├── js/
│   ├── main.js                   # 极简原生 JS（仅用于移动端菜单与本地搜索）
│   └── search-data.js            # 离线站内搜索索引数据
├── images/                       # 8 个轻量本地 SVG 图标与封面
├── recommend/                    # 机场推荐栏目与文章
├── ranking/                      # 机场排行栏目
├── reviews/                      # 机场测评栏目与文章
├── knowledge/                    # 知识库栏目与文章
├── tutorials/                    # 使用教程栏目与文章
├── blog/                         # 博客文章栏目与文章
├── archive/                      # 全站分页归档（index.html, page-2.html）
├── tags/                         # 主题标签索引
├── search/                       # 站内搜索（支持 file:// 离线检索）
├── about/                        # 关于我们
├── contact/                      # 联系我们
├── privacy/                      # 隐私说明
└── templates/
    └── article-template.html     # 可直接复制的新文章 HTML 模板
```

## 持续维护与新增文章

1. 复制 `templates/article-template.html` 到目标栏目目录（例如 `reviews/new-review.html`），替换标题、摘要、正文与 `canonical` URL。
2. 在对应栏目的 `index.html`、`archive/index.html`、`js/search-data.js` 和 `sitemap.xml` 中追加新文章条目。
3. **路径规范**：根目录页面使用 `css/style.css`、`images/...`；一级子目录页面统一使用 `../css/style.css`、`../images/...`、`../index.html`。

## 部署到 `jichangx.top`

无需任何构建命令（Build Command 留空，输出目录填 `.` 或根目录）：
- **Cloudflare Pages / Netlify / Vercel / GitHub Pages**：直接上传或绑定仓库根目录，绑定域名 `jichangx.top`。
- **Nginx / Caddy / 对象存储**：直接同步整个目录至站点根目录，并设置 `error_page 404 /404.html;`。
