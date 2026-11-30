# 栾智健 · Zhijian Luan

个人学术主页：[栾智健 · Zhijian Luan](https://zhijianluan-77.github.io/personal-profile/)。仓库名为 `personal-profile`（个人简介）。中文默认，可切换英文、浅色、深色与护眼模式。

布局参考 [Guang Yang 的主页](https://ntdxyg.github.io/)，基于 [PRISM](https://github.com/xyjoey/PRISM) 的内容配置、论文解析和静态导出功能实现。源码使用 [MIT 许可证](LICENSE)。

## 更新资料

| 内容 | 文件 |
| --- | --- |
| 姓名、身份、邮箱、导航、语言 | `content/config.toml` |
| 简介 | `content/bio.md` |
| 研究兴趣 | `content/research.toml` |
| 教育与导师 | `content/education.toml` |
| 科研项目 | `content/projects.toml` |
| 论文 | `content/publications.bib` |
| 荣誉 | `content/services.toml` |
| 简历 | `content/cv.md` |
| 英文资料 | `content_en/` 中的同名文件 |
| 个人照片和校徽 | `public/images/` |

科研项目当前为空。成果直接按列表展示，不显示分类、搜索和筛选。将真实论文写入 BibTeX 文件时，`keywords` 中的 `ABS4` 或 `ABS3` 仅用于引文中的评级信息；摘要展开保持可用。英文共用同一份论文数据。点赞只保存当前访客浏览器的选择，不提供公共统计。

## 本地预览与部署

需要 Node.js 22 或以上版本。首次使用运行 `npm ci`，然后运行 `npm run dev`，访问 `http://localhost:3000/personal-profile/`。正式构建使用 `npm run build`，静态页面输出到 `out/`。

仓库通过 [GitHub Actions](.github/workflows/deploy.yml) 自动部署：修改资料并提交到 `main` 后，等待工作流成功即可，无需手动上传编译文件。Pages 的来源设置为 **GitHub Actions**。

详见 [中文维护与部署指南](docs/deployment_cn.md)。
