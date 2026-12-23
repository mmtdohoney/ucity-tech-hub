/* Regression test: sticky search and common prompts open the first ranked guide. */
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');

class Fake {
  constructor(dataset = {}) {
    this.dataset = dataset;
    this.handlers = {};
    this.value = '';
    this.hidden = false;
    this.clicks = 0;
    this.events = [];
  }
  addEventListener(type, fn) { (this.handlers[type] ||= []).push(fn); }
  click() { this.clicks++; for (const fn of this.handlers.click || []) fn({target: this}); }
  dispatchEvent(event) {
    this.events.push(event.type);
    for (const fn of this.handlers[event.type] || []) fn(event);
  }
  focus() { this.focused = true; }
  blur() {}
  scrollIntoView() {}
  setAttribute() {}
  replaceChildren() { this.children = []; }
  append(...children) { (this.children ||= []).push(...children); }
}

const input = new Fake();
const form = new Fake();
const results = new Fake();
const libraryField = new Fake();
const statusFilter = new Fake();
const libraryNav = new Fake({page: 'library'});
const allFilter = new Fake({cat: 'All'});
const commonPrompt = new Fake({homeQuery: 'mic cutting out'});
const visited = [];
const searchCalls = [];
const target = {
  '#home-search': input,
  '#home-search-form': form,
  '#home-search-results': results,
  '#mobile-menu-button': null,
  '.side': null,
  '#search': libraryField,
  '#status-filter': statusFilter,
  '.nav [data-page="library"]': libraryNav,
  '#filters [data-cat="All"]': allFilter,
};
const document = {
  querySelector: selector => target[selector] || null,
  querySelectorAll: selector => selector === '[data-home-query]' ? [commonPrompt] : [],
  createElement: () => new Fake(),
};
const window = {
  UCITY_CASES: [{id: 'A'}, {id: 'B'}],
  UCITY_SMART_SEARCH: {
    search: (_, query) => {
      searchCalls.push(query);
      return {results: query === 'no such issue' ? [] : [{item:{id:'A'}}, {item:{id:'B'}}]};
    },
  },
  UCITY_OPEN_CASE: id => visited.push(id),
};
const context = {
  window, document, console,
  Event: class Event { constructor(type) { this.type = type; } },
};
vm.runInNewContext(fs.readFileSync('assets/home.js','utf8'), context, {filename:'assets/home.js'});
const submit = () => form.handlers.submit[0]({preventDefault() {}});

// Search from any page goes straight to the first result, not a list.
input.value = 'lower thirds missing';
submit();
assert.deepEqual(visited, ['A']);
assert.equal(libraryField.value, 'lower thirds missing');
assert.equal(statusFilter.value, 'all');
assert.ok(libraryNav.clicks > 0);
assert.ok(libraryField.events.includes('input'));
assert.equal(results.hidden, true);

// Existing prompt chips use precisely the same first-match route.
commonPrompt.click();
assert.equal(visited.at(-1), 'A');
assert.equal(input.value, 'mic cutting out');

// No matches must fall back to the list, without opening an unrelated guide.
const visitsBefore = visited.length;
input.value = 'no such issue';
submit();
assert.equal(visited.length, visitsBefore);
assert.equal(libraryField.value, 'no such issue');
assert.equal(typeof window.UCITY_OPEN_FIRST_SEARCH, 'function');
assert.ok(searchCalls.length >= 3);
console.log('PASS: search submit, prompt selection, first-ranked article and no-match fallback');
