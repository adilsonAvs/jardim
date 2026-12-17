/*
 * Google Analytics 4 (gtag.js) for Cozy Green Nook.
 * This file is loaded by /js/main.js only after the visitor clicks "Accept"
 * in the cookie notice. To change the property, edit MEASUREMENT_ID below.
 */
(() => {
  const MEASUREMENT_ID = 'G-0NV7DQ7KVH';

  // Guard against a second copy of this file on the same page.
  if (window.cgnAnalytics) {
    window.cgnAnalytics.enable();
    return;
  }

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  let started = false;

  const enable = () => {
    window['ga-disable-' + MEASUREMENT_ID] = false;
    if (started) {
      gtag('consent', 'update', { analytics_storage: 'granted' });
      return;
    }
    started = true;
    // No ads run on the site: advertising storage and signals stay off.
    gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    gtag('js', new Date());
    gtag('config', MEASUREMENT_ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    if (!document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) {
      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://www.googletagmanager.com/gtag/js?id=' + MEASUREMENT_ID;
      document.head.appendChild(script);
    }
  };

  const disable = () => {
    window['ga-disable-' + MEASUREMENT_ID] = true;
    if (started) gtag('consent', 'update', { analytics_storage: 'denied' });
  };

  window.cgnAnalytics = { id: MEASUREMENT_ID, enable, disable };
  enable();
})();
