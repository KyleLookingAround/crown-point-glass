/* Crown Point Glass — progressive enhancement.
   Every page works without this file: the phone numbers, menu, gallery and
   photo viewer are plain HTML and CSS. This adds the extras: the swipeable
   photo viewer, gallery filters, the quote form's email/WhatsApp hand-off,
   reviews that load only when scrolled to, and visitor stats events. */
import { wireViewer } from './viewer';
import { wireAnalytics, trackQuote } from './analytics';

/* ---------- gallery filters ---------- */
function wireFilters() {
  const bar = document.querySelector<HTMLElement>('[data-filters]');
  const grid = document.querySelector<HTMLElement>('[data-filter-grid]');
  if (!bar || !grid) return;
  bar.hidden = false;
  const tiles = [...grid.querySelectorAll<HTMLElement>('[data-tags]')];
  const apply = (tag: string) => {
    bar.querySelectorAll<HTMLButtonElement>('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tag === tag)));
    tiles.forEach((t) => { t.hidden = tag !== 'all' && !(t.dataset.tags || '').split(' ').includes(tag); });
    const status = document.querySelector<HTMLElement>('[data-filter-status]');
    const shown = tiles.filter((t) => !t.hidden).length;
    if (status) status.textContent = `Showing ${shown} ${shown === 1 ? 'photo' : 'photos'}`;
  };
  bar.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLButtonElement>('button[data-tag]');
    if (b) apply(b.dataset.tag!);
  });
}

/* ---------- quote form ----------
   With a form endpoint set, the form posts to it in the background. Without
   one, it writes the enquiry out and opens the customer's email app or
   WhatsApp with it ready to send. */
function wireQuote() {
  const form = document.querySelector<HTMLFormElement>('[data-quote]');
  if (!form) return;
  form.querySelectorAll<HTMLElement>('[data-needs-js]').forEach((el) => { el.hidden = false; });
  const done = form.querySelector<HTMLElement>('[data-done]');
  const fail = form.querySelector<HTMLElement>('[data-fail]');

  const message = (f: FormData) => {
    const v = (k: string) => String(f.get(k) || '').trim();
    const lines = [
      'Hi Crown Point Glass,', '',
      `I'd like a quote for: ${v('need') || 'not sure yet'}`,
      v('message') && `\n${v('message')}\n`,
      `Name: ${v('name')}`,
      v('phone') && `Phone: ${v('phone')}`,
      v('email') && `Email: ${v('email')}`,
      v('postcode') && `Postcode: ${v('postcode')}`,
    ].filter(Boolean);
    return { need: v('need'), text: lines.join('\n') };
  };

  form.addEventListener('submit', async (e) => {
    const via = ((e as SubmitEvent).submitter as HTMLButtonElement | null)?.value || 'email';
    const f = new FormData(form);
    const { need, text } = message(f);
    if (fail) fail.hidden = true;

    if (form.dataset.endpoint) {
      e.preventDefault();
      const btn = form.querySelector<HTMLButtonElement>('button[type=submit]');
      if (btn) btn.disabled = true;
      try {
        const res = await fetch(form.dataset.endpoint, { method: 'POST', body: f, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(String(res.status));
        trackQuote(need, 'form');
        form.reset();
        if (done) { done.hidden = false; done.focus(); }
      } catch {
        if (fail) fail.hidden = false;
      } finally {
        if (btn) btn.disabled = false;
      }
      return;
    }

    e.preventDefault();
    trackQuote(need, via);
    if (via === 'whatsapp' && form.dataset.whatsapp) {
      window.open(`https://wa.me/${form.dataset.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    } else {
      const subject = `Quote request: ${need || 'enquiry'}`;
      location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
    }
    if (done) { done.hidden = false; }
  });
}

/* ---------- reviews ----------
   The section stays hidden unless the third-party widget actually renders,
   so a blocked or broken widget never leaves an empty "What our customers
   say" heading. The script loads once the page has settled. */
function wireReviews() {
  const box = document.querySelector<HTMLElement>('[data-reviews]');
  const section = box?.closest<HTMLElement>('section');
  if (!box || !section) return;
  new MutationObserver((_, mo) => {
    if (box.querySelector('iframe, [class*="review"]')) { section.hidden = false; mo.disconnect(); }
  }).observe(box, { childList: true, subtree: true });
  const load = () => {
    const s = document.createElement('script');
    s.src = `https://reviews.starreviews.co.uk/js/v2/embed.js?id=${box.dataset.reviews}`;
    s.defer = true;
    box.append(s);
  };
  if (document.readyState === 'complete') setTimeout(load, 300);
  else addEventListener('load', () => setTimeout(load, 300), { once: true });
}

/* ---------- header: a hairline once you've scrolled ---------- */
function wireHeader() {
  const head = document.querySelector<HTMLElement>('.head');
  if (!head) return;
  const set = () => head.classList.toggle('is-scrolled', scrollY > 8);
  addEventListener('scroll', set, { passive: true });
  set();
}

/* ---------- Services dropdown: Escape closes it (it opens on hover or focus) ---------- */
function wireDrop() {
  const drop = document.querySelector<HTMLElement>('.nav-drop');
  if (!drop) return;
  const shut = () => drop.classList.add('is-shut');
  const reset = () => drop.classList.remove('is-shut');
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') shut(); });
  drop.addEventListener('mouseleave', reset);
  drop.addEventListener('focusout', (e) => { if (!drop.contains(e.relatedTarget as Node)) reset(); });
}

/* ---------- menu: close on Escape or when a link is chosen ---------- */
function wireMenu() {
  const menu = document.querySelector<HTMLDetailsElement>('.menu');
  if (!menu) return;
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary')?.focus(); } });
  menu.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) menu.open = false; });
}

wireHeader();
wireMenu();
wireDrop();
wireFilters();
wireViewer();
wireQuote();
wireReviews();
wireAnalytics();
