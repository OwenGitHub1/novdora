[English](README.md) · [简体中文](README.zh-CN.md) · **繁體中文** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md)

# Novdora

**私人、離線優先的網址導覽與新分頁工作台。**

把瀏覽器新分頁變成乾淨、快速、資料留在本機的導覽頁面：書籤匯入與遷移、無限層級分組、標籤、離線即時搜尋、一鍵收藏當前網頁、批量開啟、本地小工具，以及可選的雲端同步與多裝置存取。

![Novdora 工作台](https://novdora.uk/lp/media/novdora-app.webp)

> 本儲存庫發布產品說明、各版本瀏覽器擴充功能安裝包，以及開源開發者工具（TypeScript/Python SDK、CLI、MCP、整合範例、OpenAPI）。Novdora 網頁應用與雲同步服務端原始碼保持私有；見 [開發者工具](README.md#open-source-developer-tools)。

## 線上頁面

| 入口 | 網址 |
|---|---|
| Web 應用（新分頁 / 導覽） | https://novdora.uk/ |
| 產品介紹頁 | https://novdora.uk/lp/ |
| 說明文件 | https://novdora.uk/help/ |
| 隱私政策 | https://novdora.uk/privacy/ |
| 退款政策 | https://novdora.uk/refund/ |
| 服務條款 | https://novdora.uk/terms/ |
| 30 秒功能示範 | https://novdora.uk/lp/media/novdora-demo.mp4 |

## 瀏覽器擴充功能下載

最新版本：**v1.2.15** · 所有歷史版本見 [Releases](https://github.com/OwenGitHub1/novdora/releases)

| 瀏覽器 | 推薦安裝 | 離線安裝包（v1.2.15） |
|---|---|---|
| Chrome | [Chrome Web Store](https://chromewebstore.google.com/detail/novdora-%E2%80%94-private-start-p/aahgafdbkfpkcmbgjfpmnlmaomfcapma) | [novdora-chrome-1.2.15.zip](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.15/novdora-chrome-1.2.15.zip) |
| Edge | [下載 Edge 擴充功能包](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.15/novdora-edge-1.2.15.zip) | [novdora-edge-1.2.15.zip](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.15/novdora-edge-1.2.15.zip) |
| Firefox | [下載 Firefox 擴充功能包](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.15/novdora-firefox-1.2.15.zip) | [novdora-firefox-1.2.15.zip](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.15/novdora-firefox-1.2.15.zip) |

> v1.2.9 為 Novdora 品牌更新包（nav-man 更名 Novdora，網站遷移至 novdora.uk）。
> Chrome Web Store 已上架（Novdora — Private Start Page）。若商店審核落後於 GitHub Releases，可使用上表中的 v1.2.15 離線包或 Release 頁面取得最新功能。
> Firefox 已在 AMO 上架（既有條目，名稱仍為 “nav-man — Private Start Page”）：https://addons.mozilla.org/en-US/firefox/addon/nav-man-private-start-page/。Edge Add-ons 商店上架尚未完成，目前請直接使用 GitHub Release 安裝包。

### 安裝離線包

**Chrome / Edge**

1. 下載並解壓對應的 `novdora-chrome-<version>.zip` 或 `novdora-edge-<version>.zip`。
2. 開啟 `chrome://extensions`（Edge 為 `edge://extensions`），開啟「開發者模式 / Developer mode」。
3. 點擊「載入已解壓縮的擴充功能 / Load unpacked」，選擇解壓縮後的目錄。
4. 開一個新分頁，即進入 Novdora 導覽頁。

**Firefox（最低 Firefox 142）**

1. 下載並解壓 `novdora-firefox-<version>.zip`。
2. 開啟 `about:debugging#/runtime/this-firefox`。
3. 點擊「臨時載入附加元件 / Load Temporary Add-on」，選擇解壓縮目錄中的 `manifest.json`。
4. 新分頁即進入 Novdora 導覽頁。臨時載入在 Firefox 重啟後失效；長期使用需等待 AMO 簽章版本（或使用 Firefox Developer Edition / Nightly 關閉簽章強制）。
5. Firefox 包使用 MV3 事件頁（`background.scripts`），最低版本 `142.0`；資料收集聲明見下方「隱私與權限」。

### 版本記錄

完整產物與雜湊值見各自的 GitHub Release。v1.2.8 之前的發布包僅含 Chrome 版本；從 v1.2.8 起同時提供 Chrome / Edge / Firefox 三個平台。

| 版本 | 發布產物 | 主要變化 |
|---|---|---|
| [v1.2.15](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.15) | Chrome / Edge / Firefox | **彈窗與登入修復**：工具列 action popup 固定 360px、改用樹狀分組選擇、儲存後自動關閉；擴充功能登入沿用首頁表單並支援 Google 登入；popup 依瀏覽器語言自動切換並支援 14 種語言。 |
| [v1.2.14](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.14) | Chrome / Edge / Firefox | **小組件會員提示修復**：非會員新增小組件僅在小組件 Tab 內顯示輕量 toast，並修復被設定彈窗遮罩遮擋的問題；不再出現頂部紅色錯誤條。 |
| [v1.2.13](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.13) | Chrome / Edge / Firefox | **AI 供應商擴充**（15+ OpenAI 相容供應商與圖示，BYOK）。**AI 整理與追蹤參數清理免費開放**（不再要求會員）。落地頁/定價文案與實際權益對齊；更新商店截圖。 |
| [v1.2.10](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.10) | Chrome / Edge / Firefox + 桌面與行動 | **Explore 探索頁**：按職業與興趣策劃的連結合集（11 個 persona、344 連結、一鍵收藏）；**內建部落格**（多語言文章）；**原生桌面與行動客戶端**（macOS / Windows / Linux / Android）；**AI 整理與重新命名**（自帶 API key：OpenAI / DeepSeek / Gemini / 自定義）；**工作區小組件與即時天氣**（會員功能）；計算機與本地工具擴充；卡片交錯入場動畫與選單 View Transition 過渡 |
| [v1.2.9](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.9) | Chrome / Edge / Firefox | **Novdora 品牌更新**：nav-man 更名 Novdora，擴充功能與網站遷移至 novdora.uk；Route 設計系統全站套用；首頁 editorial 改版；13 語言介面、訂閱管理與帳號刪除；登入頁重設計與 Turnstile 修復；設定頁改進 |
| [v1.2.8](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.8) | Chrome / Edge / Firefox | 新增 Edge / Firefox 打包與安裝支援；新增 Raindrop HTML/CSV、Pocket CSV、標準 HTML 遷移精靈；標籤系統與 `#標籤` / `tag:` / 精確短語搜尋增強；行動端 PWA `share_target` 與快速新增面板；死鏈偵測新增 archive.org 存檔入口；同步容量實測展示（10MB ≈ 171,800 條書籤）；退款政策、服務條款與首頁真實截圖/示範錄屏 |
| [v1.2.7](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.7) | Chrome | 同步最新前端與會員/同步體驗，商店合規維護 |
| [v1.2.6](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.6) | Chrome | 新增日文、韓文介面，共支援 10 種語言 |
| [v1.2.5](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.5) | Chrome | 會員三款主題包（鎏金 / 絲絨 / 白瓷） |
| [v1.2.4](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.4) | Chrome | 移除 `tabs` 權限，彈窗改用 `activeTab` 僅讀取當前作用中分頁；商店權限合規修復 |
| [v1.2.3](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.3) | Chrome | 權限直接呼叫與合規打包門檻；同步最新介面、工具市場、會員與自動同步 |
| [v1.2.2](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.2) | Chrome | 搜尋未命中本地連結時使用瀏覽器預設搜尋引擎（`chrome.search.query`），不寫死搜尋引擎 |
| [v1.2.1](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.1) | Chrome | 任意網站元資料抓取改為執行期按網站授權（`optional_host_permissions`）；擴充功能登入流程完善 |
| [v1.1.0](https://github.com/OwenGitHub1/novdora/releases/tag/v1.1.0) | Chrome | 新增工具欄彈窗快捷收藏與分頁群組能力 |
| [v1.0.0](https://github.com/OwenGitHub1/novdora/releases/tag/v1.0.0) | Chrome | 第一個公開版本：新分頁導覽工作台、巢狀分組、本機儲存與基礎搜尋 |

## 桌面與行動客戶端

基於 nsh 运行时的原生客户端，與網頁版共用同一儲存、主題與雲同步。

| 平台 | 安裝包 |
|---|---|
| macOS (Apple silicon) | [Novdora-macos-1.2.10.zip](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.10/Novdora-macos-1.2.10.zip) |
| Windows | [Novdora-windows-1.2.10.zip](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.10/Novdora-windows-1.2.10.zip) |
| Linux | [Novdora-linux-1.2.10.tar.gz](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.10/Novdora-linux-1.2.10.tar.gz) |
| Android | [Novdora-android-1.2.10.apk](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.10/Novdora-android-1.2.10.apk) |

## 功能

- **新分頁工作台**：開新分頁直接進入 Novdora，離線可用；支援工作台搜尋、常用連結、分組與最近使用記錄。
- **書籤遷移**：支援 Chrome / Firefox / Edge 匯出的書籤 HTML、Raindrop HTML / CSV、Pocket CSV 與標準 Netscape HTML；自動識別所選來源，保留資料夾階層與標籤，支援合併或獨立根分組匯入。
- **分組與標籤**：無限巢狀分組、拖曳整理、收藏、批量開啟與批量模式；每個連結可新增標籤，卡片直接展示 `#標籤`，工作台可按標籤一鍵篩選。
- **搜尋增強**：離線搜尋標題、網址、分組與標籤；支援 `#標籤`、`tag:標籤`、`tag:"多詞標籤"` 精確過濾與引號精確短語，多條件取交集。
- **一鍵收藏**：點擊工具欄圖示彈出快捷收藏面板，預填當前作用中分頁的標題、網址與圖示，可更新既有收藏；只讀取當前作用中分頁，不列舉其他分頁。
- **行動端儲存**：PWA `share_target` 支援從系統分享選單發送連結到 Novdora；行動端提供底部快速新增面板與懸浮「快速新增」按鈕，支援貼上剪貼簿、分組與標籤。
- **死鏈偵測**：按網域偵測失效連結，結果顯示存活 / 失效 / 未知；每條失效連結可一鍵「在 archive.org 尋找存檔」，在 Wayback Machine 中尋找歷史快照。
- **本地工具**：內建 QR Code 產生器、Base64 編解碼等本地小工具，資料不上傳。
- **Explore 探索頁**：按職業與興趣策劃的連結合集——開發者、設計、AI 探索、遊戲、科研學習、產品運營、寫作創作、數據金融、法律、內容創作、生活娛樂；任意合集一鍵收藏入庫。
- **部落格**：內建多語言部落格——產品筆記與精選連結合集（播客推薦、生物資訊學工具、分割論文彙總）。
- **原生客戶端**：macOS / Windows / Linux / Android 桌面與行動客戶端（nsh 运行时），與網頁版共用同一儲存、主題與雲同步。
- **AI 整理與重新命名**：用自己的 API key（OpenAI、DeepSeek、Gemini 或任意 OpenAI 相容端點）提議分組與清理標題；請求只發往你配置的提供方。
- **主題與語言**：淺色 / 深色 / 跟隨系統，以及會員主題包；介面支援 English、简体中文、繁體中文、Español、Français、Deutsch、Português、Русский、العربية、Tiếng Việt、Bahasa Indonesia、日本語、한국어。
- **雲端同步與備份**：JSON 匯出 / 還原備份、WebDAV 同步；登入後可開啟 Novdora Cloud 同步與最近 10 份雲端歷史版本。
  - 同步容量實測（50,000 條混合書籤樣本，gzip 約 61 B/條）：**10MB ≈ 171,800 條書籤**；免費檔 100KB ≈ 1,677 條書籤。實際可容納數量隨標題、網址、描述與標籤長度浮動。
- **可選會員**：免費核心功能永久可用；會員可解鎖 10MB 雲端同步與歷史版本、資料代理、死鏈偵測、無限線上工具與主題包（Creem 收款，付款完成後自動生效；首次購買 14 天退款，詳見退款政策）。

## 隱私與權限

- **本地優先**：核心資料（書籤、分組、標籤、設定）儲存在目前瀏覽器 / 擴充功能的本地儲存（IndexedDB）中；無廣告、無第三方分析 SDK。
- **可選帳號**：僅當使用者主動登入、開啟雲端同步或設定 WebDAV 時，資料才會傳送到對應服務；可隨時登出、關閉同步、匯出 JSON 或刪除本地資料。
- **擴充功能權限最小化**：
  - `activeTab`：僅點擊工具欄圖示開啟彈窗時讀取當前作用中分頁，用於一鍵收藏；
  - `clipboardRead` / `clipboardWrite`：僅在使用者點擊貼上 / 複製時讀寫剪貼簿；
  - `search`：僅在工作台搜尋未命中本地連結時呼叫瀏覽器預設搜尋引擎，不寫死搜尋引擎、不修改預設搜尋設定；
  - `host_permissions` 僅 `https://auth.owenonline.uk/*`，用於登入、雲端同步與資料代理；
  - 目標網站詳情抓取透過 `optional_host_permissions` 在使用者點擊時按單一網站申請；
  - 不申請 `tabs`、`history`、`bookmarks` 等寬泛權限，無內容指令碼（`content_scripts`）。
- **Firefox 資料收集聲明**（`data_collection_permissions.required`）：
  - `authenticationInfo`：使用者主動登入時透過 `auth.owenonline.uk` 進行 OIDC 登入與權杖驗證所需的帳號識別與權杖；
  - `bookmarksInfo`：僅在使用者主動登入並開啟 Novdora Cloud 同步或 WebDAV 時上傳壓縮後的書籤、分組、標籤與設定狀態；未登入或未同步時僅儲存在本地。
  - 不收集瀏覽歷史、其他分頁、位置或廣告識別碼。

## 意見回饋與支援

- 問題回饋：本儲存庫 [Issues](https://github.com/OwenGitHub1/novdora/issues)
- 聯絡信箱：support@owenonline.uk
- 版權與散佈：本儲存庫的開源開發者工具採用 MIT 授權（見 LICENSE）；Novdora 網頁應用與雲同步服務端原始碼為私有維護。擴充功能安裝包請從本儲存庫 Releases 或官方商店下載。