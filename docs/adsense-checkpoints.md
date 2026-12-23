# Paste Kaomoji — AdSense & Monetization Checkpoints

**Site:** https://pastekaomoji.com/ · **Repo:** `D:\2026SEO Projects\shahiddevpk\kaomoji` (Astro 7.4.4 static + Preact + Tailwind CSS, hosted on Vercel)
**Audit date:** 23 Dec 2026 (PKT / UTC+5) · **Repo HEAD at audit:** `80572f1` (23 Dec 2026, 13:23 PKT, "fix and update google adsense check points"), working tree clean
**Sources:** Class 33 + Class 36 notes, the 2024 → Dec 2026 corrections, the repo source files (read-only), and live HTTP checks of all 119 sitemap URLs plus `/ads.txt`, `/robots.txt`, pagination and 404.
**Mode:** Read-only audit. No existing repo file was edited. This file is the only new file.

> Legend: `[x]` = **PASS** · `[ ]` = **FAIL** (must fix) · `[!]` = **WARN** (should fix / verify) · `[ ] MANUAL` = dashboard / off-repo check that code cannot verify · **N/A** = not applicable to this site.

---

## 1. Executive Summary

| Status | Count |
|---|---:|
| ✅ PASS | **43** |
| ❌ FAIL | **0** |
| ⚠️ WARN | **9** |
| 🔧 MANUAL | **14** |
| ➖ N/A | **5** |
| **Total checkpoints** | **71** |

**Bottom line:** The technical AdSense basics are in place. `/ads.txt` is valid, `robots.txt` allows the ad crawlers, the AdSense loader and `ca-pub-1493183147218727` are on 114 of the 119 sitemap pages (the 5 trust pages are intentionally ad-free), all 5 trust pages return HTTP 200, there is no copy protection, no `noindex` on content pages, no `nofollow` on internal links, and no affiliate links. **Nothing is a hard FAIL.**

The open items are:
1. **CMP (TCF v2.3):** No CMP markup is in the static HTML. Google's CMP is injected by `adsbygoogle.js`, so only the AdSense dashboard can confirm it is switched on. The `/privacy/` page already *says* EEA/UK/CH visitors see a Google-certified consent message, so that claim has to be true.
2. **GA4 is missing.** This is fine for AdSense, but it is needed later for Journey by Mediavine / Ezoic traffic proof.
3. **No "Manage consent" / privacy-choices trigger** in the footer.
4. **`/privacy/` does not name GDPR, CCPA/CPRA or consent withdrawal.** The substance is covered through "EEA, UK, and Switzerland" and "U.S. states".
5. **Auto Ads placement risk** next to copy buttons. This is controlled in the dashboard.
6. **`/contact/` has no form.** It offers `mailto:` and a phone link and says openly that there is no form. That is acceptable, but email delivery still needs a manual test.
7. Small consistency issues: the `/terms/` intro still says "September 25, 2026" while the page body says "October 21, 2026", and the `google-adsense-account` meta tag is output twice.

> **Note on earlier readiness notes:** The earlier Class 33/36 readiness check said the privacy page had no GDPR/CCPA/DoubleClick coverage and that `/contact/` had a working `<form>`. Neither is true of the current code or live site. The privacy page was updated (effective 20 Oct 2026), and `/contact/` states "There is no contact form". This file reflects the **current** state.

---

## 2. Grouped Checklists with Evidence

### 2.1 ads.txt

- [x] **PASS: `ads.txt` exists and is served.** There is no `public/ads.txt`. The file is generated at build time by `src/pages/ads.txt.ts:4-6` from `lib/ads.ts:40-42`. `dist/ads.txt` exists (59 bytes). Live `https://pastekaomoji.com/ads.txt` returns **HTTP 200**, `content-type: text/plain; charset=utf-8`.
- [x] **PASS: Exact line.** Live bytes are exactly `google.com, pub-1493183147218727, DIRECT, f08c47fec0942fa0\n` (59 bytes). There is one line, no BOM, no duplicates, no trailing spaces, and a single trailing LF. The publisher ID comes from `lib/ads.ts:17` (`ADSENSE_PUBLISHER_ID = "pub-1493183147218727"`) and the cert ID from `lib/ads.ts:27`.
- [x] **PASS: Conditional emission is safe.** `src/pages/ads.txt.ts:6` only emits the file when `isAdSenseEnabled()` (`lib/ads.ts:30-35`) is true. The real ID is set, so the file is emitted.

### 2.2 robots.txt

- [x] **PASS: Ad crawlers explicitly allowed.** `public/robots.txt:5-9` lists `Mediapartners-Google`, `Google-Display-Ads-Bot`, `AdsBot-Google` and `AdsBot-Google-Mobile` with `Allow: /`. Live `https://pastekaomoji.com/robots.txt` returns **HTTP 200** (894 bytes) and matches the repo file.
- [x] **PASS: Sitemap declared.** `public/robots.txt:27` has `Sitemap: https://pastekaomoji.com/sitemap.xml`.
- [x] **PASS: CSS/JS and core pages are not blocked.** The only disallows are `/search`, `/api/`, `/search-data/` (`public/robots.txt:12-14, 19-21`) and the query patterns `/*?*q=`, `/*?*tag=`, `/*?*filter=`, `/*?*mood=` (`:22-25`). `/_astro/` assets are crawlable. Pagination `/page/n/` is deliberately left crawlable (`:10-11`) so crawlers can read its `noindex`.
- [x] **PASS: `AhrefsBot` is NOT blocked.** No `AhrefsBot` rule exists, which matches the 2026 correction (do not block it).

### 2.3 AdSense script & `<head>`

- [x] **PASS: AdSense code present with the correct client ID.** `components/ads/adsense-script.tsx:3` builds `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1493183147218727`. It is injected from the single layout `src/layouts/Base.astro:32` (`{serveAds ? <AdSenseScript /> : null}`). `src/layouts/` contains only `Base.astro`, so there is no second layout that could double-load it.
- [x] **PASS: `async` + `crossorigin="anonymous"`.** The injected script sets `s.async=!0; s.crossOrigin="anonymous"` (`components/ads/adsense-script.tsx:14`). Live homepage HTML confirms this.
- [x] **PASS: No duplicate `adsbygoogle.js` loads.** Live crawl: the loader appears exactly once on 114 pages and zero times on the 5 trust pages. There is no duplicate.
- [x] **PASS: Trust pages are ad-free by design.** `lib/ads.ts:51-58` lists `/about`, `/contact`, `/privacy`, `/terms`, `/disclaimer` and `/search`, and `:67` also covers `/page/` slices. `src/layouts/Base.astro:22` applies this. Live: `/about/`, `/contact/`, `/privacy/`, `/terms/`, `/disclaimer/` and `/cute-kaomoji/page/2/` have no AdSense loader. Good for policy and UX.
- [x] **PASS: Ownership meta present.** `<meta name="google-adsense-account" content="ca-pub-1493183147218727">` appears on every live page.
- [!] **WARN: `google-adsense-account` meta is duplicated on ad-served pages.** It is output by `lib/root-metadata.ts:62-64` **and** by `components/ads/adsense-script.tsx:17`. Live homepage, category, guides and blog pages show it twice; trust pages show it once. This is harmless, but it is untidy. *Fix (later, optional):* remove it from one of the two places.
- [!] **WARN: Delayed loader instead of a static `<script async src>`.** `components/ads/adsense-script.tsx:8-14` loads `adsbygoogle.js` on the first scroll/tap/key/mouse move, or about 4 s after `load`, to protect LCP. This is fine for performance. Because Google's CMP is delivered through `adsbygoogle.js`, confirm in a real browser (EEA/UK VPN or the CMP preview) that the consent message still appears promptly. Site verification does not depend on it, because the meta tag and the HTML verification file are present.

### 2.4 Consent / CMP (TCF v2.3, mandatory since 1 Mar 2026 for EEA/UK/CH)

- [!] **WARN: CMP cannot be confirmed from code.** Repo search of `src/`, `lib/`, `components/`, `views/`, `data/`, `public/` for `googlefc`, `fundingchoices`, `__tcfapi`, `iabtcf`, `cmp` and cookie-banner/consent UI found **no CMP implementation**. The only hits are the comment `lib/ads.ts:10-13` and privacy text. Live crawl of all 119 URLs: **0** hits for `googlefc|fundingchoices|__tcfapi`. This is expected, because Google Privacy & Messaging injects the CMP through `adsbygoogle.js` and needs no extra code. **It must be enabled and published in the AdSense dashboard** (see MANUAL M3).
- [x] **PASS: Developer intent documented.** `lib/ads.ts:10-13` records that the certified CMP is the "European regulations" message under AdSense → Privacy & messaging, and that pastekaomoji.com must be included in that message.
- [ ] **MANUAL: Verify the CMP is live** (M3 below). The privacy page claims it (`views/privacy/page.tsx:83-91`), so an unpublished message would make the policy inaccurate.

### 2.5 Analytics & Search Console verification

- [x] **PASS: Google Search Console verification.** `<meta name="google-site-verification" content="google991fcccf4c181387">` is on all live pages, from `lib/root-metadata.ts:56-60`. The HTML file `public/google991fcccf4c181387.html` is live at `https://pastekaomoji.com/google991fcccf4c181387.html` (**HTTP 200**).
- [!] **WARN: No GA4 / analytics installed.** Repo search found no `gtag`, `googletagmanager`, GA4 `G-` ID, Vercel Analytics or Speed Insights. Live homepage has none. `views/privacy/page.tsx:27` correctly says "The site does not embed analytics." This is **not an AdSense requirement**. It matters for growth: Journey by Mediavine (5,000 Tier-1 sessions/mo) and Ezoic (250K MAU) expect traffic history. *Fix (later):* add GA4 in `Base.astro` `<head>`, respect consent mode for EEA/UK/CH, and update `/privacy/` to disclose analytics.

### 2.6 Ad units, placement, CLS & accidental-click safety

- [x] **PASS: Manual ad unit is CLS-safe and kept away from copy grids (prepared, not active).** `components/ads/footer-ad.tsx:34-49` renders one labelled "Advertisement" `<aside>` after the content and before the footer, with `style={{ minHeight: 304, contain: "layout" }}` (`:39`) and `<ins class="adsbygoogle" style={{ display: "block", minHeight: 280 }}` (`:42-48`). The comment at `:9-11` says it is kept clear of the copy grids and footer navigation.
- [x] **PASS: No manual unit is rendered yet.** `ADSENSE_FOOTER_SLOT = ""` (`lib/ads.ts:24`), and `footer-ad.tsx:17,31` returns `null` while it is empty. Live crawl: **0** `<ins class="adsbygoogle">` across 119 pages. So there is currently no manual-unit CLS.
- [!] **WARN: Auto Ads placement risk.** `lib/ads.ts:20-22` notes that Auto ads can be switched on from the dashboard without a code change. Auto Ads may insert in-page, anchor or vignette ads next to **Copy** buttons, which risks accidental clicks and CLS on a tap-heavy tool site. Live serving currently depends on the dashboard and approval status, which code cannot see. *Fix:* in AdSense → Ads → By site → pastekaomoji.com, turn off anchor/vignette formats or exclude ad-heavy areas. Better: use only the prepared footer unit (`ADSENSE_FOOTER_SLOT`) below the content.
- [ ] **MANUAL: Check live ad rendering and Auto Ads settings after approval** (M6).

### 2.7 Trust & legal pages

| Page | Live status | Source |
|---|---|---|
| /about/ | HTTP 200 | `src/pages/about/index.astro` → `views/about/page.tsx` |
| /contact/ | HTTP 200 | `src/pages/contact/index.astro` → `views/contact/page.tsx` |
| /privacy/ | HTTP 200 | `src/pages/privacy/index.astro` → `views/privacy/page.tsx` |
| /terms/ | HTTP 200 | `src/pages/terms/index.astro` → `views/terms/page.tsx` |
| /disclaimer/ | HTTP 200 | `src/pages/disclaimer/index.astro` → `views/disclaimer/page.tsx` |

**About**
- [x] **PASS: Real owner named, honest story.** `views/about/page.tsx:73-85` has "Who runs Paste Kaomoji — Hi, I'm Muhammad Shahid. I build and run Paste Kaomoji as an independent project…". Live `/about/` shows the same text, and Person JSON-LD (`"name":"Muhammad Shahid"`) is present. There is no fake foreign persona.
- [x] **PASS: Transparency / editorial standards and attribution.** `views/about/page.tsx:57-72` credits the MIT-licensed kaomoji-collection and explains the curation. `:86-111` lists "How faces are reviewed" (one mood per page, family-friendly, English meanings, tested on devices). `:33-35` discloses AdSense ads.

**Contact**
- [x] **PASS: Working contact channels, honestly described.** `views/contact/page.tsx:18-23` has `mailto:hello@pastekaomoji.com`, and `:26-28` has a `tel:` link. Live `/contact/` contains both.
- [!] **WARN: No contact form (and no dead stub).** `views/contact/page.tsx:29-30` says "There is no contact form, account system, or chat on pastekaomoji.com." Repo search found no `<form>` other than the search box (`components/kaomoji/search-box.tsx:190`). Class 33 recommended a functional form, but AdSense does not require one as long as a working contact method exists. Email plus phone is acceptable. *Optional:* add a static form with a serverless handler later. Do **not** add a form that does nothing.
- [x] **PASS: Honest response-time wording.** `views/contact/page.tsx:74-79`: "small editorial site… Most messages get a reply within a few business days."
- [ ] **MANUAL: Confirm `hello@pastekaomoji.com` receives mail** (M7).

**Privacy**
- [x] **PASS: AdSense, cookies and third-party vendors disclosed.** `views/privacy/page.tsx:55-64`: "uses Google AdSense… Third-party vendors, including Google, use cookies… web beacons and IP addresses… publisher ID pub-1493183147218727… ads.txt".
- [x] **PASS: Google advertising opt-out links.** `views/privacy/page.tsx:66-81` links `https://adssettings.google.com/`, `https://www.aboutads.info/choices/` and `https://policies.google.com/technologies/partner-sites`. All three are present on live `/privacy/`.
- [x] **PASS: EEA / UK / Switzerland consent section.** `views/privacy/page.tsx:83-91`: "Consent in the EEA, UK, and Switzerland… Google-certified consent message… accept, refuse, or manage".
- [x] **PASS: US state privacy choices.** `views/privacy/page.tsx:92-102`: opt-out of sale/sharing for personalized advertising, plus "We do not sell personal information for money".
- [x] **PASS: Analytics disclosure, contact method, children, hosting, effective date.** `:27` says no analytics. `:110-121` gives the email contact. `:103-107` covers children under 13. `:129-136` covers Vercel hosting logs. `:12, 19-21` shows "Effective October 20, 2026".
- [!] **WARN: GDPR, CCPA/CPRA and "withdraw consent" are not named explicitly.** Live `/privacy/` has 0 occurrences of "GDPR", "CCPA", "CPRA", "DoubleClick" or "withdraw". The rights are described in substance, but naming them is clearer for reviewers and users. DoubleClick is covered indirectly through "Google's use of advertising cookies". *Fix (later):* add a short line such as "Under the GDPR / UK GDPR you may withdraw or change consent at any time via the consent message", and "California (CCPA/CPRA) residents…". Also explain how to reopen consent choices.

**Terms**
- [x] **PASS: No fake refund/shipping clauses.** `views/terms/page.tsx` has no "14-day", refund, return or shipping text. It is written for a free tool: using the site (`:14-27`), the faces (`:28-38`), acceptable use (`:39-45`), advertising (`:53-61`), no warranty (`:68-74`).
- [x] **PASS: Honest copyright / curation wording.** `views/terms/page.tsx:28-38` says the site "does not claim an exclusive right in those characters", claims only its own presentation, and credits the MIT source. There is no "AI-generated content, all rights reserved" claim.
- [!] **WARN: Terms date mismatch.** The page intro in `lib/site.ts:3553` says "effective September 25, 2026", but the body says "Effective October 21, 2026" (`views/terms/page.tsx:13`). Live `/terms/` shows both dates. (The meta description itself, `lib/site.ts:3551`, has no date.) *Fix (later):* align the intro at `lib/site.ts:3553` to October 21, 2026.

**Footer, cookie policy, affiliates, disclaimer**
- [x] **PASS: Footer links to all trust pages.** `components/layout/footer.tsx:43-45, 87-98` renders the "Site" group from `pagesByGroup("trust")`. Live footer "Site" links: Home, About, Contact, Privacy, Terms, Disclaimer.
- [!] **WARN: No Cookie Policy page and no "Manage consent" / "Privacy choices" trigger in the footer.** No cookie-policy link or consent re-open control exists in `components/layout/footer.tsx`. *Fix (later):* once the Google CMP is live, add a footer link/button that reopens the Google consent message. Google Privacy & Messaging provides a way to revoke consent. Optionally add a short Cookie section to `/privacy/`.
- [x] **PASS: Disclaimer page covers advertising.** `views/disclaimer/page.tsx:45-58` says ads are served by Google AdSense, are chosen by Google, and are not an endorsement.
- [➖] **N/A: Amazon / affiliate disclosure.** Repo search of `src/`, `lib/`, `components/`, `views/`, `data/` found **no** Amazon, `amzn.`, affiliate, Donorbox, Ko-fi or Ezoic links. The only "affiliate" hits are "not affiliated" statements (`views/about/page.tsx:68`, `views/disclaimer/page.tsx:72`). Live crawl: 0 Amazon links. If affiliate links are ever added, add the disclosure "As an Amazon Associate I earn from qualifying purchases."

### 2.8 Navigation & UX

- [x] **PASS: Clean header.** `components/layout/site-header.tsx:97-147`: a search box, Guides/Blog links (desktop), an "All categories" menu button (`:119-136`), a "Copy a face" CTA and a horizontal category strip. Live header has 21 links. It is structured, not cluttered, and trust pages sit in the footer, as Class 33 advised.
- [x] **PASS: Mobile navigation.** The menu button shows "Menu"/"Close" on small screens (`:134`), and the category strip is hidden below `sm` (`:146`).
- [x] **PASS: No dead links.** Live crawl of 119 pages found **0** `href="#"`. The only hash links are the skip link `#content` (`src/layouts/Base.astro:36`) and the in-page CTA `#faces`, whose target `id="faces"` exists on the homepage. Unknown URLs return HTTP 404 (`/404-xyz/` → 404).
- [x] **PASS: HTTPS and host canonicalization.** `http://pastekaomoji.com/` → 308 → `https://pastekaomoji.com/`. `https://www.pastekaomoji.com/` → 308 → apex.

### 2.9 Technical SEO & content quality

- [x] **PASS: `noindex` only where appropriate.** None of the 119 sitemap URLs is `noindex`. `noindex, follow` appears only on pagination `/cute-kaomoji/page/2/` (rule `lib/seo.ts:28-33`) and on the 404 page (`views/not-found.tsx:7`). `lib/site.ts` has no per-page `robots` override.
- [x] **PASS: Canonicals.** `astro.config.mjs` sets `site: "https://pastekaomoji.com"` and `trailingSlash: "always"`. Canonicals are emitted by `lib/head.ts:50` from `lib/seo.ts:24-26, 45-47`. Live: all 119 sitemap URLs have a self-referencing canonical, with 0 mismatches.
- [x] **PASS: Sitemap.** Live `/sitemap.xml` returns **HTTP 200** with **119 URLs**: 14 guide articles, 21 blog posts, 5 trust pages, and 79 other pages (home, `/guides/`, `/blog/`, category and tool pages). It is generated by `src/pages/sitemap.xml.ts` → `views/sitemap.ts`. Pagination pages are correctly excluded.
- [x] **PASS: All sitemap URLs return 200.** Crawl result: 119/119 HTTP 200.
- [x] **PASS: No thin/stub/TODO content detected.** 0 hits for "lorem ipsum", "TODO", "coming soon" or "placeholder text". The lowest prose word counts (paragraphs, headings and list items inside `<main>`) are contact 306, terms 441, disclaimer 444, funny-emoji 545 and cat-emoji 576. Category pages also carry large face grids, which is the core utility.
- [x] **PASS: Internal links are not `nofollow`.** Live crawl: 0 `rel="nofollow"` across 119 pages. The link component `components/link.tsx:12-14` adds no `rel`.
- [x] **PASS: No copy protection.** `src/styles.css:383` uses `user-select: all` on faces, which *helps* selection. There is no `user-select: none`, `.select-none`, `oncopy` or `oncontextmenu` anywhere, and 0 hits live. The `preventDefault()` calls in `components/kaomoji/copy-button.tsx:41`, `components/kaomoji/copy-provider.tsx:235` and `components/kaomoji/favorites-store.ts:105` are click handlers for the copy/favorite buttons, not copy blocking.
- [x] **PASS: No external image hotlinking or scraped retailer images.** Live crawl: **0** `<img>` tags across 119 pages. Faces are Unicode text, and `public/` holds only local `og.png`, icons and `logo.svg`.
- [x] **PASS: No video embeds.** Live crawl: 0 `<iframe>`/`<video>` and no YouTube embeds, so there is no GSC "Video is not the main content" risk.
- [x] **PASS: Font/JS/CWV basics.** Fonts are self-hosted (`@fontsource-variable/geist`, `src/layouts/Base.astro:2-3`) with `font-display: swap` in the live CSS. CSS is inlined (`inlineStylesheets: "always"`). There is one small site script (`/_astro/Base.astro_astro_type_script_index_0_lang.B00YmwbQ.js`), and the AdSense bundle is delayed (see 2.3). Security headers come from `public/_headers:3-6`.

### 2.10 Off-repo / Manual dashboard checkpoints

- [ ] **MANUAL (M1): One AdSense account per publisher.** Confirm you have only one AdSense account and that pastekaomoji.com is added under **Sites** in it. Never create a second account.
- [ ] **MANUAL (M2): Identity, PIN, payments, tax.** Complete government photo ID verification if prompted (June 2026 rule), address PIN verification, and the payment profile. For any US tax interview (AdSense/Amazon W-8BEN), enter the real Pakistan TIN (**NTN or CNIC**). Do **not** uncheck "I have a Non-US TIN".
- [ ] **MANUAL (M3): Enable Google Privacy & Messaging CMP (TCF v2.3)** in AdSense → Privacy & messaging → European regulations. Include pastekaomoji.com, publish the message, and consider the US states message too.
- [ ] **MANUAL (M4): Policy center & ads.txt status.** Check AdSense Policy center (TCF consent errors moved there on 15 Oct 2026) and confirm `ads.txt` shows **Authorized** for pastekaomoji.com.
- [ ] **MANUAL (M5): Site approval status.** Check whether the site is "Ready", "Getting ready" or "Needs attention", and fix any Low value content / policy notes before requesting review again.
- [ ] **MANUAL (M6): Auto Ads / ad placement review.** After ads serve, check on mobile that no ad appears next to Copy buttons and that anchor/vignette ads do not cover the grids.
- [ ] **MANUAL (M7): Contact email delivery.** Send a test email to `hello@pastekaomoji.com` and confirm it arrives and gets answered.
- [ ] **MANUAL (M8): No invalid traffic.** Never click your own ads, and do not use proxies/VPNs or traffic exchanges. Avoid VPN during account login/verification.
- [ ] **MANUAL (M9): Consent UX check in browser.** From an EEA/UK/CH location or VPN, confirm the Google consent message appears, offers Accept / Refuse / Manage, and that refusing still lets users copy faces.
- [ ] **MANUAL (M10): Flipping rule.** If the site is ever sold, transfer only the domain, content and files, never your personal AdSense or Amazon account.
- [ ] **MANUAL (M11): Growth roadmap.** GA4 → **Journey by Mediavine** (5,000 monthly sessions from US/UK/CA/AU/DE/FR/NL, 4+ month domain, GA4 connected) → **Full Mediavine** ($5,000/yr ad revenue) or **Ezoic** (250K MAU, JS snippet, no nameserver change). Pinterest: 10 pins/day for 30 days.

### 2.11 Other monetization items

- [➖] **N/A: Donorbox / donations.** Not installed, and Pakistan payout is limited (needs Stripe/PayPal).
- [➖] **N/A: Ezoic / Mediavine code.** Not installed. Not needed until the thresholds above are met.
- [➖] **N/A: PayFast payment gateway checklist.** Only for PKR product sales. The site sells nothing.
- [➖] **N/A: Amazon Associates setup (Creators API, tracking IDs, OneLink).** No affiliate program is used on this site.

---

## 3. Priority Fix Queue

| Priority | Item | Where | Recommended action (do not apply without owner approval) |
|---|---|---|---|
| **P0 Critical** | CMP TCF v2.3 for EEA/UK/CH not verifiable in code; privacy page claims it exists | AdSense dashboard (M3, M9) | Publish the Google Privacy & Messaging "European regulations" message for pastekaomoji.com and test it from an EEA/UK location. |
| **P0 Critical** | Account-level compliance | AdSense dashboard (M1, M2, M4, M5) | Confirm a single account, ID/PIN/payment, `ads.txt` Authorized, and Policy center clean. |
| **P1 High** | Auto Ads could place ads near Copy buttons | AdSense → Ads → By site (M6) | Disable anchor/vignette or restrict placements. Prefer the prepared footer unit. |
| **P1 High** | No way to change/withdraw consent later | `components/layout/footer.tsx` | After the CMP is live, add a footer "Manage consent" / "Privacy choices" trigger. |
| **P2 Medium** | GDPR / CCPA/CPRA / withdrawal wording not explicit | `views/privacy/page.tsx:83-102` | Add explicit GDPR/UK GDPR and CCPA/CPRA naming plus how to withdraw consent. |
| **P2 Medium** | Terms intro date mismatch | `lib/site.ts:3553` (intro) vs `views/terms/page.tsx:13` | Change "September 25, 2026" to "October 21, 2026". |
| **P2 Medium** | Duplicate `google-adsense-account` meta | `lib/root-metadata.ts:62-64` + `components/ads/adsense-script.tsx:17` | Keep only one. |
| **P2 Medium** | Delayed AdSense loader vs CMP timing | `components/ads/adsense-script.tsx:14` | Verify in browser that the consent message shows promptly; otherwise load the script normally. |
| **P2 Medium** | Contact email delivery untested | `/contact/` (M7) | Send a test email. |
| **P3 Growth** | GA4 missing | `src/layouts/Base.astro` `<head>` | Add GA4 (consent-aware) and disclose it in `/privacy/`. Needed for Journey by Mediavine / Ezoic proof. |
| **P3 Growth** | Traffic growth | Off-repo (M11) | Pinterest 10 pins/day × 30 days plus keyword-gap content. |
| **P3 Growth** | Optional contact form | `views/contact/page.tsx` | Only if wanted; must have a real working handler. |

---

## 4. 2024 Course vs Dec 2026 Corrections & Do-Not-Do

| Topic | Class 33/36 said (Jan 2024) | Dec 2026 verified rule / fix | Do NOT do | pastekaomoji.com status |
|---|---|---|---|---|
| Multiple AdSense accounts | "Safe from same IP" | **1 AdSense account per publisher.** Add all sites inside one account. | Never open a second account. | MANUAL M1 |
| Cookie banner / GDPR | Complianz US-only banner | **TCF v2.3 mandatory since 1 Mar 2026** for EEA/UK/CH. Use Google Privacy & Messaging. TCF errors moved to Policy center on 15 Oct 2026. | Don't rely on a generic non-TCF banner. | WARN, MANUAL M3 |
| ID verification | Not mentioned | Since June 2026 Google may require **government photo ID**. | Don't ignore verification prompts. | MANUAL M2 |
| Revenue model | CPC focus | Per-impression (eCPM) since 2024; 80% after buy-side fee (~68% overall for Google Ads demand). | Don't judge RPM by old CPC logic. | Info |
| Article count / words / age | "30–50 posts × 1,000–1,500 words, 1 month old" | No official minimum. Tool sites are judged on utility, UX, navigation and helpful copy. | Don't pad thin essays or mass-produce AI posts. | PASS (119 URLs, utility + guides) |
| `ads.txt` | Not shown | Recommended: `google.com, pub-…, DIRECT, f08c47fec0942fa0`. Inaccurate entries violate policy. | Don't add wrong publisher IDs. | PASS |
| Re-applying | "Keep re-applying" | Fix root causes first. | Don't blindly resubmit. | MANUAL M5 |
| Terms: refund / AI copyright | Complianz "14-day refund"; "all rights reserved even if AI-generated" | Free tools must not show fake refund/shipping terms. Be honest about curation/copyright. | Don't add store refund clauses. | PASS |
| UAE geo-arbitrage | "UAE account pays higher" | Only with genuine residence/entity. | Don't misrepresent location. | MANUAL |
| Pakistan W-8BEN TIN | Uncheck "I have a Non-US TIN" | **Wrong.** Pakistan issues NTN (7 digits) / CNIC (13 digits). Enter the real TIN. | Don't uncheck it. | MANUAL M2 |
| Product images | "Grab Walmart/retailer photos from Google Images" | Copyright violation. Use Creators API, own or licensed images. | Don't download retailer images. | PASS (no images on site) |
| Amazon PA-API 5.0 | Use PA-API | Shut off 15 May 2026; replaced by **Creators API** (10 qualified sales / 30 days). | Don't build on PA-API. | N/A |
| Amazon disclosure | Old long paragraph | "As an Amazon Associate I earn from qualifying purchases." | Don't hide disclosure. | N/A (no affiliate links) |
| Amazon `?tag=` | Always append `?tag=` | Breaks URLs that already have `?`. Use `URL.searchParams.set('tag', id)`. | Don't string-append `?tag=`. | N/A |
| Virtual phone / VPN signup | Vyke / VPN toggle | Risky for verification. | Don't use VPN while logging into ad/affiliate accounts. | MANUAL M8 |
| Ezoic threshold | Easy entry | Since 19 Feb 2026 Ezoic needs **250,000+ MAU**. | Don't plan Ezoic for a small site. | N/A |
| Ezoic integration | Change 4 nameservers | Ezoic recommends **JS snippet**. Keeps Vercel DNS intact. | Don't move nameservers to Ezoic. | N/A |
| Upgrade path | AdSense → Ezoic | AdSense → **Journey by Mediavine** (5,000 Tier-1 sessions, 4+ months, GA4) → Mediavine / Ezoic. | — | GA4 missing (WARN) |
| Donorbox fee | 1.75% Standard | Standard is now **2.95%**; 1.75% only on $150/mo Pro. | Don't budget with 1.75%. | N/A |
| `AhrefsBot` block | Block AhrefsBot to hide backlinks | Doesn't hide data from other tools and blocks your own Ahrefs audits. | Don't block AhrefsBot. | PASS (not blocked) |
| YouTube screenshots "with credit" | Credit is enough | Credit does not waive copyright. | Don't reuse YouTube screenshots. | PASS (no embeds/images) |
| WP Copy Protection | Use plugin | Breaks the copy-paste product. | **Never** add copy protection. | PASS (none) |
| Web 2.0 / PBN | Mass Web 2.0 / PBN links | Link spam policy violation. | Don't build PBNs or mass Web 2.0. | MANUAL (off-site) |
| Self-clicking | Warning given | Invalid traffic = ban and $0 payout. | Never click own ads. | MANUAL M8 |
| Account flipping | Transfer domain/content only | Never transfer personal AdSense/Amazon accounts. | Don't hand over accounts. | MANUAL M10 |

---

## 5. WordPress → Astro + Preact Quick Mapping

| WordPress step (course) | Astro + Preact equivalent on pastekaomoji.com | Current state |
|---|---|---|
| WPCode header script | `src/layouts/Base.astro:32` → `components/ads/adsense-script.tsx` | Live (delayed loader) |
| `ads.txt` upload | Generated by `src/pages/ads.txt.ts` from `lib/ads.ts` (no `public/ads.txt`) | Live, valid |
| Complianz cookie banner | Google Privacy & Messaging (TCF v2.3) in AdSense, delivered by `adsbygoogle.js` | Verify in dashboard |
| Contact Form 7 | `mailto:` + `tel:` on `/contact/` (no form) | Live, honest |
| Complianz Terms/Privacy | `views/privacy/page.tsx`, `views/terms/page.tsx`, `views/disclaimer/page.tsx` | Live; minor wording gaps |
| robots.txt via SEO plugin | `public/robots.txt` | Live, ad bots allowed |
| Manual ad units / CLS | `components/ads/footer-ad.tsx` with reserved `minHeight` | Prepared, slot empty |
| Link Whisper | Related links from `lib/site.ts` / footer groups | Live, dofollow |
| Ezoic nameservers | JS snippet later, only at 250K MAU | N/A |
| WP Copy Protection | Do not implement | PASS |
| Donorbox shortcode | Skip for now | N/A |

### Copy-ready snippets (reference only; nothing was changed in the repo)

**ads.txt** (current live content, keep exactly as is):
```text
google.com, pub-1493183147218727, DIRECT, f08c47fec0942fa0
```

**Standard AdSense tag** (course version; the site currently uses the equivalent delayed loader in `components/ads/adsense-script.tsx`):
```html
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1493183147218727" crossorigin="anonymous"><\/script>
```

**BaseLayout.astro head placement** (pattern already used in `src/layouts/Base.astro`):
```astro
---
import { AdSenseScript } from "@/components/ads/adsense-script";
import { isAdFreePath, isAdSenseEnabled } from "@/lib/ads";
const serveAds = isAdSenseEnabled() && !isAdFreePath(Astro.url.pathname);
---
<head>
  <!-- existing meta/canonical tags -->
  {serveAds ? <AdSenseScript /> : null}
</head>
```

**CLS-safe ad slot CSS** (for any future manual unit; keep it below content and away from Copy buttons):
```css
.ad-slot {
  display: block;
  min-height: 280px;        /* reserve space before the ad fills (CLS) */
  margin-block: 48px 32px;  /* clear gap from copy grids and footer links */
  contain: layout;
}
.ad-slot__label {
  display: block;
  text-align: center;
  font-size: 0.75rem;
  opacity: 0.7;
}
@media (max-width: 640px) {
  .ad-slot { min-height: 320px; }
}
```

**Safe Amazon tag helper** (only if affiliate links are ever added):
```ts
export function addAmazonTag(rawUrl: string, tag: string): string {
  const url = new URL(rawUrl);
  url.searchParams.set("tag", tag); // handles existing ?query correctly
  return url.toString();
}
```
Disclosure to show near affiliate links: *"As an Amazon Associate I earn from qualifying purchases."*

**Optional GA4 tag** (growth step; update `/privacy/` if added):
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"><\/script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
<\/script>
```

---

## 6. Official & Reference Links

Only links that appear in the course notes, the repo, or the live site are listed. No URLs were invented.

- Live ads.txt: https://pastekaomoji.com/ads.txt
- Live robots.txt: https://pastekaomoji.com/robots.txt
- Live sitemap: https://pastekaomoji.com/sitemap.xml
- Trust pages: https://pastekaomoji.com/about/ · https://pastekaomoji.com/contact/ · https://pastekaomoji.com/privacy/ · https://pastekaomoji.com/terms/ · https://pastekaomoji.com/disclaimer/
- Google robots.txt documentation (referenced in `public/robots.txt:2`): https://developers.google.com/search/docs/crawling-indexing/robots/create-robots-txt
- Google Ads Settings opt-out (linked from `/privacy/`): https://adssettings.google.com/
- Third-party vendor opt-out (linked from `/privacy/`): https://www.aboutads.info/choices/
- How Google uses information from partner sites (linked from `/privacy/`): https://policies.google.com/technologies/partner-sites
- AdSense script host (live homepage): https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1493183147218727
- AdSense signup (course): google.com/adsense/start
- Attribution source (linked from `/about/`): https://github.com/kaomojiya-collection/kaomoji-collection

---

## 7. Audit Method & Integrity

- Repo inspected read-only with targeted PowerShell reads and `Select-String` over `src/`, `lib/`, `components/`, `views/`, `data/`, `public/`, `functions/`, `scripts/`, `extension/` and root configs. `node_modules`, `.git`, `.astro` were not searched. `dist/` was only listed to confirm the built `ads.txt`. `.env*` files were not opened.
- Live checks used HTTP GET/HEAD from the box on 23 Dec 2026 (PKT): status codes, headers, byte content of `ads.txt`, and a crawl of all 119 sitemap URLs.
- `git status --porcelain` was empty and HEAD was `80572f1` before and after the audit. No file other than this new document was created in the repo, and no git command that changes state was run.
