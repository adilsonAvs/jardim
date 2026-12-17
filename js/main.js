(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('header nav');
  menuButton?.addEventListener('click', event => {
    const button = event.currentTarget;
    const opening = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(opening));
    button.setAttribute('aria-label', opening ? 'Close navigation menu' : 'Open navigation menu');
    nav?.classList.toggle('open', opening);
  });

  const banner = document.querySelector('.cookie');
  // v2: the notice now covers Google Analytics, so choices made under the old notice are asked again.
  const consentKey = 'cgn-consent-v2';
  const readChoice = () => {
    try { return localStorage.getItem(consentKey); } catch { return null; }
  };
  const saveChoice = value => {
    try { localStorage.setItem(consentKey, value); } catch { /* The choice remains available for this page view. */ }
  };
  const showBanner = () => {
    if (!banner) return;
    banner.hidden = false;
    banner.querySelector('[data-cookie="accept"]')?.focus();
  };
  // Google Analytics runs only after "Accept"; see /js/analytics.js.
  const loadAnalytics = () => {
    if (window.cgnAnalytics) { window.cgnAnalytics.enable(); return; }
    if (document.querySelector('script[src="/js/analytics.js"]')) return;
    const script = document.createElement('script');
    script.src = '/js/analytics.js';
    script.async = true;
    document.head.appendChild(script);
  };
  const removeAnalyticsCookies = () => {
    const labels = location.hostname.split('.');
    const domains = [''];
    for (let i = 0; i < labels.length - 1; i += 1) {
      const domain = labels.slice(i).join('.');
      domains.push(domain, '.' + domain);
    }
    document.cookie.split(';')
      .map(cookie => cookie.split('=')[0].trim())
      .filter(name => /^_ga(_|$)/.test(name))
      .forEach(name => domains.forEach(domain => {
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (domain ? '; domain=' + domain : '');
      }));
  };
  const stopAnalytics = () => {
    window.cgnAnalytics?.disable();
    removeAnalyticsCookies();
  };
  const choice = readChoice();
  if (choice === 'accepted') loadAnalytics();
  else if (choice === 'rejected') removeAnalyticsCookies();
  if (banner && !['accepted', 'rejected'].includes(choice)) {
    window.setTimeout(showBanner, 500);
  }
  document.querySelectorAll('[data-cookie="accept"], [data-cookie="reject"]').forEach(button => {
    button.addEventListener('click', event => {
      const accepted = event.currentTarget.dataset.cookie === 'accept';
      saveChoice(accepted ? 'accepted' : 'rejected');
      if (accepted) loadAnalytics(); else stopAnalytics();
      if (banner) banner.hidden = true;
    });
  });
  document.querySelectorAll('[data-cookie-settings]').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      showBanner();
    });
  });
})();
