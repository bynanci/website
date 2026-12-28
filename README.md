# Nan Chun — bynanci

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/night.jpg">
  <img src="docs/day.jpg" width="100%" alt="Nan Chun 的首頁，宣紙上的黑貓看著列車穿過台北河岸。">
</picture>

我在台北設計介面，也寫前端。這個網站收錄我的眼動研究、工作經歷、四個開源作品和三篇文章。點選河景，就能看一列火車用 36 格穿過台北，選一格存成明信片。按下「試墨」，還能在宣紙上寫幾筆。

網站以 [Eleventy](https://www.11ty.dev/) 產生 16 個靜態頁面。英文首頁在 `/`，繁體中文在 `/zh/`，作品和文章都有對應的兩種語言。字型、紙紋、圖示與插畫皆隨站提供，無需資料庫、API 金鑰或第三方追蹤服務。

## 快速開始

建議使用 Node.js 24。從 GitHub 取得專案後，在專案根目錄執行下列指令。

```sh
npm ci
npm run dev
```

開啟 [繁體中文首頁](http://localhost:3000/zh/) 或 [English home](http://localhost:3000/)。編輯範本、內容或樣式後，Eleventy 會更新瀏覽器畫面。若 3000 埠已被占用，請以終端機印出的網址為準。

| 指令 | 用途 | 產物 |
| --- | --- | --- |
| `npm run dev` | 本機開發與即時預覽 | `http://localhost:3000/` |
| `npm run build` | 建置靜態網站與多頁離線版 | `dist/`、`dist/bynanci-website.zip` |
| `npm run build:preview` | 完成一般建置，再額外產生可攜式互動預覽 | `preview/Nan-Chun-Preview.html` |
| `npm test` | 完整建置後執行 Playwright 與 axe 檢查 | 需要 Python 3 與 Chromium，詳見[測試](#測試) |

想直接體驗互動時，請用支援 JavaScript 的瀏覽器開啟單檔預覽。它以繁中首頁開場，切換語言、閱讀文章、試墨、播放底片及匯出 PNG 都不必連線。另開 GitHub、LinkedIn 與館藏等外部連結時才需要網路。

## 設計筆記

首頁以「你第一眼看見了什麼？」帶出眼動研究與介面設計的關係。河岸上的貓看著列車過橋，到了頁尾，牠在筆電旁打盹。姓名旁的 NC 朱印也用在文章落款。

| 設計元素 | 編輯原則 |
| --- | --- |
| 光影 | 河面保留紙色，遠山用薄墨，濃墨留給右岸的貓和松樹。入夜後，列車的暖光落在深藍的水面上 |
| 留白 | 首頁最寬 48rem，桌面小標放在左欄，窄螢幕移至段落上方。中文文章最寬 36.5rem，約可排 31 個全形字。英文文章最寬 39.5rem |
| 字距 | 繁中內文以 `--script-space` 設為 0.04em，文章行高為字級的兩倍。英文使用 Newsreader 的字距與斜體，日期和版本號使用 Inter 的等寬數字 |
| 欄位 | 工作與作品依各自可用的欄寬換行。窄螢幕將作品說明置於下一行，讓出標題右側的版本與試玩按鈕 |
| 配色 | 用宣紙色 `#e7dfce` 調出淺紙底 `#f8f6ef`，內文用 `#3c3a35`，註記用 `#676255`。夜景用 `#1b2632` 和燈色 `#c7a86b` |
| 紙面 | 以中國生宣為參考生成暖白紙紋，保留細橫簾紋與雲絮狀纖維。日間覆以淡色，夜間反轉紙紋明暗，再染上靛青 |
| 墨暈 | 依紙紋明暗和不同尺度的隨機紋理模擬吸墨差異。按下時先落濃墨，較薄的墨色沿不規則邊緣慢慢滲開 |

配色取自 [bynanci/atelier](https://github.com/bynanci/atelier) 的 Mode B 設計流程與 `query_canon.py --format css`，依 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 調整。作品頁提供「紙與墨」及「夜河」兩組可複製的 CSS 色票。以下兩幅館藏作品提供留白和用色的參考。本站的河景、頁尾小貓和圖示為另行生成的插畫，未使用館藏圖檔。

- 倪瓚（1301–1374），[《容膝齋圖》](https://digitalarchive.npm.gov.tw/Collection/Detail/610?dep=P)，1372 年，臺北國立故宮博物院。
- James McNeill Whistler（1834–1903），[Nocturne: Blue and Gold – Old Battersea Bridge](https://www.tate.org.uk/art/artworks/whistler-nocturne-blue-and-gold-old-battersea-bridge-n01959)，約 1872–1875 年，倫敦泰特美術館，N01959。

## 編輯網站

| 路徑 | 用途 |
| --- | --- |
| `src/_data/pages.js` | 作品、文章、日期、版本和雙語文案。每個 `t(英文, 繁中)` 對應同一段內容 |
| `src/_data/studies.js` | Atelier 的兩組色票、CSS 匯出與館藏出處 |
| `src/pages.njk` | 頁面架構、信箱、GitHub 帳號、語言切換與 SEO 欄位 |
| `src/_includes/home.njk` | 雙語自介、研究連結、作品索引、LinkedIn 與聯絡方式 |
| `src/_includes/background.njk` | 工作經歷、學歷、職務說明、研究與論文。兩種語言的內容並列，年月使用 `period` 產生的 `time` 標籤 |
| `src/_includes/demo.njk` | 四個作品的互動示範 |
| `src/_includes/scene.njk`、`src/assets/film.js` | 36 格台北夜景的 SVG、播放控制與明信片輸出 |
| `src/_includes/ink.njk`、`src/assets/ink.js` | 宣紙試墨的畫紙、墨色、觸控筆跡與 PNG 輸出 |
| `src/assets/paper.webp` | 仿生宣的生成式紋理。首頁、內頁、試墨和明信片共用這張底圖 |
| `src/assets/river.webp`、`tools.webp`、`desk.webp` | 首頁河景、四個作品的圖示及頁尾的貓 |
| `src/assets/site.css`、`site.js` | 字型、排版、顏色與頁面互動 |
| `eleventy.config.js` | 輸出設定、字型與下載檔清單 |
| `scripts/build-preview.js` | 讀取已建置的頁面與離線 ZIP，把圖片、字型、互動和授權文字封裝成單一 HTML |

## 互動方式

- **眼動研究**　首頁自介中的連結會展開碩士研究與論文。可用 `/zh/#research` 和 `/#research` 直接開啟。
- **日夜切換**　點選頁首的月亮或太陽。瀏覽器允許時，`localStorage` 會保存日夜偏好，`sessionStorage` 則記住這個分頁展開的經歷、作品和試玩步驟。停用儲存空間也能操作。
- **紙上的墨暈**　滑鼠掠過河面或點按頁面留白，會留下逐漸消散的墨跡。行動裝置捲動時不會沿途落墨。
- **宣紙試墨**　按河景右下角的「試墨」。輕觸會落下一滴墨，拖曳可以寫畫。支援濃墨、淡墨、朱砂、筆壓、逐筆復原及清空。用鍵盤時，按 Tab 進入畫紙，方向鍵移動筆尖，Shift 搭配方向鍵可微調，空白鍵落墨。
- **儲存畫作**　畫紙保留在目前頁面的記憶體中。關閉試墨後再打開仍看得到筆跡。換頁或重新整理前，請先按「儲存」下載 1200 × 960 的 PNG。筆跡不會上傳。
- **台北，36 格**　點河景開啟底片。點畫面可暫停或繼續播放，左右拖動畫面或滑桿可選格。滑桿支援方向鍵與空白鍵。選好影格後可儲存 1600 × 960 的明信片，附台北當日日期、格號與 NC 印記。
- **作品**　按作品旁的「試玩」就能在首頁操作示範。名稱連向作品全文。可用方向鍵、Home 和 End 切換示範步驟。試玩區內按 Esc 即可收起。
- **接續閱讀**　作品與文章頁尾左側的連結可回到首頁對應的項目，右側可接續閱讀同類別的下一篇。兩者在一般網站與多頁離線版都能在關閉 JavaScript 時使用。

兩個對話框都能用 Esc 關閉。系統偏好減少動態效果時，頁面停用背景墨暈，試墨直接顯示完成的筆跡，底片停在第一格，直到訪客按下播放。

首頁的任職與學位紀錄可以點選整列或使用 Enter、空白鍵展開。這些段落使用原生 `details` 與 `summary`，關閉 JavaScript 也能閱讀。收合的文字也會出現在公開 HTML 和離線下載檔中，編輯時請只放可公開的內容。

## 測試

```sh
npm test
```

測試會重新建置並使用 Python 3 在 4173 埠暫時提供靜態檔案。Playwright 預設使用雲端的 `/usr/bin/chromium`。若其他電腦沒有這個執行檔，可以指定 `CHROMIUM_PATH`，或使用 `npx playwright install chromium` 安裝相容的瀏覽器。

測試涵蓋雙語導覽、日夜模式、手機滑筆與選格、鍵盤、減少動態效果、墨暈擴散與復原、PNG 匯出、信箱複製、作品試玩、無腳本閱讀、研究段落直接連結、響應式排版、按鈕間距及 axe 自動無障礙檢查。另有測試僅提供單一 HTML，檢查所有語言版本、插圖載入與 ZIP 下載內容是否完整。

## 建置和交付

[繁中網站](https://bynanci.github.io/website/zh/) · [English](https://bynanci.github.io/website/) · [查看發佈紀錄](https://github.com/bynanci/website/actions/workflows/pages.yml)

[Publish website](.github/workflows/pages.yml) 在推送或合併至 `main` 時執行。它使用 `.nvmrc` 指定的 Node.js 版本及鎖定檔安裝套件，在乾淨的環境建置並執行瀏覽器測試。只有測試通過，且該提交仍是 `main` 最新版本時，才會用 `dist/` 的內容更新 `gh-pages`，保留該分支的提交歷史並移除過期頁面。

GitHub Pages 的來源設為 **Deploy from a branch → gh-pages → / (root)**。工作流程會主動要求 Pages 建置，並核對發佈版本。若要重試，到 **Actions → Publish website → Run workflow** 選擇 `main`。請在 `main` 編輯網站，直接修改 `gh-pages` 的內容會在下次發佈時被取代。

執行 `npm run build`，將 `dist/` 目錄內的檔案交給靜態網站主機。連結使用相對路徑，可放在網域根目錄或子目錄。若在開發期間刪除或更名頁面，請使用全新的輸出目錄建置，避免上傳舊檔。

首頁的 Source 連結提供 `dist/bynanci-website.zip`。解壓縮後以瀏覽器開啟 `index.html` 即可閱讀。這份 ZIP 僅包含公開的 HTML、CSS、JavaScript、SVG、WebP 和字型授權檔。離線版會將四個字型嵌入 CSS，將匯出畫作用的紙紋與印章嵌入中英文首頁，並把頁面連結改為明確的 `index.html` 路徑。若要繼續編輯 Eleventy 範本，請使用這個儲存庫的原始檔。`dist/` 與 `preview/` 都是建置產物，不納入 Git 版本控制。

英文使用 Fontsource 的 Newsreader 與 Inter。繁中使用 [Noto Serif TC](https://github.com/google/fonts/tree/main/ofl/notoseriftc) 的 475 字重子集，存放於 `src/assets/serif-tc.woff2`。新字若不在子集中，瀏覽器會使用系統字型。三套字型均採用 SIL Open Font License 1.1，授權檔會一起輸出到 `assets/`。

### 新增繁體中文字

一般建置使用已提交的字型，不需另外安裝工具。新增中文內容後，若想讓新字也使用同一套字型，可從上方 Google Fonts 連結取得 `NotoSerifTC[wght].ttf`，並在 Python 虛擬環境中執行下列指令。

```sh
python3 -m pip install 'fonttools[woff]==4.61.1' 'brotli==1.2.1'
python3 scripts/subset-tc.py '/path/to/NotoSerifTC[wght].ttf'
npm test
```

[字型腳本](scripts/subset-tc.py) 會讀取 `src/` 下的範本與 JavaScript，補入日期用字，再檢查每個字元都有對應字形。請將生成的 `src/assets/serif-tc.woff2` 和文案一起提交，完整的原始字型可留在專案外。

## Codex 雲端開發

使用 `bynanci/website` 的 `main` 分支與既有工作目錄 `/workspace/website`。首次安裝或鎖定檔改變後，執行以下指令。若本站的開發伺服器已啟動，可沿用原有程序。

```sh
cd /workspace/website
sh cloud/install.sh
npm run dev
```

[cloud/install.sh](cloud/install.sh) 會透過 npm 鎖定檔安裝開發套件、沿用雲端快取並建置網站。[cloud/start.md](cloud/start.md) 說明如何確認服務埠、啟動開發伺服器與檢查雙語頁面。兩份檔案分別對應雲端環境的 `install_script` 和 `start_skill`，推送 Git 變更不會自動套用雲端設定或發布網站。
