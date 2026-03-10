// Lightweight Google Analytics (GA4) helper
// Reads measurement id from VITE_GA_ID environment variable.
const GA_ID = import.meta.env.VITE_GA_ID;

export function initGA() {
  if (!GA_ID) return;
  // inject gtag script
  if (!document.querySelector(`#ga-script-${GA_ID}`)) {
    const script1 = document.createElement('script');
    script1.async = true;
    script1.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    script1.id = `ga-script-${GA_ID}`;
    document.head.appendChild(script1);

    const script2 = document.createElement('script');
    script2.innerHTML = `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${GA_ID}', { send_page_view: false });`;
    document.head.appendChild(script2);
  }
}

export function trackPageView(path = window.location.pathname + window.location.search) {
  if (!GA_ID) return;
  // @ts-ignore - gtag may be on window
  if (typeof window.gtag === 'function') {
    // use location provided
    // eslint-disable-next-line no-undef
    window.gtag('event', 'page_view', { page_path: path });
  }
}

export function trackEvent(name: string, params: Record<string, any> = {}) {
  if (!GA_ID) return;
  // @ts-ignore
  if (typeof window.gtag === 'function') {
    // eslint-disable-next-line no-undef
    window.gtag('event', name, params);
  }
}

export default { initGA, trackPageView, trackEvent };
