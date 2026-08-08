# 實驗資源

## 本單元會用到的工具

- **Node-RED Editor**：建立、連接、部署資料 Flow 的工作區。
- **Debug sidebar**：查看每個節點正在傳遞甚麼資料。
- **課堂指定 dashboard 節點**：把資料轉成數字卡、狀態、儀表和圖表。

## 本單元重要名詞

| 名詞 | 本課先怎樣理解 |
| --- | --- |
| Node | 一個處理步驟，例如輸入資料、改文字、比較條件或顯示結果 |
| Flow | 多個 Node 連成的資料處理路徑 |
| Wire | Node 之間的連線，表示資料可以往下一步走 |
| Deploy | 把目前編輯器中的 Flow 更新到正在運行的系統 |
| `msg` | 一則在 Flow 中旅行的訊息／資料包 |
| `msg.payload` | 這則訊息最主要的內容，例如一個溫度數字 |
| Debug | 把中間資料顯示出來，方便檢查 |

## 交付前檢查

![Flow 除錯檢查](/images/flow-debug-check.svg)

1. 是否按過 **Deploy**，而不是只完成了拖拉和接線？
2. Debug 是否看見預期的 `msg.payload`？
3. 數值是否有單位，例如 `°C` 或 `%`？
4. 判斷門檻是否能用一句完整說話解釋？
5. 儀表板的標題是否讓讀者知道地點和資料意思？
6. 是否清楚註明這是課堂模擬資料？

## 延伸閱讀

- [Node-RED 官方入門文件](https://nodered.org/docs/getting-started/)
- [Node-RED 節點概念](https://nodered.org/docs/user-guide/nodes)

## 可匯入的核心 Flow 範例

<a href="/F6_iot/downloads/campus-monitoring-core-flow.json" download>下載「校園環境監測台」核心 Flow</a>

這份範例只使用 Node-RED 的核心 Node：Inject、Function、Switch 與 Debug。它可用作第 1 至第 4 課的起點：匯入後先觀察兩個 Inject 測試讀數，再查看資料如何被整理和分流。Dashboard 部分留給第 5 課後按教師課堂環境的 dashboard 節點加入。

匯入方式：在 Node-RED 選單按 **Import**，選擇這個 `.json` 檔，匯入後按 **Deploy**。
