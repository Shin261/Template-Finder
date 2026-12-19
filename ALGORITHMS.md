# 網站實際使用的演算法

data.js 使用物件陣列保存 ID、名稱、用途、風格、關鍵字、編輯權重、頁數及版型鍵。預覽和下載使用相同的模板 ID。PPTX 生成程式讀取 layouts.js 產生的各頁 SVG，再轉成可編輯的 PowerPoint 文字與圖形。

| 功能 | 實作 | 複雜度 |
| --- | --- | --- |
| 建立索引 | buildCatalogIndex 建立用途、風格到 ID Set 的 Map，以及 ID 到模板物件的 Map | 固定每套標籤數時，平均 O(n) 時間與空間 |
| 組合篩選 | selectCandidates 查 Map，intersectIds 迭代較小的 Set 取交集 | 平均模型下交集 O(s) 時間，s 為較小集合大小，結果占 O(r) |
| 關鍵字搜尋 | searchTemplates 正規化輸入、拆詞並逐筆逐詞以 includes 檢查名稱、用途、風格及關鍵字，所有詞都須命中 | 固定字串比較成本時 O(c)，c 為候選數，另用 O(m) 存放 m 筆命中結果 |
| 排序 | mergeSort 遞迴切半，再以相同緩衝陣列合併。推薦順序使用編輯權重，名稱使用 zh-Hant 比對。同值依 ID | 固定比較成本下 Θ(m log m) 時間、O(m) 工作空間 |
| 收藏 | Set 管理 ID，localStorage 以 JSON 保存，讀取時剔除已不存在的 ID | 平均成員操作 O(1)，儲存及讀取 f 筆收藏為 O(f) |
| 預覽及下載 | findTemplate 由 ID Map 查到記錄，showSlides 以版型鍵及頁索引產生 SVG，下載連結由 ID 產生 | 雜湊模型下查 ID 與頁面索引平均 O(1)，繪製另計 SVG 輸出大小 |

Map 和 Set 使用 JavaScript 的原生容器。複雜度以常見雜湊實作為前提。網站先查索引和交集，再逐詞搜尋，最後合併排序。模板下載直接讀取公開靜態檔案。
