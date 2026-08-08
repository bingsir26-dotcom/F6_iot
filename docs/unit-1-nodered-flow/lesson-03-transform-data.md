# 第 3 課：把感測數字變成有意思的資料

## 今課可以做到甚麼？

- 將單一讀數整理成包含地點、數值和單位的資料。
- 使用 Change 或 Function Node 改變 `msg.payload`。
- 解釋為甚麼原始數字不適合直接交給儀表板。

## 開始前：想一想

「31」可以是 31°C、31%、31 人或 31 分鐘。即使系統可以處理數字，讀者也不應靠猜來理解資料。

要讓後面的圖表和提醒規則可靠，資料應該在進入系統早期就整理好。

## 新概念：由數字變成資料物件

![資料整理前後](/images/data-transform.svg)

原本：

```text
msg.payload = 31.8
```

整理後：

```json
{
  "location": "A203",
  "value": 31.8,
  "unit": "°C"
}
```

這樣之後的 Node 不用猜 `31.8` 是甚麼，也可以分別取用 `value`、`location` 和 `unit`。

## 跟著做：用 Function Node 整理資料

接在 Inject 後加入一個 **Function** Node，輸入：

```javascript
const reading = Number(msg.payload);

msg.payload = {
  location: "A203",
  value: reading,
  unit: "°C"
};

return msg;
```

再接到 Debug Node，Deploy 後按 Inject。

**預期效果：** Debug 不再只顯示一個數字，而是可以展開看到 location、value、unit 三個欄位。

逐行看：

- `Number(...)`：確保讀數會被當成數字。
- `msg.payload = { ... }`：把主要內容換成一組有名稱的資料。
- `return msg;`：把整理後的資料交給下一個 Node。

## 再試一次：只改地點

只把：

```javascript
location: "A203"
```

改成：

```javascript
location: "圖書館閱讀區"
```

讀數和程式結構不變，但系統已能表示另一個位置。

## 易錯位

| ✕ 錯誤 | 為甚麼 | 修正方法 |
| --- | --- | --- |
| 忘記 `return msg;` | 下一個 Node 收不到資料 | Function 最後交回 msg |
| 寫成 `Number(msg)` | msg 是整個資料包，不是讀數 | 讀取 `msg.payload` |
| `value` 放成文字 | 比較大小時可能出問題 | 使用 `Number(msg.payload)` |
| 直接把所有資料寫在儀表板 Node | 資料邏輯散在畫面設定中 | 先在 Flow 中整理，再交給顯示 Node |

## 你來做

- **基礎題**：把一個溫度數字整理成 location、value、unit。
- **標準題**：增加 `sensor: "room-temp-01"` 欄位。
- **挑戰題**：改成濕度資料，想一想 unit 應寫甚麼。

## 本課小結

- 原始數字需要加上情境，才是可讀的資料。
- `msg.payload` 可以由一個數字變成有多個欄位的物件。
- Function Node 的輸出要 `return msg;` 才會往下一步走。

## 離堂前 3 分鐘

1. 為甚麼 `31.8` 本身未必足夠讓人理解？
2. Function Node 最後的 `return msg;` 有甚麼作用？
