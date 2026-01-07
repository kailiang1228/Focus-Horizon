# Focus Horizon

極簡風格的專注時鐘應用，旨在提供一個無干擾的讀書與工作環境。
此專案包含兩個版本：**React 現代版** 與 **Native 極簡版**。

![Focus Horizon](https://images.unsplash.com/photo-1495364141860-b0d03eccd065?q=80&w=2076&auto=format&fit=crop)

## ✨ 功能特色

- **數位時鐘**：超大字體顯示時間，搭配日期與星期，清晰易讀。
- **專注目標**：醒目的黃色目標框，時刻提醒當下任務（點擊可編輯）。
- **計時器**：內建碼表功能，支援開始/暫停、重置與單圈（Lap）紀錄，適合計算答題時間。
- **視覺體驗**：
  - 支援 **深色/淺色模式** 切換。
  - 支援 **全螢幕** 模式 (按 `F` 鍵或點擊圖示)。
  - 現代化的毛玻璃 (Glassmorphism) UI 設計。
- **資料保存**：目標設定會自動儲存在瀏覽器中，關閉後重開依然存在。

---

## 🚀 兩個版本

本專案同時保留了兩種實作方式，您可以依據需求選擇：

### 1. Native 極簡版 (推薦單機使用)
完全使用純 HTML / CSS / JavaScript 撰寫，**無需安裝任何環境，檔案極小**。
適合直接放入隨身碟或在任何電腦上即開即用。

*   **Windows**: 點擊 `start_native.bat`
*   **Linux / macOS**: 在終端機執行 `./start_native.sh`

### 2. React 現代版 (開發與擴充)
使用 React + Vite + Tailwind CSS 構建。
適合開發者進行功能擴充或二次開發。

*   **啟動**: 點擊 `start.bat` 或執行 `npm run dev`
*   **需求**: 需安裝 Node.js

---

## 🛠️ 安裝與使用 (Linux / 筆電)

如果您想在 Linux 筆電上使用，只需 Clone 此專案即可：

```bash
# 1. 下載專案
git clone <YOUR_PRIVATE_REPO_URL>
cd P_Time_Web

# 2. 賦予腳本執行權限 (只需一次)
chmod +x start_native.sh

# 3. 啟動 (Native 版)
./start_native.sh
```

## 📝 開發筆記

*   Native 版本位於 `/native_version` 資料夾中。
*   主要邏輯與樣式盡量保持兩個版本一致。

---
*Created for personal focus & productivity.*
