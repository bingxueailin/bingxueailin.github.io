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

## 好友来稿「串门」

访客在 `/friends/` 点击「留一篇在这里」，通过邮件投稿。确认内容、署名和排版后，在 `_guests/` 中新增 Markdown 文件即可发布；来稿按日期倒序列在栏目中，和博主自己的文章分开。

例如 `_guests/a-friends-note.md`：

```markdown
---
title: 朋友的文章标题
author: 朋友希望显示的昵称
date: 2026-12-01
description: 一两句文章简介。
editor_note: 可选的冰雪艾琳批注；不需要时删除这一行。
---

这里写正文。
```

文章会保留作者署名，并沿用现有的杂志排版。`editor_note` 是可选项。请仅放入已经和投稿人确认过的文字与配图。


## 首页最近更新

首页合并博主文章与好友来稿，以发布时间从新到旧展示最近 15 天的内容。用文章的 `date` 字段作为发布时间；好友来稿仍保留独立署名。新文章随站点构建加入首页，已经超过 15 天的条目会在访问或返回页面时收起。全部历史内容可从「写过的」与「串门」查看。原「零碎」入口已移除，旧的 `/archive/#bits` 链接会显示文章目录。
