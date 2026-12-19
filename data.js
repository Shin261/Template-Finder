// 原有 20 筆模板。description 是可搜尋的描述與關鍵字，layout 指向六頁預覽定義。
globalThis.TemplateFinderData = (() => {
  const categories = ['教學簡報', '課堂報告', '學術報告', '商業提案'];
  const styles = ['簡約', '正式', '活潑', '專業', '極簡學術', '深色科技', '手帳紙感', '創意幾何', '質感攝影', '活潑插畫'];
  const slides = ['封面', '目錄', '內容頁', '圖像頁', '圖表頁', '結論'];
  // recommendation 是固定的編輯排序權重。
  const rows = [
    [1, '極簡學術｜閱讀介面研究', '學術報告', '簡約', 96, '極簡學術', 'Minimalist Academic', '閱讀介面、研究問題、原型與評量', 'academic'],
    [3, '深色科技｜夜間訊號', '商業提案', '專業', 91, '深色科技', 'Dark Technology', '系統架構、感測資料與異常監測', 'tech'],
    [4, '手帳紙感｜午後聲音採集', '課堂報告', '簡約', 89, '手帳紙感', 'Scrapbook', '田野筆記、校園聲音地圖與觀察', 'scrap'],
    [6, '創意幾何｜轉角識別提案', '商業提案', '正式', 87, '創意幾何', 'Creative Geometric', '品牌策略、展覽識別與導視系統', 'geo'],
    [7, '質感攝影｜光的停留', '課堂報告', '簡約', 85, '質感攝影', 'Editorial Photography', '建築攝影、自然光與空間閱讀', 'editorial'],
    [8, '活潑插畫｜風從哪裡來？', '教學簡報', '活潑', 83, '活潑插畫', 'Playful Illustration', '教學、自然科、風向與課堂活動', 'play']
  ];
  rows.push(
    [2, '科學研究｜植物的光反應', '學術報告', '正式', 94, '科學研究', 'Scientific Research', '生長、光照、控制實驗、方法', 'science'],
    [5, '企業顧問｜街區服務策略', '商業提案', '專業', 90, '企業顧問', 'Corporate Consulting', '市場分析、優先順序、KPI', 'consult'],
    [9, '數據視覺化｜閱讀服務看板', '商業提案', '專業', 92, '數據視覺化', 'Data Visualization', '漏斗、轉換率、留存、KPI', 'data'],
    [10, '自然有機｜陽台微棲地', '課堂報告', '簡約', 82, '自然有機', 'Organic Nature', '植物、微棲地、永續、觀察', 'nature'],
    [11, '瑞士平面設計｜城市步行網格', '課堂報告', '正式', 81, '瑞士平面設計', 'Swiss Graphic Design', '網格、路網、城市步行', 'swiss'],
    [12, '復古雜誌｜深夜食堂編輯部', '課堂報告', '活潑', 80, '復古雜誌', 'Vintage Editorial', '地方飲食、人物訪談、編輯', 'vintage'],
    [13, '日系簡約｜雨後觀察', '課堂報告', '簡約', 84, '日系簡約', 'Japanese Minimalism', '雨水、田野觀察、日常', 'japan'],
    [14, '現代品牌｜日常補給', '商業提案', '專業', 88, '現代品牌', 'Modern Branding', '品牌定位、包裝、消費者', 'brand'],
    [15, '黑白編輯｜版面與節奏', '課堂報告', '正式', 79, '黑白編輯', 'Monochrome Editorial', '閱讀、排版、留白、對比', 'mono'],
    [16, '教學教材｜分數的大小', '教學簡報', '活潑', 86, '教學教材', 'Educational', '教學、數學、分數、課堂活動', 'edu'],
    [17, '心理學研究｜切換任務的代價', '學術報告', '正式', 86, '心理學研究', 'Psychology Research', '認知、切換、反應時間、實驗', 'psych'],
    [18, '產品發表｜折線工作燈', '商業提案', '專業', 93, '產品發表', 'Product Launch', '產品、燈具、使用情境、規格', 'product'],
    [19, '創業提案｜共用修理站', '商業提案', '專業', 85, '創業提案', 'Startup Pitch Deck', '創業、市場、營運、募資', 'startup'],
    [20, '個人作品集｜觸感索引', '課堂報告', '簡約', 78, '個人作品集', 'Portfolio', '作品集、裝幀、材質、設計理念', 'portfolio']
  );
  for (const row of rows) {
    if (!styles.includes(row[5])) styles.push(row[5]);
  }
  const templates = rows.map(([id, name, category, style, recommendation, designStyle, subtitle, description, layout]) => ({
    id, name, category, style, recommendation, designStyle, subtitle, description, keywords: description.split("、"), layout, pages: slides.length
  }));
  return { categories, styles, slides, templates };
})();
