# 第 1 課：第一個 Node-RED Flow

## 今課可以做到甚麼？

- 在 Node-RED Editor 放入、連接和命名 Node。
- 用 Inject Node 送出一則測試資料。
- 用 Debug Node 看見資料是否真的走到下一步。

## 開始前：想一想

假如感測器每隔一段時間送出一個讀數，我們怎樣知道系統真的有收到？

在寫任何複雜規則前，第一件事不是做漂亮畫面，而是先確認：**資料有沒有進來？有沒有走到下一步？**

## 新概念：Flow 是看得見的處理步驟

![第一條 Node-RED Flow](/images/first-flow.svg)

- **Inject**：主動送出一則測試訊息。
- **Debug**：在右側 Debug 面板顯示收到的內容。
- **Wire**：兩個 Node 的連線，表示資料可以往下一步流動。
- **Deploy**：把現在的 Flow 更新成正在運行的版本。

## 跟著做：Inject → Debug

1. 在左側清單找到 **Inject** Node，拖到工作區。
2. 找到 **Debug** Node，拖到 Inject 右邊。
3. 由 Inject 右側的小圓點拖線到 Debug 左側的小圓點。
4. 按右上角 **Deploy**。
5. 按 Inject Node 左側的小按鈕。
6. 打開右側的 Debug 面板，看看有沒有新訊息。

**預期效果：** 每按一次 Inject，Debug 面板會出現一則訊息。現在資料可能只是時間戳或簡單文字；下一課會看懂其中最重要的部分。

## 再試一次：送出一句指定文字

雙擊 Inject Node，將 payload 類型選為文字，內容改成：

```text
A203 測試資料已送出
```

Deploy 後再按 Inject。比較 Debug 面板和剛才有甚麼不同。

## 易錯位

| ✕ 錯誤 | 為甚麼 | 修正方法 |
| --- | --- | --- |
| 接好線但沒有結果 | 尚未 Deploy | 每次修改後按 Deploy |
| 按了 Inject，但看不到訊息 | Debug Node 的側欄未開啟 | 在右側選 Debug 圖示 |
| Node 旁有藍點 | Flow 有未部署的修改 | 先按 Deploy 再測試 |
| Debug Node 沒有接線 | 資料沒有路徑到 Debug | 檢查 Inject 的輸出是否連到 Debug 的輸入 |

## 你來做

- **基礎題**：完成 Inject → Debug Flow。
- **標準題**：送出一句含有你名字或組別的測試文字。
- **挑戰題**：放兩個不同的 Inject Node，分別送出「正常」和「測試提醒」。

## 本課小結

- Node-RED 用 Node 和 Wire 表示資料處理步驟。
- Inject 可模擬資料來源；Debug 可看見中間結果。
- 修改 Flow 後要 Deploy，正在運行的系統才會更新。

## 離堂前 3 分鐘

1. 如果工作區的 Node 有藍點，代表甚麼？
2. 哪一個 Node 最適合先確認資料是否有進入系統？
