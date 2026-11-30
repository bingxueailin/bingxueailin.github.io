# 个人博客

一个可直接部署到 GitHub Pages 的中文 Jekyll 博客起步项目。首页、文章归档、关于页、404 页面、响应式样式和自动发布流程都已准备好；文章使用 Markdown 编写。

## 发布到 GitHub Pages

1. 在 GitHub 新建仓库，仓库名填写 bingxueailin.github.io。这样博客网址就是 https://bingxueailin.github.io/。
2. 把本项目所有文件放到新仓库的根目录，提交并推送到 main 分支。
3. 打开仓库的 Settings → Pages，在 Build and deployment 的 Source 中选择 GitHub Actions。
4. 推送后，GitHub Actions 会自动构建并部署。首次发布完成后，可在仓库的 Pages 设置里打开网站。

GitHub Pages 会把网站公开到互联网。GitHub Free 通常要求仓库为公开仓库。

## 设置站点地址

编辑 _config.yml：

- 用户站点（仓库名为 bingxueailin.github.io）：url 已设为 https://bingxueailin.github.io，baseurl 留空即可。
- 如果改用普通仓库名：url 保持 https://bingxueailin.github.io，baseurl 设为 /仓库名。

模板内部链接使用 Jekyll 的 relative_url，这样用户站点和项目站点都能正确加载页面与样式。

## 修改博客

- 在 _config.yml 修改标题、简介和站点地址。
- 在 about.md 写个人介绍和联系方式。
- 在 _posts/ 新建文章，文件名采用 年-月-日-英文短标题.md，并保留文章开头的 front matter。
- 示例文章只是占位内容，发布前可以改写或删除。
- 在 _layouts/ 调整页面结构，在 assets/css/style.css 调整视觉样式。

本项目用 GitHub Actions 构建，不要求在本地安装 Ruby 或 Jekyll。