# F6 理科：物聯網流程與 Node-RED

高三理科教材網站，以 VitePress 建立，適合發布到 GitHub Pages。

## 目前內容

- 第 0 課：資料離開裝置後，去了哪裡？
- 單元一：讓資料流動起來（第 1 至第 8 課）
- Node-RED Flow、訊息資料、條件判斷、即時 dashboard、除錯與校園環境監測台專題

## 本機預覽

```powershell
npm install
npm run docs:dev
```

## GitHub Pages

建立名為 `F6_iot` 的 GitHub repository 後，保留 `.github/workflows/deploy-pages.yml`，並在 repository **Settings → Pages → Build and deployment** 選擇 **GitHub Actions**。
