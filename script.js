(function () {
  const button = document.querySelector('.theme-toggle');
  const label = document.querySelector('.theme-label');
  if (!button || !label) return;

  function syncLabel() {
    const dark = document.documentElement.dataset.theme === 'dark';
    label.textContent = dark ? 'Light' : 'Dark';
    button.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} theme`);
    button.setAttribute('title', `Switch to ${dark ? 'light' : 'dark'} theme`);
  }

  button.addEventListener('click', function () {
    const dark = document.documentElement.dataset.theme === 'dark';
    const next = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('theme', next);
    syncLabel();
  });

  syncLabel();
})();

(async function () {
  const updated = document.querySelector('#last-updated');
  if (!updated || !/^https?:$/.test(window.location.protocol)) return;

  try {
    // GitHub Pages supplies the deployed page's timestamp in this header.
    const response = await fetch(window.location.href, { method: 'HEAD' });
    if (!response.ok) return;
    const lastModified = response.headers.get('Last-Modified');
    if (!lastModified) return;
    const published = new Date(lastModified);
    if (!Number.isFinite(published.getTime())) return;

    updated.textContent = new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'UTC',
    }).format(published);
    updated.dateTime = published.toISOString().slice(0, 10);
  } catch {
    // Keep the explicit fallback date if the server timestamp is unavailable.
  }
})();
