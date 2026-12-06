# Crown Point Glass — website

The site for **Crown Point Glass Limited**: glaziers, glass manufacturers and
locksmiths in Denton, covering Greater Manchester and Cheshire, with a 24/7
emergency call-out.

It's a fast static site built with [Astro](https://astro.build). Every word,
number and photo comes from the plain-text files in [`content/`](content/),
checked when the site builds, so a typo fails the build instead of breaking
the live site. It follows the same setup as the
[`rannys`](https://github.com/KyleLookingAround/rannys) site, including its
photo pipeline, visitor stats, swipe photo viewer and editor publish status.

---

## What makes it work for this kind of business

**Someone with a smashed window at 2am should find the number in under a
second.** Everything else follows from that.

- **The 24/7 number is impossible to miss.** The home page opens with two
  panels: a gold one ("Need help right now? Call us.") with the number in
  very large type, and a plain one for free quotes. The number is also in a
  full-width gold bar at the top of every page (the whole bar is one big tap
  target), in the closing band, and on phones in a bar fixed to the bottom of
  the screen with **Call 24/7** as its biggest button.
  Gold is used for the emergency line **and nothing else**, so it's always the
  brightest thing on screen.
- **Light, calm and readable:** white backgrounds, near-black text, 18px body
  copy, 48–60px tap targets, strong focus outlines and support for
  reduced motion, high contrast and forced colours. Automated
  [axe](https://github.com/dequelabs/axe-core) checks report **zero
  violations** (WCAG 2.2 AA plus best practice) on every page, on desktop and
  phone.
- **WhatsApp everywhere:** a floating button on larger screens, a button in
  the phone bar, and in the top panel.
- **Real photos.** Every photo is a genuine Crown Point job, taken from the
  current website: installs, balustrades, the shopfront fit and the Denton
  works. The gallery has filters and a swipeable full-screen viewer.
- **The same web addresses as the old site.** `/glazing/`, `/repairs/`,
  `/window-door-installations/`, `/24-7-emergency-callout/`,
  `/glass-manufacturing/`, `/balustrades/`, `/locksmithing/`, `/gallery/` and
  `/contact/` all match the current WordPress site exactly, so Google
  rankings and existing links carry over when the domain is switched.
- **A quote form that works with no backend.** Customers fill it in, then tap
  **Send by email** or **Send on WhatsApp**. Their app opens with the message
  already written out. Add a form-service endpoint later if you'd rather
  receive submissions directly (see below).
- **Search engines:** each service has its own page and title, plus
  local-business (`Locksmith`) data, `Service` and breadcrumb data, and FAQ
  data. Link previews use a real photo cropped to 1200×630.
- **Fast:** photos are converted to small WebP copies at build time (a phone
  downloads about 30 KB per photo instead of the full-size original). There's
  one small script, and every page works with JavaScript switched off.

---

## Where the content came from

**Nothing on the site is made up.** Every claim, heading and paragraph is
taken from the business's current website (crownpointglass.co.uk, September
2026 rebuild) or its Instagram, checked December 2026. Please keep it that
way: only add something the business has said or confirmed.

| Content | Source |
|---|---|
| Home page text | The live home page, plus lines from the emergency, contact and glass manufacturing pages |
| The seven service pages | The matching live page for each (same web address) |
| Page titles and descriptions | Reworded from the live site's, keeping the towns each page targets (Salford, Tameside, Stockport, Macclesfield) so search rankings carry over |
| FAQ answers | Statements on the live service pages; nothing from the older site |
| Areas (Denton, Tameside, Stockport, Salford, Manchester, Macclesfield, Cheadle, Oldham, Cheshire, Greater Manchester) | Named in the live site's text and page titles |
| Phone numbers, email, WhatsApp | The live site and Instagram |
| Photos | The live site's gallery and pages. Captions only describe what's in the picture |
| Company number 14725550 | Companies House |

In short:

- the phone numbers, the email address, WhatsApp, and the Denton base
- the seven services and their wording
- the **6 year insurance-backed guarantee** and the **on site within 1 hour**
  emergency promise
- the Assure Certified Installer accreditation
- the black-and-gold brand (from the logo and Instagram posts)

### Things to confirm before launch

- **Street address.** The business is shown as "Denton" only. To publish the full address, fill in
  `street` and `postcode` in `content/settings.yml`. The footer and Google
  data update automatically.
- **Older claims taken out.** The previous version of this repo quoted figures
  from an older site that the current site no longer mentions: a £160 + VAT
  out-of-hours call-out charge, "no call-out charge on locksmith work",
  "Heritage composite doors only" and a three-week installation turnaround.
  They've been left out so nothing out of date gets published. The same goes
  for older FAQ answers about payment methods, fitting items supplied by
  someone else, and getting into a lock without replacing it. Add any that
  are still true to `content/faq.yml`.
- **Reviews.** The old site's Star Reviews widget id is set
  (`starReviewsId`). The reviews section only appears once the widget has
  actually loaded, so it never shows an empty heading. Clear the id to remove
  it.
- **Facebook.** The Facebook page still trades as "secure24glazing". Worth
  deciding which name leads.

---

## Editing the site

### The easy way: `/admin/`

Go to **crownpointglass.co.uk/admin/** and sign in with GitHub. Every page is
a simple form. Saving commits to the repo, and the site rebuilds itself about
a minute later. A banner in the editor says whether the last save actually
went live, or whether the build failed (the old site then stays up).

### The direct way: edit the YAML

| File | Controls |
|---|---|
| `content/settings.yml` | Phone numbers, WhatsApp, email, address, areas, socials, stats, reviews |
| `content/home.yml` | The home page, top to bottom |
| `content/services.yml` | The seven service pages (one entry each) |
| `content/gallery.yml` | Photos, captions and filter tags |
| `content/faq.yml` | The FAQ page |
| `content/contact.yml` | The contact / free quote page |

### Adding a photo

1. Put the photo in `public/assets/photos/` (or upload it in `/admin`). A
   phone photo straight off the camera is fine.
2. Add a line to `content/gallery.yml`:
   ```yaml
   - { src: "/assets/photos/new-door.jpg", caption: "Grey composite door, Hyde", tags: [doors] }
   ```
   Tags: `windows · doors · bifolds · balustrades · commercial · works · emergency`.
   They decide the gallery filter and which service pages show the photo.

Web-sized copies are made automatically on every build (`scripts/images.mjs`,
written to `public/assets/_w/`, not committed).

### Visitor stats (not switched on yet)

The site is ready for analytics but sends nothing until you turn it on. Set
`goatcounter` in `content/settings.yml` to a GoatCounter site code. You
then see page views **plus the actions that bring in work**: calls (24/7 line
vs office, and where on the page they tapped), WhatsApps, emails, quote-form
sends by job type, and photos viewed. No cookies, so no cookie banner.

### Receiving the form directly (optional)

Paste an endpoint from Formspree, Web3Forms, Basin or similar into
`formEndpoint` in `content/settings.yml`. The form then posts in the
background and shows a thank-you message. If sending fails, it tells the
customer to ring instead.

---

## Running it locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # writes dist/
npm run preview  # serve the built site
```

Node 20+.

## How it's put together

```
content/              the site's words, numbers and photo list (YAML)
src/
  content.config.ts   schemas: what each content file may contain
  lib/site.ts         phone/WhatsApp links, structured data
  lib/img.ts          responsive <img> attributes from the photo manifest
  layouts/Base.astro  shell: emergency bar, header, footer, phone action bar
  components/         Gallery, CallButtons, CtaBand, Icon
  pages/              index · [service] (one page per service) · gallery ·
                      faq · contact · 404
  scripts/            app.ts (filters, quote form, reviews), viewer.ts (photo
                      viewer), analytics.ts (GoatCounter events)
scripts/images.mjs    makes web-sized photo copies before each build
public/
  styles.css          the whole stylesheet (system described at the top)
  admin/              the /admin editor + publish status
  assets/             photos, logos, icons, fonts
```

## Deployment

`.github/workflows/deploy.yml` builds and publishes to **GitHub Pages** on
every push to `main`. `ci.yml` runs the build on pull requests.

**[LAUNCH.md](LAUNCH.md) is the step-by-step checklist** for getting access
to the domain and switching it from the old site to this one without losing
email or Google rankings.

Nothing changes for visitors until DNS is switched. The current site keeps
serving until then.

## Quote form, Google tag and privacy page

- **Quote form on every page.** The closing band of every page carries the
  same form as the contact page (`src/components/QuoteForm.astro`). Until
  `formEndpoint` is set in `content/settings.yml` it opens the visitor's email
  app or WhatsApp with the message written out. Set `formEndpoint` to a form
  service address and it sends directly instead.
- **Google tag.** `googleTag` in `content/settings.yml` holds the tag ID the
  previous website used. It loads only on the real domain, and stores cookies
  only if the visitor accepts in the cookie bar (Google consent mode). It
  reports `call_click`, `whatsapp_click`, `email_click` and `generate_lead`
  events; the conversions in Google Ads need to be pointed at these.
- **Privacy & cookies** (`/privacy/`) describes what the website does and
  rewrites itself from the settings. The business should read it before launch.
