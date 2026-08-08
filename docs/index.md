---
layout: home
hero:
  name: 物聯網流程實驗室
  text: 讓裝置的資料，變成看得懂的即時訊息
  tagline: 使用 Node-RED 連接資料、設定規則、建立儀表板；你會完成一個能顯示環境狀態、提出提醒並留下測試紀錄的物聯網系統。
  actions:
    - theme: brand
      text: 從第 0 課開始
      link: /unit-0/lesson-00-data-leaves-device
    - theme: alt
      text: 看單元一作品
      link: /unit-1-nodered-flow/
---

<div class="flow-panel">
  <div class="flow-panel__top"><span>NODE-RED / FLOW MONITOR</span><span>STATUS: ONLINE</span></div>
  <div class="flow-panel__body">
    <div><small>01 / RECEIVE</small><strong><i class="flow-panel__dot blue"></i>收到感測資料</strong></div>
    <div><small>02 / TRANSFORM</small><strong><i class="flow-panel__dot"></i>整理單位與名稱</strong></div>
    <div><small>03 / DECIDE</small><strong><i class="flow-panel__dot red"></i>按規則判斷</strong></div>
    <div><small>04 / DISPLAY</small><strong><i class="flow-panel__dot blue"></i>更新儀表板</strong></div>
  </div>
</div>

## 這個課程在做甚麼？

F5 你讓 Arduino 控制燈號；F6 則把視角拉遠：**一個裝置收集到的資料，怎樣走到網頁、儀表板或其他系統，最後幫人作出判斷？**

| 你會做的事 | 你會留下的成果 |
| --- | --- |
| 用 Node-RED 拖拉節點，連接一條資料流程 | 可運行的 Flow |
| 整理溫度、濕度等模擬感測資料 | 清楚、有單位的訊息 |
| 按數值設定提醒規則 | 可解釋的判斷條件 |
| 建立即時網頁儀表板 | 校園環境監測台 |

## 單元一：讓資料流動起來

第一單元先不急著接真實感測器。我們使用**模擬環境資料**，把重點放在 Node-RED 的流程思維：資料從哪裡來、經過甚麼整理、何時需要提醒、最後怎樣給人看。

[查看單元地圖與作品要求 →](/unit-1-nodered-flow/)

::: tip 上課投影
需要較大的閱讀版面時，按右上角 **隱藏導覽**；按 **Esc 返回**。
:::
