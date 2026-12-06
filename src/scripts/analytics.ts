/* Crown Point Glass: GoatCounter events (pattern from the rannys site).
   Counts the actions that turn into work, alongside page views: calls (office
   vs 24hr line, and where on the page), WhatsApps, emails, quote requests,
   social links and gallery photos. They show in the GoatCounter dashboard as
   their own "pages" (e.g. "call/emergency/header").
   If GoatCounter isn't switched on (no site code in settings.yml) nothing
   happens. Nothing personal is ever sent — only which button it was. */

type GoatCounter = { count?: (o: { path: string; title?: string; event?: boolean }) => void };
type GEvent = [name: string, params?: Record<string, string>];
declare global {
  interface Window { goatcounter?: GoatCounter; gtag?: (...a: unknown[]) => void }
}

const slug = (s: string) =>
  s.toLowerCase().normalize('NFKD').replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

/* One action, reported to whichever counters are switched on: GoatCounter
   (as a path) and the Google tag (as a named event Google Ads can count). */
export function track(path: string, title: string, g?: GEvent) {
  try { window.goatcounter?.count?.({ path, title, event: true }); } catch { /* never break the page */ }
  try { if (g) window.gtag?.('event', g[0], g[1] || {}); } catch { /* never break the page */ }
}

/* where on the page a link was */
function placement(el: Element): string {
  const tagged = el.closest<HTMLElement>('[data-place]');
  if (tagged) return tagged.dataset.place!;
  if (el.closest('.topbar')) return 'top bar';
  if (el.closest('.head')) return 'header';
  if (el.closest('.dock')) return 'phone action bar';
  if (el.closest('.foot')) return 'footer';
  return 'page';
}

function page() {
  return location.pathname.replace(/^\/|\/$/g, '') || 'home';
}

function onClick(e: MouseEvent) {
  const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href]');
  if (!a) return;
  let url: URL;
  try { url = new URL(a.getAttribute('href') || '', location.href); } catch { return; }
  const where = placement(a);

  if (url.protocol === 'tel:') {
    const line = a.dataset.line === 'emergency' ? 'emergency' : 'office';
    track(`call/${line}/${slug(where)}`, `Call ${line === 'emergency' ? '24hr line' : 'office'} (${where}, ${page()})`, ['call_click', { line, place: where }]);
    return;
  }
  if (url.hostname === 'wa.me') { track(`whatsapp/${slug(where)}`, `WhatsApp (${where}, ${page()})`, ['whatsapp_click', { place: where }]); return; }
  if (url.protocol === 'mailto:') { track(`email/${slug(where)}`, `Email (${where}, ${page()})`, ['email_click', { place: where }]); return; }
  if (url.origin === location.origin && url.pathname.startsWith('/contact')) {
    track(`quote-button/${slug(page())}`, `Free quote button (${where}, ${page()})`);
    return;
  }
  if (/(^|\.)instagram\.com$/.test(url.hostname)) { track('social/instagram', 'Instagram'); return; }
  if (/(^|\.)facebook\.com$/.test(url.hostname)) { track('social/facebook', 'Facebook'); return; }
  if (/google\.[a-z.]+$/.test(url.hostname) && url.pathname.startsWith('/maps')) { track('directions', 'Map / directions'); }
}

/* photos opened in the full-screen viewer (called by viewer.ts) */
export function trackPhoto(caption: string) {
  track(`photo/${slug(caption)}`, `Photo: ${caption}`);
}

/* quote form sent, by what was asked for and how it went */
export function trackQuote(need: string, via: string) {
  track(`quote-sent/${slug(via)}/${slug(need || 'unspecified')}`, `Quote request via ${via}: ${need || 'unspecified'}`, ['generate_lead', { method: via, need: need || 'unspecified' }]);
}

/* The cookie bar (only present when a Google tag is set). The choice is
   remembered on this device; the privacy page has a button to change it. */
function wireConsent() {
  const bar = document.querySelector<HTMLElement>('[data-consent]');
  if (!bar) return;
  const set = (yes: boolean) => {
    try { localStorage.setItem('cpg-consent', yes ? 'yes' : 'no'); } catch { /* private mode */ }
    const v = yes ? 'granted' : 'denied';
    window.gtag?.('consent', 'update', { ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v });
    document.documentElement.classList.remove('ask-consent');
  };
  bar.querySelector('[data-consent-yes]')?.addEventListener('click', () => set(true));
  bar.querySelector('[data-consent-no]')?.addEventListener('click', () => set(false));
  document.querySelector('[data-consent-reopen]')?.addEventListener('click', () => {
    document.documentElement.classList.add('ask-consent');
    bar.querySelector<HTMLElement>('button')?.focus();
  });
}

export function wireAnalytics() {
  document.addEventListener('click', onClick, { capture: true });
  wireConsent();
}
