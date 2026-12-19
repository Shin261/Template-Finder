(() => {
  "use strict";

  const { categories, styles, slides, templates } = globalThis.TemplateFinderData;
  const { favoritesKey, findTemplate, readFavorites, searchTemplates, mergeSort, buildCatalogIndex, writeFavorites } = globalThis.TemplateFinderCatalog;

  const byId = id => document.getElementById(id);
  const controls = {
    query: byId('query'), category: byId('category'), style: byId('style'), order: byId('order')
  };
  const dialog = byId('preview');
  const catalogIndex = buildCatalogIndex(templates);
  const validIds = new Set(catalogIndex.byId.keys());
  let storage;
  try { storage = window.localStorage; } catch { /* 收藏仍可暫存在記憶體。 */ }
  let favorites = readFavorites(storage, validIds);
  let view = 'browse';
  let criteria = { query: '', category: '', style: '', order: 'recommended' };
  let activeTemplate;
  let slideIndex = 0;
  let opener;

  function element(tag, text, className) {
    const node = document.createElement(tag);
    node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function button(text, action) {
    const node = element('button', text);
    node.type = 'button';
    node.addEventListener('click', action);
    return node;
  }

  // 將搜尋條件寫在網址片段，重新整理或上一頁時可恢復。
  function readRoute() {
    const [path, search] = location.hash.slice(1).split('?');
    const params = new URLSearchParams(search);
    // Sites 登入後可能只保留路徑，無片段時直接開完整目錄。
    view = path === 'saved' || path === 'home' ? path : 'browse';
    const category = params.get('category');
    const style = params.get('style');
    criteria = {
      query: (params.get('q') ?? '').slice(0, 120).trim(),
      category: categories.includes(category) ? category : '',
      style: styles.includes(style) ? style : '',
      order: params.get('order') === 'name' ? 'name' : 'recommended'
    };
  }

  function navigate(path, changes = {}) {
    const next = { ...criteria, ...changes };
    const params = new URLSearchParams();
    if (next.query.trim()) params.set('q', next.query.trim());
    if (next.category) params.set('category', next.category);
    if (next.style) params.set('style', next.style);
    if (next.order !== 'recommended') params.set('order', next.order);
    const hash = '#' + path + (params.size ? '?' + params : '');
    if (hash !== location.hash) {
      // 檔案網址以原生片段導覽更新，避開 file:// 的 History API 限制。
      if (location.protocol === 'file:') {
        location.hash = hash;
        return;
      }
      history.pushState(null, '', hash);
    }
    syncRoute();
  }

  function syncRoute() {
    if (dialog.open) dialog.close();
    readRoute();
    for (const key of Object.keys(controls)) controls[key].value = criteria[key];
    render();
  }

  // 卡片與對話框呼叫同一渲染函式，封面內容完全一致。
  function showSlides(template, index) {
    const frame = element('div', '', 'deck-slide');
    frame.innerHTML = globalThis.TemplateFinderLayouts.render(template, index);
    return frame;
  }

  function updateFavoriteButton(node, template) {
    const saved = favorites.has(template.id);
    node.textContent = saved ? '♥ 已收藏' : '♡ 收藏';
    node.setAttribute('aria-pressed', String(saved));
    node.setAttribute('aria-label', '收藏 ' + template.name);
  }

  // Set 管理現在的收藏，localStorage 負責跨重新整理保存。
  function toggleFavorite(template, source) {
    if (favorites.has(template.id)) favorites.delete(template.id);
    else favorites.add(template.id);
    const persisted = writeFavorites(storage, favorites);
    byId('announcement').textContent = persisted ? '' : '瀏覽器無法儲存收藏，本次開啟期間仍可使用。';
    if (view === 'saved' && !favorites.has(template.id)) {
      render();
      if (!dialog.open) byId('library-title').focus();
    } else {
      const cardSave = document.querySelector('[data-save="' + template.id + '"]');
      if (cardSave) updateFavoriteButton(cardSave, template);
      byId('saved-count').textContent = favorites.size;
    }
    if (dialog.open) updateFavoriteButton(byId('save-preview'), template);
    if (source.isConnected && (!dialog.open || dialog.contains(source))) source.focus();
  }

  function makeCard(template) {
    const card = byId('card').content.cloneNode(true);
    const cover = card.querySelector('.cover-button');
    cover.append(showSlides(template, 0));
    cover.setAttribute('aria-label', '預覽 ' + template.name);
    cover.addEventListener('click', () => openPreview(template.id, cover));
    card.querySelector('.card-meta').textContent = template.category + ' ・ ' + template.designStyle;
    const title = card.querySelector('.title-button');
    title.textContent = template.name;
    title.addEventListener('click', () => openPreview(template.id, title));
    card.querySelector('.card-bottom span').textContent = template.pages + ' 頁 · PPTX';
    const save = card.querySelector('.save-button');
    save.dataset.save = template.id;
    updateFavoriteButton(save, template);
    save.addEventListener('click', () => toggleFavorite(template, save));
    return card;
  }

  function resetFilters() {
    navigate(view, { query: '', category: '', style: '' });
    controls.query.focus();
  }

  // 先循序搜尋、再排序，卡片只顯示處理後的結果。
  function render() {
    const home = view === 'home';
    const saved = view === 'saved';
    byId('intro').hidden = !home;
    byId('filters').hidden = home;
    byId('see-all').hidden = !home;
    byId('library-title').textContent = home ? '推薦模板' : saved ? '我的收藏' : '探索模板';
    byId('library-note').textContent = home ? '依編輯推薦順序排列' : saved ? '收藏儲存在目前的瀏覽器，沒有跨裝置同步。' : '可同時使用關鍵字、用途與風格篩選';
    byId('saved-count').textContent = favorites.size;
    for (const [path, link] of [['browse', byId('browse-link')], ['saved', byId('saved-link')]]) {
      if (view === path) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    const matches = searchTemplates(catalogIndex, home ? {} : { ...criteria, onlyFavorites: saved }, favorites);
    const results = mergeSort(matches, home ? 'recommended' : criteria.order);
    const displayed = home ? results.slice(0, 4) : results;
    const chips = byId('chips');
    chips.replaceChildren();
    if (!home) {
      for (const key of ['query', 'category', 'style']) {
        if (criteria[key]) {
          const chip = button(criteria[key] + ' ×', () => {
            navigate(view, { [key]: '' });
            controls[key].focus();
          });
          chip.setAttribute('aria-label', '移除條件 ' + criteria[key]);
          chips.append(chip);
        }
      }
      if (chips.childElementCount) chips.append(button('清除條件', resetFilters));
    }
    byId('result-count').textContent = home ? '' : '共 ' + results.length + ' 個模板';
    byId('cards').replaceChildren(...displayed.map(makeCard));
    const empty = byId('empty');
    empty.hidden = results.length > 0;
    if (!results.length) {
      const noSaved = saved && favorites.size === 0;
      empty.querySelector('h3').textContent = noSaved ? '還沒有收藏' : '找不到符合條件的模板';
      empty.querySelector('p').textContent = noSaved ? '在模板卡片上點選收藏，下次可以在這裡查看。' : '試著縮短關鍵字，或移除用途與風格條件。';
      const recovery = empty.querySelector('button');
      recovery.textContent = noSaved ? '探索模板' : '清除篩選條件';
      recovery.onclick = noSaved ? () => { navigate('browse', { query: '', category: '', style: '' }); controls.query.focus(); } : resetFilters;
    }
  }

  function renderSlide() {
    byId('slide').replaceChildren(showSlides(activeTemplate, slideIndex));
    for (const [index, tab] of [...byId('slide-buttons').children].entries()) {
      tab.setAttribute('aria-pressed', String(index === slideIndex));
    }
  }

  function openPreview(id, trigger) {
    activeTemplate = findTemplate(catalogIndex, id);
    if (!activeTemplate) return;
    opener = trigger;
    slideIndex = 0;
    byId('preview-title').textContent = activeTemplate.name;
    byId('description').textContent = activeTemplate.description;
    const download = byId('download-template');
    download.href = 'templates/template-' + String(activeTemplate.id).padStart(2, '0') + '.pptx';
    download.download = activeTemplate.name.replace('｜', '－').replace(/[\\/:*?"<>|？]/g, '') + '.pptx';
    const metadata = [
      ['用途', activeTemplate.category], ['風格', activeTemplate.designStyle], ['版型', '16:9'],
      ['頁數', activeTemplate.pages + ' 頁'], ['檔案格式', 'PowerPoint (.pptx)']
    ];
    byId('metadata').replaceChildren(...metadata.flatMap(([label, value]) => [element('dt', label), element('dd', value)]));
    updateFavoriteButton(byId('save-preview'), activeTemplate);
    renderSlide();
    dialog.showModal();
  }

  for (const [key, values] of [['category', categories], ['style', styles]]) {
    for (const value of values) controls[key].append(new Option(value, value));
  }
  for (const category of categories) {
    byId('shortcuts').append(button(category, () => {
      navigate('browse', { query: '', category, style: '', order: 'recommended' });
      byId('library-title').focus();
    }));
  }
  byId('hero-search').addEventListener('submit', event => {
    event.preventDefault();
    navigate('browse', { query: byId('hero-query').value, category: '', style: '', order: 'recommended' });
    controls.query.focus();
  });
  byId('filters').addEventListener('submit', event => {
    event.preventDefault();
    navigate(view, { query: controls.query.value });
  });
  for (const key of ['category', 'style', 'order']) {
    controls[key].addEventListener('change', () => navigate(view, { query: controls.query.value, [key]: controls[key].value }));
  }
  for (const [index, label] of slides.entries()) {
    byId('slide-buttons').append(button(label, () => {
      slideIndex = index;
      renderSlide();
    }));
  }
  byId('close-preview').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    if (opener?.isConnected) opener.focus({ preventScroll: true });
    else byId('library-title').focus();
  });
  byId('save-preview').addEventListener('click', event => toggleFavorite(activeTemplate, event.currentTarget));
  window.addEventListener('hashchange', syncRoute);
  window.addEventListener('storage', event => {
    if (event.key !== favoritesKey && event.key !== null) return;
    favorites = readFavorites(storage, validIds);
    render();
    if (dialog.open) updateFavoriteButton(byId('save-preview'), activeTemplate);
  });
  syncRoute();
})();
