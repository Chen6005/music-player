# 獨處王權 (Sovereign of Solitude) - 沉浸式敘事音樂播放器

這是一個基於 **Svelte** 和 **Vite** 構建的精美概念專輯音樂播放器。本項目講述了一個女孩經歷掙扎、覺醒，最終建立自我邊界並擁抱獨處王權的心靈蛻變之旅。

本播放器完美融合了語音旁白（Podcast 轉場）與音樂歌曲（Suno AI 創作），呈現一場極具電影感的聽覺盛宴。

---

## 🎨 視覺與美學設計

項目採用 **情緒暗黑磨砂玻璃風 (Moody Dark Glassmorphic)** 風格：
* **動態色調變幻**：背景與組件高亮顏色會隨播放曲目所在的成長階段（共四個階段）動態漸變切換。
* **磨砂玻璃卡片**：使用高質感的磨砂玻璃面板，具備細緻的邊框、微光霓虹投影和高流暢度的背景模糊效果。
* **黑膠唱片旋轉**：播放時，中央印有專屬生成封面藝術的黑膠唱片會隨之旋轉。

---

## ⚙️ 核心交互功能

1. **故事電台模式 (Story Mode)**：
   * 默認啟用。切換到新章節時，系統將**先播放 Minimax 語音旁白**，同時屏幕顯示全屏的旁白字幕與電影感黑底，支持隨時點擊“跳過旁白”。
   * 旁白播放完畢（或跳過）後，會自動切換為 **Suno AI 歌曲播放**，並呈現滾動歌詞與曲風參數卡片。
2. **純音樂模式 (Music Mode)**：
   * 可手動切換至純音樂模式，跳過旁白音頻，直接連續播放 20 首音樂歌曲。
3. **無損演示模式 (Demo Simulation Mode)**：
   * 當本地 `public/audio/` 目錄中尚未上傳您的 MP3 音頻文件時，播放器會**自動開啟演示模式**模擬時間流逝。您仍然可以點擊播放、暫停、切歌，並完整體驗所有歌詞滾動、旁白字幕與視覺動畫效果。

---

## 📂 項目目錄結構

```
music-player/
├── public/
│   ├── audio/               # 音頻部署目錄（存放 Minimax 旁白與 Suno 歌曲）
│   │   └── README.md        # 說明如何命名上傳的音頻文件
│   └── album_cover.png      # AI 生成的專屬專輯封面藝術
├── src/
│   ├── components/
│   │   ├── Player.svelte    # 核心唱片旋轉、按鈕與播放引擎
│   │   ├── TrackList.svelte # 右側 20 首歌曲章節分組目錄
│   │   └── Lyrics.svelte    # 歌詞隨進度自動居中滾動與 Suno 提示詞展示
│   ├── data/
│   │   └── tracks.js        # 20 首曲目之提示詞、曲風、旁白文案與歌詞的中央數據
│   ├── App.svelte           # 整體佈局控制與「清河左岸」專屬品牌聲明
│   ├── app.css              # 磨砂玻璃與 4 階段色調漸變設計系統
│   └── main.js
├── package.json
└── vite.config.js
```

---

## 🚀 本地開發指引

請在終端運行以下命令來啟動本地開發服務器：

```bash
# 安裝依賴（已為您完成）
npm install

# 啟動開發服務器
npm run dev
```

啟動後在瀏覽器打開輸出網址（通常為 `http://localhost:5173`）即可預覽。

---

## 🌐 雲端部署 (Vercel)

本項目已與您的 GitHub 倉庫和 Vercel 賬戶關聯：
* **代碼倉庫**：[GitHub - Chen6005/music-player](https://github.com/Chen6005/music-player)
* **線上訪問**：[Vercel Live Deployment](https://music-player-delta-murex.vercel.app)

**CI/CD 流程**：當您在本地修改代碼並 `git push` 到 GitHub 後，Vercel 將自動觸發重新打包構建並實時更新線上網址。
