# 栾智健 · Zhijian Luan

基于 [Luka Homepage Template](https://github.com/wzsyyh/luka-homepage-template) 的中文个人主页。纯静态页面，无需安装依赖或构建。

目标网址：[https://zhijianluan-77.github.io/](https://zhijianluan-77.github.io/)（完成 GitHub Pages 配置后生效）。

## 发布

1. 将本目录的网站文件上传至公开仓库 `ZhijianLuan-77/ZhijianLuan-77.github.io` 的 `main` 分支。
2. 打开仓库 **Settings → Pages**。
3. 在 **Build and deployment** 中选择 **Deploy from a branch**，分支选 **main**，文件夹选 **/ (root)**，保存。
4. 等待部署完成后，通过上述网址访问。

保留根目录的 `.nojekyll` 文件。[GitHub Pages 配置说明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)。

## 更新内容

- `index.html`：个人简介、教育经历、邮箱和项目。
- `assets/img/avatar-photo.png`：个人照片，页面按 1:1 比例居中裁剪为圆形头像；原始照片保持不变。
- `assets/img/dlmu-emblem.svg`、`assets/img/hust-emblem.png`：两校官方网站提供的校徽，等比显示。
- `assets/css/personal.css`：中文字体、纯白浅色背景、头像裁剪位置及手机显示细节。
- `assets/js/theme.js`：深色模式切换与偏好保存。
- 项目栏目按当前要求留空，后续可直接在 `id="projects"` 的 `section-body` 中加入内容。

页面标明华中科技大学研究生阶段为推免录取，2027–2030 为预计就读时间。

## 模板与许可

沿用 Luka Homepage Template 的侧栏布局，并采用纯白浅色背景。原模板样式取自提交 `41cba0881dd0911624f3006a593120e071676686`。

原模板许可完整保留于 [LICENSE.md](LICENSE.md)。

