# DanielZhang

个人网站，包含 Blog、Projects、Talks、Sponsors 和关于我。使用静态 HTML、CSS 和 JavaScript，无需安装依赖或构建。

## 本地预览

在仓库根目录运行：

```bash
python3 -m http.server 8000
```

然后访问 `http://localhost:8000`。

## 补充内容

| 栏目 | 编辑位置 |
| --- | --- |
| Blog | 在 `blog/` 新增文章 HTML，在 `blog/index.html` 添加文章链接。首页文章入口可在根目录的 `index.html` 更新为精选列表 |
| Projects | 在 `projects/index.html` 用项目列表替换空状态。要在首页展示项目，可更新根目录的 `index.html` |
| Talks | 在 `talks/index.html` 添加分享标题、日期及讲稿或视频链接 |
| Sponsors | 在 `sponsors/index.html` 给「在爱发电上支持我」添加 `href`，并移除 `role`、`aria-disabled`、`aria-describedby` 和待补充提示 |
| 关于我 | 在 `about/index.html` 更新个人简介和简历入口 |
| 个人简历 | 在 `resume/index.html` 更新职业经历、重点项目和联系方式 |

## 部署

该仓库已适用于 GitHub Pages。在仓库的 **Settings → Pages** 中，将部署来源选择为：

- Source: Deploy from a branch
- Branch: `main`
- Folder: `/ (root)`

对于 `danielzhang.github.io` 仓库，保存后通常可通过以下地址访问：

https://danielzhang.github.io/
