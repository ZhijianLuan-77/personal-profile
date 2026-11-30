# 维护与部署指南

本网站部署到 https://zhijianluan-77.github.io/personal-profile/，由 GitHub Actions 自动构建。

## 只更新个人资料

1. 在 GitHub 仓库中打开 `content/` 的对应文件并编辑。中文放在 `content/`，英文放在 `content_en/`。
2. 论文使用 `content/publications.bib`；没有论文时保持文件为空。论文直接按列表展示；`keywords` 中的 `ABS4` 或 `ABS3` 仅用于引文中的评级信息。项目和荣誉没有资料时保留 `items = []`。
3. 修改后提交到 `main`，在 Actions 页面查看 **Deploy personal homepage**。成功后刷新网站。

## 本地修改界面

1. 安装 Node.js 22 或以上版本。
2. 在项目目录运行 `npm ci`。
3. 运行 `npm run dev` 后访问 `http://localhost:3000/personal-profile/`，或运行 `npm run build` 生成静态站点。项目路径在 `src/lib/sitePath.ts` 中设置，由 Next.js 和本地资源共用。
4. 提交源码和锁定文件；不要上传 `node_modules/`、`.next/`、`out/` 或任何登录信息。

## GitHub Pages 设置

1. 仓库为公开的 `ZhijianLuan-77/personal-profile`。
2. 在 **Settings → Pages → Source** 选择 **GitHub Actions**。
3. `.github/workflows/deploy.yml` 会在 `main` 更新时安装锁定依赖、构建、上传 `out/` 并部署。
4. 如需手动重建，在 Actions 的对应工作流中选择 **Run workflow**。

静态部署不需要数据库、服务器密钥或第三方账号。网站的邮箱复制、主题、语言、打印简历和本地点赞在浏览器中运行。

## 资料与样式

- 作者、邮箱、导航等集中在 `content/config.toml`。
- `src/app/globals.css` 控制布局和三种主题；默认浅色背景为白色。
- 当前头像按 4:5 圆角矩形取景显示，原图不变；校徽等比显示。
- 简历按钮打开 `/personal-profile/cv/`；该页面可打印或通过浏览器保存为 PDF。
- 原始 PRISM 源码的 MIT 许可证保留在根目录 `LICENSE`，页面不显示模板宣传署名。
