# Template Finder

搜尋、比較並下載 20 套可編輯的 PowerPoint 模板。每套有六頁 16:9 投影片。

## 使用與部署

將靜態 ZIP 解壓後，index.html 位於根目錄，可部署整個解壓資料夾。原始碼 ZIP 的網站在 dist/。

- Netlify Drop 可上傳包含 index.html 的資料夾。
- GitHub Pages 可將 index.html 及同層檔案和子目錄推到公開分支根目錄，再從 Settings → Pages 選擇該分支的 / (root)。
- 網站無須建置。收藏僅存於目前瀏覽器的 localStorage，會依網域區分。推薦順序依編輯權重排列。

## 可編輯簡報

網頁預覽與簡報使用同一套 SVG 版型資料。文字、基本形狀、向量路徑及圖表元件均可個別修改。圖表以可編輯圖形與標籤呈現，調整數值時也能調整圖形尺寸或位置。攝影模板保留可替換的圖片。未內嵌系統字型，顯示效果可能隨字型代用而略有差異。

| 檔案 | 用途 |
| --- | --- |
| dist/index.html、dist/style.css、dist/app.js | 網站介面和互動 |
| dist/data.js、dist/catalog.js | 模板資料及索引、搜尋、排序和收藏 |
| dist/layouts.js、dist/additional-layouts.js | 六頁共同版型資料 |
| tools/build-pptx.py、tools/export-slides.cjs | 產生 20 套可編輯簡報 |
| tools/build-project-deck.py | 產生六頁成果簡報 |
| tools/verify-pptx.py、tests/catalog.test.cjs | 結構、頁數、編輯往返及功能單元測試 |
| ALGORITHMS.md、DEMO.md | 實際演算法說明及現場展示步驟 |

需要重建時，使用 Node.js 和 Python，在 Python 環境安裝 python-pptx、lxml、Pillow、svgpathtools。執行 python tools/build-pptx.py dist 重建模板，執行 python tools/verify-pptx.py dist 核對。執行 node --test tests/catalog.test.cjs 測試核心功能。網站載入預先建好的簡報，可直接提供下載。
