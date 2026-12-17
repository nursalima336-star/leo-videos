# LEO 视频作品集

公开访问地址部署完成后，可在仓库的 **Settings → Pages** 中查看。

## 添加视频

编辑 `script.js` 中的 `videos` 数组。例如：

```js
const videos = [
  {
    type: "tiktok",
    id: "视频 ID",
    url: "https://www.tiktok.com/@用户名/video/视频 ID"
  }
];
```

## 评论

评论使用 Utterances，评论者需登录 GitHub。评论会公开保存在此仓库的 Issue 中。发布前请确认仓库已启用 **Issues** 功能。

## 本地预览

可直接用浏览器打开 `index.html`，或在仓库目录运行：

```bash
python3 -m http.server 8000
```

然后访问 `http://localhost:8000`。
