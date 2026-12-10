# 未完笔记

个人博客，收录数学、机器学习、智能体和日常。双击 `index.html` 即可在本机预览。站点自带样式和脚本，不需要安装依赖。

## 写文章

打开 `posts.js`，修改开头的站名、作者昵称和个人介绍。首页的固定介绍文字在 `index.html`。

在 `posts: [` 之后加一篇文章，也可以复制一篇已有文章来改。每个条目之间留一个逗号。用 UTF-8 保存文件，刷新浏览器即可预览。

```js
{
  id: "my-first-note",
  category: "math",
  title: "我的第一篇笔记",
  date: "2026-12-10",
  tags: ["线性代数"],
  summary: "这里写文章列表里显示的一句话简介。",
  body: [
    "这是第一段。",
    { heading: "一个例子" },
    "这是正文的第二段。",
    { formula: "A v = λ v" },
    { code: "print(2 + 2)" }
  ]
},
```

- 分类值为 `math`（数学）、`ml`（机器学习）、`agents`（智能体）、`life`（日常）。
- 每篇文章的 `id` 要唯一。已发布文章保留原来的 `id`，这样旧链接仍然有效。
- 正文段落和公式使用普通文本。内容中的双引号写成 `\"`，代码块换行写成 `\n`。可以直接输入中文和常见数学符号。
- 附带的四篇文章标为「示例文章」。可以删除这些条目，或者改成自己的文章并删除对应的 `sample: true,`。

## 免费发布到 GitHub Pages

1. 在自己的 GitHub 账号下建一个公开仓库，例如 `weiwan-notes`。将 `index.html`、`site.css`、`site.js`、`posts.js`、`README.md` 和 `.nojekyll` 提交到仓库根目录。无需上传本机的 `.git` 目录。
2. 打开仓库的 **Settings → Pages**，选择 **Deploy from a branch**，将来源设为默认分支（通常为 `main`）和 **/ (root)**，然后保存。
3. 等待部署完成。**Settings → Pages** 会显示可分享的网址，项目仓库通常是 `https://你的用户名.github.io/weiwan-notes/`。
4. 以后可以在 GitHub 网页上打开 `posts.js`，点铅笔图标修改，提交到默认分支后，GitHub Pages 会自动发布更新。

用 GitHub Free 的公开仓库即可托管，也可以一直使用平台提供的 `github.io` 地址。公开仓库的文件可被查看，只有有仓库写权限的人能更新你发布的站点。保持仓库由你独自管理，并在本地保存暂未打算公开的草稿。

[GitHub Pages 发布指南](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)
