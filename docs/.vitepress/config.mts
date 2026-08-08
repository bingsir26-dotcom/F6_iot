import { defineConfig } from 'vitepress'

export default defineConfig({
  title: '物聯網流程實驗室',
  description: '高三理科：用 Node-RED 把感測資料變成看得見的即時系統',
  base: '/F6_iot/',
  lang: 'zh-Hant',
  lastUpdated: true,
  vite: { server: { watch: { ignored: ['**/.vitepress/dist/**'] } } },
  themeConfig: {
    logo: '/images/iot-mark.svg',
    siteTitle: '物聯網流程實驗室',
    nav: [
      { text: '課程首頁', link: '/' },
      { text: '第 0 課開始', link: '/unit-0/lesson-00-data-leaves-device' },
      { text: '實驗資源', link: '/resources/' }
    ],
    sidebar: [
      { text: '課程導入', collapsed: false, items: [
        { text: '第 0 課：資料離開裝置後，去了哪裡？', link: '/unit-0/lesson-00-data-leaves-device' }
      ] },
      { text: '單元一：讓資料流動起來', collapsed: false, items: [
        { text: '單元地圖與作品', link: '/unit-1-nodered-flow/' },
        { text: '第 1 課：第一個 Node-RED Flow', link: '/unit-1-nodered-flow/lesson-01-first-flow' },
        { text: '第 2 課：一則資料怎樣在 Flow 中旅行？', link: '/unit-1-nodered-flow/lesson-02-msg-payload' },
        { text: '第 3 課：把感測數字變成有意思的資料', link: '/unit-1-nodered-flow/lesson-03-transform-data' },
        { text: '第 4 課：讓系統按條件作出回應', link: '/unit-1-nodered-flow/lesson-04-switch-rules' },
        { text: '第 5 課：把資料放到即時儀表板', link: '/unit-1-nodered-flow/lesson-05-dashboard' },
        { text: '第 6 課：一條圖表背後有甚麼故事？', link: '/unit-1-nodered-flow/lesson-06-chart-and-reading' },
        { text: '第 7 課：Flow 不如預期時怎樣找問題？', link: '/unit-1-nodered-flow/lesson-07-debug-flow' },
        { text: '第 8 課：完成校園環境監測台', link: '/unit-1-nodered-flow/lesson-08-campus-monitoring-project' }
      ] },
      { text: '實驗資源與作品', collapsed: true, items: [
        { text: '實驗資源', link: '/resources/' },
        { text: '作品交付格式', link: '/projects/' }
      ] }
    ],
    outline: { level: [2, 3], label: '本課內容' },
    search: { provider: 'local' },
    docFooter: { prev: '上一課', next: '下一課' },
    returnToTopLabel: '回到頁首', sidebarMenuLabel: '課程目錄',
    darkModeSwitchLabel: '顯示模式', lightModeSwitchTitle: '切換至淺色模式', darkModeSwitchTitle: '切換至深色模式',
    lastUpdated: { text: '更新日期' }
  }
})
