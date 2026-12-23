(() => {
  if (!document.querySelector('link[href="/assets/css/logo-system.css"]')) document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="/assets/css/logo-system.css">');
  // Header and footer are written into each page by tools/build-shell.mjs.
  // Fetch the partial only when a page was published without that static copy.
  const inject = async (selector, path) => {
    const target = document.querySelector(selector);
    if (!target || target.children.length) return;
    try { target.innerHTML = await (await fetch(path)).text(); }
    catch { target.innerHTML = '<p class="shell-error">Navigation is temporarily unavailable.</p>'; }
  };
  inject('[data-site-header]', '/partials/header.html');
  inject('[data-site-footer]', '/partials/footer.html');
  // Mark the most specific primary-nav section that contains this page.
  const links = [...document.querySelectorAll('.primary-nav a')].filter(link => location.pathname.startsWith(link.getAttribute('href')));
  links.sort((a, b) => b.getAttribute('href').length - a.getAttribute('href').length)[0]?.setAttribute('aria-current', 'page');
})();
