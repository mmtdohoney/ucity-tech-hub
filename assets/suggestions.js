/* Private, device-local problem popularity. Never stores raw search strings. */
(() => {
  'use strict';
  const key = 'ucity:guidePopularity:v1';
  const DAY = 86400000;
  const WINDOW_DAYS = 30;
  const minimum = 2;
  const dayOf = now => Math.floor(now / DAY);
  function load(now) {
    let raw;
    try { raw = JSON.parse(localStorage.getItem(key) || '{}'); } catch (_) { raw = {}; }
    const out = Object.create(null);
    const today = dayOf(now);
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
    for (const [id, value] of Object.entries(raw)) {
      if (!/^[A-Z]+-\d+$/.test(id) || !value || typeof value !== 'object') continue;
      const days = Object.create(null);
      for (const [day, count] of Object.entries(value.days || {})) {
        const d = Number(day);
        if (Number.isInteger(d) && d <= today && d >= today - WINDOW_DAYS + 1 && Number.isSafeInteger(count) && count > 0) days[d] = count;
      }
      if (Object.keys(days).length) out[id] = {days, last: Number.isFinite(value.last) ? value.last : 0};
    }
    return out;
  }
  function record(id, now = Date.now()) {
    if (!/^[A-Z]+-\d+$/.test(id)) return;
    const counts = load(now);
    const day = dayOf(now);
    const entry = counts[id] || (counts[id] = {days: Object.create(null), last: 0});
    entry.days[day] = Math.min((entry.days[day] || 0) + 1, 10000);
    entry.last = now;
    try { localStorage.setItem(key, JSON.stringify(counts)); } catch (_) {}
  }
  function rank(items, now = Date.now()) {
    const counts = load(now);
    return items.map(item => {
      const entry = counts[item.id];
      const count = entry ? Object.values(entry.days).reduce((sum,n)=>sum+n,0) : 0;
      return {item, count, last: entry?.last || 0};
    }).filter(x=>x.count>=minimum).sort((a,b)=>b.count-a.count||b.last-a.last||a.item.title.localeCompare(b.item.title));
  }
  window.UCITY_POPULAR_GUIDES = {record,rank};
})();
