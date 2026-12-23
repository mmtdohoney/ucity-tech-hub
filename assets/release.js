/* Confirm the published release without a service worker, raw query logging,
 * third-party calls, or automatic page reloads. */
(() => {
  'use strict';
  const root = document.querySelector('#release-status');
  const message = document.querySelector('#release-message');
  const checkButton = document.querySelector('#release-check');
  const reloadButton = document.querySelector('#release-reload');
  if (!root || !message || !checkButton || !reloadButton) return;

  const current = root.dataset.release;
  const validVersion = value => typeof value === 'string' && /^\d{1,5}(?:\.\d{1,5}){1,3}$/.test(value);
  function compare(a, b) {
    const x = a.split('.').map(Number), y = b.split('.').map(Number);
    for (let i = 0; i < Math.max(x.length, y.length); i++) {
      const difference = (x[i] || 0) - (y[i] || 0);
      if (difference) return Math.sign(difference);
    }
    return 0;
  }
  if (!validVersion(current)) {
    message.textContent = 'Unable to identify this version.';
    checkButton.disabled = true;
    return;
  }
  let pending = false, lastAttempt = 0, newest = null, requestNumber = 0;
  function render(state, detail) {
    root.dataset.state = state;
    message.textContent = 'v' + current + ' · ' + detail;
    reloadButton.hidden = state !== 'update';
  }
  function reportUpdate() {
    render('update', 'v' + newest + ' available. Finish or copy any unfinished work before reloading.');
  }
  async function check({manual = false} = {}) {
    if (pending || (!manual && Date.now() - lastAttempt < 45000)) return;
    pending = true;
    lastAttempt = Date.now();
    checkButton.disabled = true;
    if (!newest) render('checking', 'Checking for updates…');
    let timer;
    try {
      if (!/^https?:$/.test(location.protocol)) throw new Error('Offline file');
      const manifest = new URL('assets/release.json', document.baseURI);
      // A unique request URL also discourages an intermediary cache from
      // serving an earlier manifest. No browser cache read or write.
      manifest.searchParams.set('check', String(Date.now()) + '-' + (++requestNumber));
      const controller = new AbortController();
      timer = setTimeout(() => controller.abort(), 9000);
      const response = await fetch(manifest.href, {
        cache: 'no-store', credentials: 'same-origin', signal: controller.signal
      });
      if (!response.ok) throw new Error('Release check failed');
      const manifestData = await response.json();
      const latest = manifestData.version;
      if (!validVersion(latest)) throw new Error('Invalid release');
      const result = compare(latest, current);
      if (result > 0 && (!newest || compare(latest, newest) > 0)) newest = latest;
      // Once a newer release was seen, a stale edge response cannot erase it.
      if (newest) reportUpdate();
      else if (result === 0) render('current', 'Latest published version verified');
      else render('unverified', 'Release check returned an older version. Check again shortly.');
    } catch {
      if (newest) reportUpdate();
      else render('unverified', 'Could not verify the latest version. Check connection and try again.');
    } finally {
      if (timer !== undefined) clearTimeout(timer);
      pending = false;
      checkButton.disabled = false;
    }
  }
  checkButton.addEventListener('click', () => check({manual:true}));
  reloadButton.addEventListener('click', () => {
    if (!newest) return;
    const url = new URL(location.href);
    url.searchParams.set('v', newest);
    url.searchParams.set('refresh', String(Date.now()));
    // Preserve the current guide hash and origin: local notes/saves stay intact.
    location.replace(url.href);
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) check();
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) check({manual:true});
  });
  window.addEventListener('online', () => check({manual:true}));
  setInterval(() => { if (!document.hidden) check(); }, 5 * 60 * 1000);
  check({manual:true});
})();
