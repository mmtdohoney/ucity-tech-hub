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

  // Enter or tapping a common prompt opens the top-ranked help guide directly.
  // If there are no matches, show the full library instead of guessing.
  function openFirst(phrase) {
    const query = String(phrase || '').trim();
    if (!query) { input.focus(); return; }
    input.value = query;
    const matches = currentMatches(query);
    if (!matches.length) { searchLibrary(query); return; }
    prepareLibrary(query);
    openGuide(matches[0].id);
  }
  window.UCITY_OPEN_FIRST_SEARCH = openFirst;

  function categoryLibrary(category) {
    navigate('library');
    const field = $('#search');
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

  function currentMatches(query) {
    const dataset = window.UCITY_CASES || [];
    const engine = window.UCITY_SMART_SEARCH;
    if (!engine || !dataset.length) return [];
    return engine.search(dataset, query).results.slice(0, 5).map(x => x.item);
  }

  function renderMatches() {
    const q = input.value.trim();
    results.replaceChildren();
    if (q.length < 2) { results.hidden = true; return; }
    results.hidden = false;
    const intro = document.createElement('div');
    intro.className = 'home-search-result-heading';
    intro.textContent = 'Best matches';
    results.append(intro);
    const matches = currentMatches(q);
    if (!matches.length) {
      const fallback = document.createElement('p');
      fallback.className = 'home-search-empty';
      fallback.textContent = 'No quick matches yet. Press Find help to search all topics.';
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
      title.textContent = item.title || 'Help article';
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
      openFirst(input.value);
    });
  });
  document.querySelectorAll('[data-home-category]').forEach(button => {
    button.addEventListener('click', () => categoryLibrary(button.dataset.homeCategory));
  });
  document.querySelectorAll('[data-home-page]').forEach(button => {
    button.addEventListener('click', () => navigate(button.dataset.homePage));
  });
  document.querySelectorAll('[data-home-article]').forEach(button => {
    button.addEventListener('click', () => openGuide(button.dataset.homeArticle));
  });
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
