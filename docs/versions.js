// True when the App Store's version is at least the wanted one ("1.0.2" vs "1.1.0").
window.oacVersionAtLeast = (have, want) => {
  if (!have) return false;
  const a = String(have).split('.').map(Number), b = String(want).split('.').map(Number);
  for (let i = 0; i < Math.max(a.length, b.length); i += 1) {
    if ((a[i] || 0) !== (b[i] || 0)) return (a[i] || 0) > (b[i] || 0);
  }
  return true;
};

// On /history/, mark the current version live for each app once Apple serves it.
(() => {
  const root = document.querySelector('[data-run-version]');
  if (!root) return;
  const want = root.dataset.runVersion;
  fetch('../apps.json', { cache: 'no-cache' }).then(r => r.json()).then(({ versions = {} }) => {
    let live = 0;
    document.querySelectorAll('[data-asc-id]').forEach(app => {
      const store = versions[app.dataset.ascId];
      if (!window.oacVersionAtLeast(store?.version, want)) return;
      live += 1;
      const state = app.querySelector('[data-run-state]');
      state.textContent = 'On the App Store';
      state.closest('li').className = 'live';
    });
    document.querySelector('[data-run-count]').textContent = live
      ? `${live} of ${document.querySelectorAll('[data-asc-id]').length} are on the App Store so far.`
      : 'They’re waiting for Apple’s review.';
  }).catch(() => {});
})();
