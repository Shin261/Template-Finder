// 模板目錄的搜尋、篩選、排序與收藏處理。
globalThis.TemplateFinderCatalog = (() => {
  "use strict";

  const favoritesKey = 'template-finder.phase-a.favorites.v1';

  function normalize(text) {
    return text.normalize('NFKC').trim().toLowerCase();
  }

  function createTrace() {
    return {
      lookups: [], intersections: [], search: [], sorting: [],
      recordsChecked: 0, keywordComparisons: 0, sortComparisons: 0
    };
  }

  // Map 儲存「精確標籤 → ID 集合」。每個 ID 對應一筆模板物件。
  function addIndexEntry(index, key, id) {
    if (!index.has(key)) index.set(key, new Set());
    index.get(key).add(id);
  }

  function buildCatalogIndex(templates) {
    const byId = new Map();
    const byCategory = new Map();
    const byStyle = new Map();
    for (let i = 0; i < templates.length; i++) {
      const template = templates[i];
      byId.set(template.id, template);
      addIndexEntry(byCategory, template.category, template.id);
      addIndexEntry(byStyle, template.style, template.id);
      if (template.designStyle !== template.style) {
        addIndexEntry(byStyle, template.designStyle, template.id);
      }
    }
    return { byId, byCategory, byStyle, templates };
  }

  function lookupIds(index, key, name, trace) {
    const ids = index.get(key);
    if (trace) trace.lookups.push({ index: name, key, found: Boolean(ids), ids: ids ? [...ids] : [] });
    return ids || new Set();
  }

  // 嘗試較小集合的每個 ID，以 has 檢查它是否也在另一集合。
  function intersectIds(left, right, label, trace) {
    const smaller = left.size <= right.size ? left : right;
    const larger = smaller === left ? right : left;
    const result = new Set();
    for (const id of smaller) {
      if (larger.has(id)) result.add(id);
    }
    if (trace) trace.intersections.push({
      label, left: [...left], right: [...right], result: [...result], checks: smaller.size
    });
    return result;
  }

  function selectCandidates(index, category, style, onlyFavorites, favorites, trace) {
    let ids = null;
    if (category) ids = lookupIds(index.byCategory, category, '用途', trace);
    if (style) {
      const styleIds = lookupIds(index.byStyle, style, '風格', trace);
      ids = ids === null ? styleIds : intersectIds(ids, styleIds, '用途 ∩ 風格', trace);
    }
    if (onlyFavorites) {
      if (trace) trace.lookups.push({ index: '收藏 Set', key: '已收藏', found: true, ids: [...favorites] });
      ids = ids === null ? favorites : intersectIds(ids, favorites, '目前候選 ∩ 收藏', trace);
    }
    if (ids === null) return index.templates;

    const candidates = [];
    for (const id of ids) {
      const template = index.byId.get(id);
      if (template) candidates.push(template);
    }
    return candidates;
  }

  // for 迴圈逐筆掃描，且逐詞做部分文字比對。第一個不符詞即可提早停止。
  function searchTemplates(index, { query = '', category = '', style = '', onlyFavorites = false } = {},
                           favorites = new Set(), trace) {
    const words = normalize(query).split(/\s+/u).filter(Boolean);
    const candidates = selectCandidates(index, category, style, onlyFavorites, favorites, trace);
    const matches = [];
    for (let i = 0; i < candidates.length; i++) {
      const template = candidates[i];
      let matched = true;
      const checkedWords = trace ? [] : null;
      if (words.length) {
        const searchable = normalize([
          template.name, template.category, template.style, template.designStyle,
          template.description, template.subtitle, (template.keywords || []).join(' ')
        ].join(' '));
        for (let j = 0; j < words.length; j++) {
          matched = searchable.includes(words[j]);
          if (trace) {
            trace.keywordComparisons++;
            checkedWords.push({ word: words[j], matched });
          }
          if (!matched) break;
        }
      }
      if (matched) matches.push(template);
      if (trace) {
        trace.recordsChecked++;
        trace.search.push({ id: template.id, name: template.name, words: checkedWords, matched });
      }
    }
    return matches;
  }

  const nameCollator = new Intl.Collator('zh-Hant');

  // 排序值相同時以 ID 升冪。相同 ID 時合併優先取左。
  function compareTemplates(a, b, order) {
    if (order === 'name') return nameCollator.compare(a.name, b.name) || a.id - b.id;
    return b.recommendation - a.recommendation || a.id - b.id;
  }

  function mergeSort(results, order = 'recommended', trace) {
    const sorted = results.slice();
    const buffer = new Array(sorted.length);

    // [left, right) 是半開區間。重複用同一緩衝陣列，避免每層建立子陣列。
    function sortRange(left, right) {
      if (right - left <= 1) return;
      const mid = left + Math.floor((right - left) / 2);
      if (trace) trace.sorting.push({
        type: 'split', left, mid, right,
        leftIds: sorted.slice(left, mid).map(item => item.id),
        rightIds: sorted.slice(mid, right).map(item => item.id)
      });
      sortRange(left, mid);
      sortRange(mid, right);

      let i = left;
      let j = mid;
      let k = left;
      while (i < mid && j < right) {
        if (trace) trace.sortComparisons++;
        if (compareTemplates(sorted[i], sorted[j], order) <= 0) buffer[k++] = sorted[i++];
        else buffer[k++] = sorted[j++];
      }
      while (i < mid) buffer[k++] = sorted[i++];
      while (j < right) buffer[k++] = sorted[j++];
      for (k = left; k < right; k++) sorted[k] = buffer[k];
      if (trace) trace.sorting.push({
        type: 'merge', left, mid, right,
        ids: sorted.slice(left, right).map(item => item.id),
        comparisonsSoFar: trace.sortComparisons
      });
    }

    sortRange(0, sorted.length);
    return sorted;
  }

  function findTemplate(index, id) {
    return index.byId.get(id);
  }

  function readFavorites(storage, validIds) {
    try {
      const ids = JSON.parse(storage.getItem(favoritesKey));
      if (Array.isArray(ids)) return new Set(ids.filter(id => validIds.has(id)));
    } catch {
      // 無法讀取儲存或資料損毀時，先以空收藏繼續使用。
    }
    return new Set();
  }

  function writeFavorites(storage, favorites) {
    try {
      storage.setItem(favoritesKey, JSON.stringify([...favorites]));
      return true;
    } catch {
      return false;
    }
  }

  return {
    favoritesKey, createTrace, buildCatalogIndex, lookupIds, intersectIds, searchTemplates,
    compareTemplates, mergeSort, findTemplate, readFavorites, writeFavorites
  };
})();
