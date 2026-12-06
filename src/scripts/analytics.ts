/* Crown Point Glass: GoatCounter events (pattern from the rannys site).
   Counts the actions that turn into work, alongside page views: calls (office
   vs 24hr line, and where on the page), WhatsApps, emails, quote requests,
   social links and gallery photos. They show in the GoatCounter dashboard as
   their own "pages" (e.g. "call/emergency/header").
   If GoatCounter isn't switched on (no site code in settings.yml) nothing
   happens. Nothing personal is ever sent — only which button it was. */

type GoatCounter = { count?: (o: { path: string; title?: string; event?: boolean }) => void };
declare global {
  interface Window { goatcounter?: GoatCounter }
}

const slug = (s: string) =>
  s.toLowerCase().normalize('NFKD').replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

export function track(path: string, title: string) {
  try { window.goatcounter?.count?.({ path, title, event: true }); } catch { /* never break the page */ }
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
    track(`call/${line}/${slug(where)}`, `Call ${line === 'emergency' ? '24hr line' : 'office'} (${where}, ${page()})`);
    return;
  }
  if (url.hostname === 'wa.me') { track(`whatsapp/${slug(where)}`, `WhatsApp (${where}, ${page()})`); return; }
  if (url.protocol === 'mailto:') { track(`email/${slug(where)}`, `Email (${where}, ${page()})`); return; }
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
  track(`quote-sent/${slug(via)}/${slug(need || 'unspecified')}`, `Quote request via ${via}: ${need || 'unspecified'}`);
}

export function wireAnalytics() {
  document.addEventListener('click', onClick, { capture: true });
}
