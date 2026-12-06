# Switching crownpointglass.co.uk to this site

This is a checklist for replacing the current WordPress site with this one,
without losing email, Google rankings or control of the domain.

## What's there now (looked up 6 December 2026)

| Thing | Where it is | Who controls it |
|---|---|---|
| **Domain registration** | GoDaddy (registered 3 April 2023, **renews 3 April 2027**) | Your cousin's GoDaddy account |
| **DNS (nameservers)** | `ns1–ns4.stackdns.com`: **20i** hosting, via whoever built the WordPress site | Whoever has the 20i / StackCP login, probably the web designer |
| **Current website** | 20i hosting, `185.151.30.174` | Same 20i account |
| **Email @crownpointglass.co.uk** | `mx.stackmail.com` (20i mail) | Same 20i account |
| **Email @crownpointglass.com** (the advertised `info@` address) | A separate domain: GoDaddy DNS, Proofpoint mail | Not affected by any of this |

The key point is that **owning the domain at GoDaddy isn't the same as
controlling where it points.** Right now the 20i account decides that. Two
logins matter:

1. **GoDaddy:** your cousin's account, which owns the name.
2. **20i:** whoever set up the WordPress site, which controls the DNS, the
   current site and any `.co.uk` mailboxes.

## Step 1: Make sure you have access (do this first, change nothing yet)

- [ ] **Your cousin logs in to GoDaddy** and confirms `crownpointglass.co.uk`
      is in their account. Turn on **auto-renew** (it expires 3 April 2027)
      and check the card on file. Ideally, add you as a **delegate** (GoDaddy →
      Account Settings → Delegate Access) so you can manage DNS without their
      password.
- [ ] **Find out who has the 20i login.** Probably the web designer who built
      the September 2026 WordPress site. Ask them for either the login, or an
      export of the DNS zone and a list of any `@crownpointglass.co.uk`
      mailboxes.
- [ ] **Ask the business: does anyone use an `@crownpointglass.co.uk` email
      address?** The DNS has mail set up for it. If someone does, it must
      keep working (see Step 3).
- [ ] **Back up the old site** (ask the designer for a WordPress export, or
      at least keep a copy of the pages). This site already holds all its text
      and photos, but a backup costs nothing.

## Step 2: Get GitHub ready (no visitor sees anything yet)

- [ ] Merge this branch into `main`, and set repo **Settings → Pages →
      Source = GitHub Actions**. The **Build & deploy** workflow then
      publishes on every push.
- [ ] **Verify the domain with GitHub** (stops anyone else's GitHub site
      claiming it): GitHub → your profile **Settings → Pages → Add a domain**
      → `crownpointglass.co.uk`. It gives you a `TXT` record. Add it in DNS
      (Step 3 lists it) and press **Verify**. Adding a `TXT` record doesn't
      affect the current site or email.
- [ ] Don't set the custom domain on the repo until Step 3. Until then the
      new site can be previewed at
      **https://kylelookingaround.github.io/crown-point-glass/**. That
      preview copy is hidden from search engines, and its `/admin/` editor
      only works properly once the real domain is in place.

## Step 3: Point the domain here

Pick **one** of these:

### Option A (recommended): move DNS to your cousin's GoDaddy account

This takes the domain out of the web designer's hands for good.

1. In 20i, export or write down **every** DNS record, especially `MX`,
   `TXT` (SPF), and any `CNAME`s for mail or other services.
2. In GoDaddy → **DNS → Manage zones**, recreate the mail records exactly as
   they were:
   - `MX  @  10  mx.stackmail.com` (only while the 20i mailboxes are still in
     use)
   - `TXT @  v=spf1 include:spf.stackmail.com a mx -all`
3. Add the website records:

   | Type | Name | Value |
   |---|---|---|
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | AAAA | @ | 2606:50c0:8000::153 |
   | AAAA | @ | 2606:50c0:8001::153 |
   | AAAA | @ | 2606:50c0:8002::153 |
   | AAAA | @ | 2606:50c0:8003::153 |
   | CNAME | www | kylelookingaround.github.io |
   | TXT | _github-pages-challenge-kylelookingaround | *(the value GitHub gave you)* |

4. In GoDaddy, change the **nameservers** from `stackdns.com` to **GoDaddy's
   default nameservers**. The change takes effect over a few hours.

### Option B: leave DNS at 20i

Ask whoever has the 20i login to replace the `A`/`AAAA` records for `@` with
the GitHub ones above, set `www` to a `CNAME` for
`kylelookingaround.github.io`, add the GitHub `TXT` record, and **leave the
mail records alone**. It's quicker, but the designer keeps control.

## Step 4: After the switch

- [ ] In repo **Settings → Pages → Custom domain**, enter
      `crownpointglass.co.uk` and save. GitHub checks the DNS and issues
      the HTTPS certificate.
- [ ] Tick **Enforce HTTPS** once the
      certificate is issued (can take up to an hour after DNS updates).
- [ ] Check `https://crownpointglass.co.uk/`, `https://www.crownpointglass.co.uk/`,
      `/glazing/`, `/repairs/` and `/contact/` all load. They're the same
      addresses as the old site, so Google's links keep working.
- [ ] Send a test email to any `@crownpointglass.co.uk` mailbox, and one to
      `info@crownpointglass.com`.
- [ ] **Google Search Console:** add the domain, then submit
      `https://crownpointglass.co.uk/sitemap-index.xml`. The old site's
      `sitemap_index.xml` will go, and that's fine.
- [ ] **Google Business Profile:** make sure the website link is
      `https://crownpointglass.co.uk/`, and the phone numbers match.
- [ ] Once everything's confirmed (give it a couple of weeks), the 20i
      **website** hosting can be cancelled. Keep the 20i **email** until any
      `.co.uk` mailboxes have been moved, if there are any.

## If something goes wrong

Put the old `A`/`AAAA` records back (`185.151.30.174` / `2a07:7800::174`), or
put the nameservers back to `ns1–ns4.stackdns.com`. The old WordPress site
keeps running on 20i until its hosting is cancelled, so going back is
immediate.
