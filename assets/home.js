/* UCity Tech Hub: search-first home screen and compact mobile navigation.
 * This layer navigates the existing offline Knowledge Base. It never connects
 * to production hardware or external services. */
(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const input = $('#home-search');
  const form = $('#home-search-form');
  const results = $('#home-search-results');
  const menuButton = $('#mobile-menu-button');
  const side = $('.side');
  if (!input || !form || !results) return;

  function navigate(page) {
    const button = document.querySelector('.nav [data-page="' + page + '"]');
    if (button) button.click();
    closeMenu();
  }

  function prepareLibrary(query) {
    const field = $('#search');
    const status = $('#status-filter');
    if (status) status.value = 'all';
    navigate('library');
    const all = document.querySelector('#filters [data-cat="All"]');
    if (all) all.click();
    if (field) {
      field.value = query;
      field.dispatchEvent(new Event('input', {bubbles: true}));
    }
    results.hidden = true;
  }

  function searchLibrary(phrase) {
    const query = String(phrase || '').trim();
    if (!query) { input.focus(); return; }
    prepareLibrary(query);
  }

  // Only a high-confidence free-text match opens automatically. A curated
  // shortcut can still open directly. Ambiguous destinations show choices.
  function openFirst(phrase, curated = false) {
    const query = String(phrase || '').trim();
    if (!query) { input.focus(); return; }
    input.value = query;
    const response = searchResponse(query);
    const matches = response.results.map(x => x.item);
    if (!matches.length || response.clarify || response.needsChoice || (!response.autoOpen && (!curated || query.split(/\s+/).length<2))) { searchLibrary(query); return; }
    prepareLibrary(query);
    openGuide(matches[0].id);
  }
  window.UCITY_OPEN_FIRST_SEARCH = openFirst;

  function categoryLibrary(category) {
    navigate('library');
    const field = $('#search');
    input.value = '';
    if (field) { field.value = ''; field.dispatchEvent(new Event('input', {bubbles: true})); }
    const status = $('#status-filter');
    if (status) status.value = 'all';
    const tag = Array.from(document.querySelectorAll('#filters [data-cat]')).find(btn => btn.dataset.cat === category);
    if (tag) tag.click();
    results.hidden = true;
  }

  function openGuide(id) {
    if (typeof window.UCITY_OPEN_CASE === 'function') {
      results.hidden = true;
      window.UCITY_OPEN_CASE(id);
    }
  }

  function searchResponse(query) {
    const dataset = window.UCITY_CASES || [];
    const engine = window.UCITY_SMART_SEARCH;
    if (!engine || !dataset.length) return {results: [], autoOpen: false};
    return engine.search(dataset, query);
  }

  function currentMatches(query) {
    return searchResponse(query).results.slice(0, 5).map(x => x.item);
  }

  function renderMatches() {
    const q = input.value.trim();
    results.replaceChildren();
    if (q.length < 2) { results.hidden = true; return; }
    results.hidden = false;
    const intro = document.createElement('div');
    intro.className = 'home-search-result-heading';
    const response = searchResponse(q);
    intro.textContent = response.clarify ? 'Where can’t you hear the sound?' : response.scope ? response.scope + ' · matching guides' : 'Best matches';
    results.append(intro);
    const matches = response.results.slice(0, 5).map(x => x.item);
    if (!matches.length) {
      const fallback = document.createElement('p');
      fallback.className = 'home-search-empty';
      fallback.textContent = 'No quick matches. Press Search to try all guides.';
      results.append(fallback);
      return;
    }
    for (const item of matches) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'home-suggestion';
      button.dataset.homeGuide = item.id;
      const category = document.createElement('span');
      category.className = 'home-suggestion-cat';
      category.textContent = item.category || 'Guide';
      const title = document.createElement('span');
      title.className = 'home-suggestion-title';
      title.textContent = window.UCITY_PLAIN_GUIDES?.[item.id]?.title || item.title || 'Help article';
      const arrow = document.createElement('span');
      arrow.className = 'home-suggestion-arrow';
      arrow.textContent = '↗';
      button.append(category, title, arrow);
      results.append(button);
    }
    const allButton = document.createElement('button');
    allButton.type = 'button';
    allButton.className = 'home-view-all';
    allButton.textContent = 'See all matching guides →';
    allButton.addEventListener('click', () => searchLibrary(q));
    results.append(allButton);
  }

  function closeMenu() {
    if (!side || !menuButton) return;
    side.classList.remove('mobile-menu-open');
    menuButton.setAttribute('aria-expanded', 'false');
  }

  input.addEventListener('input', renderMatches);
  document.addEventListener('click', event => {
    if (!form.contains(event.target) && !results.contains(event.target)) results.hidden = true;
  });
  input.addEventListener('keydown', event => {
    if (event.key === 'Escape') { results.hidden = true; input.blur(); }
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    openFirst(input.value);
  });
  results.addEventListener('click', event => {
    const button = event.target.closest('[data-home-guide]');
    if (button) { prepareLibrary(input.value.trim()); openGuide(button.dataset.homeGuide); }
  });
  document.querySelectorAll('[data-home-query]').forEach(button => {
    button.addEventListener('click', () => {
      input.value = button.dataset.homeQuery;
      openFirst(input.value, true);
    });
  });
  document.querySelectorAll('[data-home-category]').forEach(button => {
    button.addEventListener('click', () => categoryLibrary(button.dataset.homeCategory));
  });
  document.querySelectorAll('[data-home-page]').forEach(button => {
    button.addEventListener('click', () => {
      if(button.dataset.homePage==='library'){input.value='';prepareLibrary('');}
      else navigate(button.dataset.homePage);
    });
  });
  document.querySelectorAll('[data-home-saved]').forEach(button => button.addEventListener('click', () => {
    prepareLibrary('');input.value='';
    const status=$('#status-filter');if(status){status.value='saved';status.dispatchEvent(new Event('change',{bubbles:true}));}
  }));
  document.querySelectorAll('[data-home-article]').forEach(button => {
    button.addEventListener('click', () => openGuide(button.dataset.homeArticle));
  });
  // Replace lower-use prompt slots with genuinely popular guide IDs on this device.
  // Retain the curated defaults until repeated real opens provide a useful signal.
  const homePrompts = $('#home-common-questions');
  const libraryPrompts = $('#quick-searches');
  const surfaces = [
    {root: homePrompts, defaults: homePrompts ? Array.from(homePrompts.querySelectorAll('button[data-home-query]')) : [], home: true},
    {root: libraryPrompts, defaults: libraryPrompts ? Array.from(libraryPrompts.querySelectorAll('button[data-query]')) : [], home: false}
  ];
  function openSuggested(item) {
    input.value = item.title;
    prepareLibrary(item.title);
    openGuide(item.id);
  }
  const defaultGuideIds = new Map();
  const renderedSuggestions = new Map();
  function refreshSuggestions() {
    if (!window.UCITY_POPULAR_GUIDES) return;
    const ranked = window.UCITY_POPULAR_GUIDES.rank(window.UCITY_CASES || []);
    for (const {root, defaults, home} of surfaces) {
      if (!root || !defaults.length) continue;
      const selected = ranked.slice(0, defaults.length);
      const signature = selected.map(x => x.item.id).join(',');
      if (renderedSuggestions.get(root) === signature) continue;
      if (!selected.length && !renderedSuggestions.has(root)) {
        renderedSuggestions.set(root, signature);
        continue;
      }
      renderedSuggestions.set(root, signature);
      const ids = new Set(selected.map(x => x.item.id));
      const fallback = !selected.length ? defaults : defaults.filter(btn => {
        if (!defaultGuideIds.has(btn)) {
          defaultGuideIds.set(btn, currentMatches(home ? btn.dataset.homeQuery : btn.dataset.query)[0]?.id);
        }
        return !ids.has(defaultGuideIds.get(btn));
      });
      root.querySelectorAll('button').forEach(btn => btn.remove());
      for (const {item} of selected) {
        const btn = document.createElement('button');
        btn.type = 'button';
        if (home) btn.className = 'home-chip';
        btn.dataset.popularGuide = item.id;
        btn.textContent = window.UCITY_PLAIN_GUIDES?.[item.id]?.title || item.title;
        btn.title = 'Frequently opened on this device';
        btn.addEventListener('click', () => openSuggested(item));
        root.append(btn);
      }
      fallback.slice(0, defaults.length - selected.length).forEach(btn => root.append(btn));
      if (home) {
        const label = $('#home-common-label');
        if (label) label.hidden = !selected.length;
        root.setAttribute('aria-label', selected.length ? 'Frequently opened on this device and common questions' : 'Common questions');
      } else {
        const label = root.querySelector('b');
        if (label) label.textContent = selected.length ? 'Common searches · on this device' : 'Common searches';
      }
    }
  }
  window.UCITY_REFRESH_SUGGESTIONS = refreshSuggestions;
  refreshSuggestions();
  if (menuButton && side) {
    menuButton.addEventListener('click', () => {
      const open = side.classList.toggle('mobile-menu-open');
      menuButton.setAttribute('aria-expanded', String(open));
    });
    side.querySelectorAll('.nav [data-page]').forEach(btn => btn.addEventListener('click', closeMenu));
    side.querySelector('.brand-home')?.addEventListener('click', closeMenu);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
    document.addEventListener('click', e => { if (!side.contains(e.target)) closeMenu(); });
  }
})();
