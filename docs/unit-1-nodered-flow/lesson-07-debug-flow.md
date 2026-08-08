# 第 7 課：Flow 不如預期時怎樣找問題？

## 今課可以做到甚麼？

- 用 Debug Node 逐段檢查資料在 Flow 中的位置。
- 分辨輸入、整理、規則和顯示四個位置可能出現的問題。
- 寫出一條可讓同學重現的除錯紀錄。

## 開始前：想一想

儀表板沒有更新時，問題可能在 Inject、Function、Switch、Dashboard Node 或根本未 Deploy。若直接刪掉所有 Node 重做，通常不會更快。

好的除錯不是猜，而是問：**最後一次看到正確資料，是在哪一個 Node 後面？**

## 新概念：把 Flow 切成可驗證的小段

![Node-RED Flow 除錯順序](/images/flow-debug-check.svg)

建議順序：

1. **輸入**：Inject 是否真的送出預期數字？
2. **整理**：Function 後是否有 `location`、`value`、`unit`？
3. **規則**：Switch 的兩條輸出是否走到正確狀態？
4. **顯示**：Dashboard Node 收到的是數字還是完整物件？

每次只在一個關鍵 Node 後接 Debug，找到問題後再移除不需要的 Debug Node，讓 Flow 保持清楚。

## 跟著做：找出不會提醒的原因

假設 Inject 送出 `31.8`，但狀態仍顯示正常。

1. 在 Function 後加 Debug，確認 `msg.payload.value` 是否為數字 `31.8`。
2. 在 Switch 第一條輸出後加 Debug，確認資料有沒有走到「大於 30」的路徑。
3. 檢查 Switch 比較的 Property 是否為 `msg.payload.value`。
4. 檢查狀態 Node 是否真的收到 `需要注意`。

**預期效果：** 你不必猜哪一個 Node 出錯，而是用訊息位置逐步縮小範圍。

## 再試一次：故意製造一個小錯誤

把 Switch 的 Property 暫時改成：

```text
msg.payload.temperature
```

而資料實際欄位仍是 `value`。測試後，利用 Debug 說明為甚麼條件不會成立，再改回正確欄位。

## 易錯位

| ✕ 錯誤 | 為甚麼 | 修正方法 |
| --- | --- | --- |
| 只看最後儀表板 | 不知道問題在哪一步出現 | 在關鍵節點後分段加 Debug |
| 一次改多個 Node | 無法知道哪一項修正有效 | 一次只改一件事，再測試 |
| Debug 顯示物件卻只看第一行 | 看不到真正欄位 | 展開訊息查看 payload 內容 |
| 忘記 Deploy | 測試的是舊版本 | 修改後看藍點，按 Deploy |

## 你來做

- **基礎題**：在 Inject、Function、Switch 後各測試一次資料。
- **標準題**：故意把一個欄位名稱改錯，再用 Debug 找出它。
- **挑戰題**：寫一條包含「現象、檢查、修正、結果」的除錯紀錄。

## 本課小結

- Debug Node 是查看資料是否正確流動的工具。
- 除錯要由最後看到正確資料的位置，逐步往後檢查。
- 一次只改一件事，才知道修正是否真的有效。

## 離堂前 3 分鐘

1. Dashboard 沒更新時，為甚麼先看 Function 後的 Debug？
2. 哪一個動作最容易讓你以為修正了，但其實仍在測試舊版？
