# Builder handoff

Updated 2026-12-15, after the design merge and the pre-review audit, for a builder starting with no context.

## The project in brief

This is the new website for **Lauren Farwell**, REALTOR®, Keller Williams One Legacy Partners, LLC, Manhattan, Kansas. It replaces her Wix site at laurensellskansas.com. **Avi Cohen** (her brother, he/him) is the client contact and the person you'll be talking to. A separate **coach** thread plans the work and writes the copy; Avi pastes its instructions to you. You build, check, push and report back.

**Where it stands:** the design round is finished. Avi approved a **mix** of the two directions, and it's merged to `main` on every page, with real Manhattan photos from Avi's LATITUDE THIRTY NINE° film. All nine pages have the approved copy, and the PCS guide PDF is done. A separate audit then found **4 blockers, so the site isn't ready for Lauren to review**. None of its findings are fixed yet: see "Audit findings" below. **Nothing is online yet:** Netlify is still waiting on Lauren.

## Read these

| File | What it's for |
| --- | --- |
| `LAUNCH-CHECKLIST.md` (this repo) | Everything that needs a yes before launch: photo sign-offs, items for Lauren and her broker, domain steps, and the few lines not taken from the approved copy |
| `/Users/avicohen/Desktop/Claude Projects/LF/LF-HANDOFF.md` | The master brief and source of truth: facts, approved stats, what Lauren can truthfully promise, brand rules, design direction, open items |
| `.../LF/LF-SITE-COPY-revised.md` | **Current approved copy for all nine pages.** It replaces `LF-COPY.md`, `LF-SITE-COPY-current.md`, and the copy in the mockup |
| `.../LF/Fort-Riley-PCS-Guide.md` | Source text of the PDF guide |
| `.../LF/LF-BUILDER-PROMPT.md` | The original builder brief |
| `.../LF/Audit/` | Evidence images for the audit findings |
| `.../LF/Mockups/Lauren Farwell homepage mockup v2.html` | The first homepage design. **Replaced by the mix**; kept for reference |

`.../LF/` is `/Users/avicohen/Desktop/Claude Projects/LF/`, the folder above this repo. It isn't in git, so those files exist only on this Mac.

## Stack and commands

Astro 7 (static output), plain CSS, no UI framework. Fraunces and Manrope are self-hosted. Node 22.12 or newer.

```bash
npm install
npm run dev        # live-reloading local site
npm run build      # builds to dist/, staging mode (noindex)
npm run preview    # serves dist/; see "Local preview" below
npm run photos     # re-prepares photos from ../Site Photos; add a name to do only some: npm run photos -- closing
npm run guide      # rebuilds the PCS guide PDF; needs Google Chrome
```

`SITE_ENV=production npm run build` is the launch build: it removes noindex and adds the sitemap. Don't set it on staging.

## Folder structure

| Path | Contents |
| --- | --- |
| `src/pages/` | The nine pages, `404.astro`, and `thanks/` (general, and the PCS guide download page) |
| `src/components/` | Shared pieces. `Opening.astro` is the full-screen dark opening (K-State, Community, Home); `PageHero.astro` is the light split one; `Featured.astro` shows one large review with "Read the full review" (`cut={3}` shows three whole sentences first, `center` is for a single quote); `HeroMedia.astro` is the photo or video behind an opening. `Brand.astro` keeps the KW logo beside Lauren's name; `ClosingCta.astro` is the one closing call to action; `NetlifyForm.astro` wraps every form; `Quote.astro` folds long reviews on phones |
| `src/data/site.ts` | Phone, email, links, film slots, guide path |
| `src/data/sold.ts` | Sold homes and closing photos. `recent` is the "Recently sold" list; Woodridge has no date on file, so it stays out of it |
| `src/data/reviews.ts` | The 11 full Zillow reviews, word for word |
| `src/styles/global.css` | All shared styles and the palette. `.dark` turns any section into a dark band |
| `src/assets/photos/` | Prepared photos. Astro makes the AVIF and WebP sizes at build time |
| `scripts/prep-photos.mjs` | Crops, grades and covers house numbers. **Reads the originals in `.../LF/Site Photos/` and never changes them** |
| `public/films/` | Holds `home-hero.mp4`, the homepage video. Add `about-film.mp4` or `latitude-thirty-nine.mp4`, rebuild, and that slot switches on |
| `guide/` | HTML, CSS and fonts for the PDF |
| `public/guides/Fort-Riley-PCS-Home-Buying-Guide.pdf` | The finished PDF. It's committed, because Netlify doesn't rebuild it |
| `scripts/social-card.html`, `public/social-card.jpg` | Share card. There's no build script: open the HTML at 1200×630 in headless Chrome and save a JPEG. It carries the homepage headline, so update them together |
| `astro.config.mjs` | Staging/production switch; writes `_headers` and `robots.txt` |
| `netlify.toml` | Build settings, and redirects from old Wix addresses |

## Rules that still apply

**Brand**
- The KW One Legacy Partners name or logo sits beside or below Lauren's name **everywhere** her name or logo appears: pages, share card, PDF. Her name is never more than **2x** the size of the KW name or logo.
- Her old logo is retired. Don't use it or take ideas from it.
- Design: Fraunces headlines, Manrope body. Light sections are warm white #FBF8F3 and sand #F1EAE0, near-black text #1F1B17, rust #A85F45. Dark bands are #141210 with off-white text #F4EFE6 and gold #C89B5A.
- Avi doesn't like: beige or faded color, white bands holding only a headline, walls of review text, single-word headline lines, empty text tiles, and rows of look-alike garage photos.

**Claims**
- Approved stats only: 500+ homes sold; #5 of 466 agents by sales volume (FHAR MLS, 2026); 5.0 across 87 Zillow reviews; licensed since 2015; 2025 "20 Under 40".
- **Never** claim her listings sell faster than average.
- Promise only what the truth table in `LF-HANDOFF.md` allows. For example, keys are handed over at closing; she doesn't meet buyers on arrival. The newest copy adds promises that Lauren still has to confirm (checklist, section 4).

**Fair housing**
- No steering. Never describe a town, neighborhood or school as good or bad for a type of person or family. Stick to facts.

**Privacy**
- Easton, Kendall and Lucas can be named, but **never print their ages**.
- Don't name the charities she supports, or any lender.
- Client faces are fine on staging. Every one is listed in checklist section 1 and needs a sign-off before launch. Add any new one to the list.
- Keep house numbers and street signs out of client photos.
- Lauren's professional photos are in `.../LF/Site Photos/From Lauren/Pro/`. Use at most one of the two older family photos there (the kids are much younger), never beside the recent ones; none is used now. No dog photos. For Kendall use `kendall_heifer_bokeh.jpg`, not the `_original` or `_clean` versions. Don't use anything in `_to_delete`.

**Photos**
- **Never add a color grade** to Lauren's professional photos or to the film stills. They're only cropped, resized and compressed.
- Film stills come from `.../LF/Site Photos/Manhattan Frames/From Film/`. Skip every `*_unused.jpg` and everything in `AI guide frames - do not use`: those are AI-made and must never go on the site. Both folders have a KS hill picture with nearly the same view. The site's `town-ks-hill` comes from `From Film/ks_hill_river_aerial.jpg`, not from the AI `KS_Hill_Push.jpg`.
- **Don't use `kstate_stadium_golden`,** because K-State logos could read as an official endorsement. `kstate_stadium_west` also shows a large Powercat and the university's name, so the site uses a crop of the towers. Don't widen it.
- Captions on town photos are plain place names. Never caption the Manhattan photo on the Fort Riley page as Fort Riley.

**Copy**
- Use the approved copy exactly. Change words only when Avi or the coach says so.
- Reviews stay word for word. The Fort Riley and Reviews pages call them "full, unedited".
- Every page ends with exactly **one** closing call to action. Home, K-State, First-time buyers and Contact end with their form; the other five end with `ClosingCta`.

**Technical**
- Every phone number is tap-to-call and every email is a mailto link.
- No sideways scrolling at any width. Check 390, 768 and 1440.
- The footer keeps the current year, brokerage disclosure, Equal Housing Opportunity logo and correct REALTOR® mark.
- Mobile Lighthouse stays at 90+.
- **Staging stays noindex** (meta tag, `X-Robots-Tag` header, robots.txt). Don't connect laurensellskansas.com until Avi says to launch.

**Accounts and working style**
- **Never enter passwords.** Lauren types her own credentials. If a login is needed, stop and ask Avi.
- Hosting, forms, analytics and Google Business Profile all go under Lauren's own accounts.
- Commit in small, clear steps, and push when done.

## What's on the pages now

| Page | Opens with | Manhattan photos | Other photos |
| --- | --- | --- | --- |
| Home | `home-hero.mp4` over the still `lauren-kitchen` | Four moves: `town-manhattan-aerial` (Fort Riley), `town-anderson-hall` (K-State), `town-courthouse-tower` (first home) | `lauren-prairie` in Meet Lauren; `family-sunflare` with `ranch-herd-tall`; `living-western-hills` (Sell move); `woodridge-exterior`; four closing photos, four sold homes; `lauren-front-door` by the form |
| Sell | `lauren-front-door` | | Three interiors, four sold homes |
| Fort Riley | `balcony-flint-hills` | `town-ks-hill`, above the drive times | |
| K-State | `town-anderson-hall`, full screen | `town-stadium` | |
| First-time buyers | `sold-split-level` | | `closing-covered-porch` |
| About | `lauren-prairie` | | `family-closeup`; **`lauren-film`**, her film portrait; two mini-session photos; `ranch-prairie`, `kendall-heifer`, `ranch-herd`; `family-sunset-road` |
| Community | `town-manhattan-sign`, full screen | `town-poyntz`, `town-aggieville-arch`, `town-courthouse`, `town-city-park-pool` | Six mini-session photos; `family-walking` |
| Reviews | Dark, words only | | Four closing photos |
| Contact | `lauren-front-door`, beside the form | | |

- **Ear tags:** the herd photos are cropped in on the one cow whose tag reads "L&F AA". At full frame it's too small to read.
- **Film portrait:** `lauren_film_entry_b` was picked because it's the only one of the four where her mouth is fully closed. It's cropped so the building's street number is out.
- **Homepage video:** `home-hero.mp4` comes from `.../LF/Site Photos/From Lauren/lauren-hero-higgsfield.mp4`, an AI-made push-in on her kitchen portrait. It plays **once**, with no reverse, and holds on a smiling frame. It's skipped for visitors who ask for reduced motion or data saving.
- Prepared but not used now: `bedroom-western-hills`, `fire-table` (Avi didn't like it), `sold-front-porch`, `sold-long-ranch`, `white-two-story`.

### The Manhattan film stills

All are from Avi's LATITUDE THIRTY NINE° film, prepared by `scripts/prep-photos.mjs` with no added grade. **Avi approved using them, including Lauren's portrait, on 2026-12-15** (checklist section 1).

| On the site | File in `From Film/` |
| --- | --- |
| `town-aggieville-arch` | `aggieville_arch.jpg` |
| `town-anderson-hall` | `anderson_hall_sunset.jpg` |
| `town-city-park-pool` | `city_park_pool_aerial.jpg` |
| `town-courthouse` | `downtown_courthouse_aerial.jpg` |
| `town-courthouse-tower` | `downtown_historic_building.jpg` |
| `town-ks-hill` | `ks_hill_river_aerial.jpg` |
| `town-manhattan-sign` | `manhattan_hillside_sign_b.jpg` |
| `town-manhattan-aerial` | `manhattan_town_aerial.jpg` |
| `town-poyntz` | `poyntz_downtown_aerial.jpg` |
| `town-stadium` | `kstate_stadium_west.jpg`, cropped to the towers |
| `lauren-film` | `lauren_film_entry_b.jpg`, cropped |

## The design round, closed

Two directions were built, `design-a` (Night Prairie, dark) and `design-b` (Homestead, light). Avi chose a mix, built on `design-mix` and merged to `main` on 2026-12-15 (merge commit `81a91d3`). Only checklist and handoff edits have landed since. **Keep the `design-a` and `design-b` branches.** The worktrees `.../LF/laurensellskansas-site-design-a`, `-b` and `-mix` are still on this Mac. Screenshots are in `.../LF/Design Round/`; the `FINAL-*` files show what's on `main`.

## Done

- All nine pages, the 404 page and both thank-you pages, with the approved copy. The design round changed no approved wording: it only added photo captions and the "Read the full review" button.
- Photos prepared and placed (see "What's on the pages now"), house numbers covered except the one the audit found (below), every client face listed.
- PCS guide: two-page PDF, request form (`pcs-guide`), a thank-you page at `/thanks/pcs-guide/` with a download button, and a direct link under the form. The download is **not** automatic; an earlier version of this file said it was.
- Six forms coded for Netlify, each with a hidden spam trap: `home-value`, `lets-talk`, `contact`, `pcs-guide`, `k-state`, `first-time-buyer`.
- Every page checked at 390, 768 and 1440: no sideways scrolling, text sizes, the 2x KW rule, noindex. The audit found a few contrast misses on Home and in the PDF (below). The video, menus, hover photos and review buttons were tested in Chrome.
- Mobile Lighthouse on a local production build: Home 100, K-State 100, Community 99, About 99 for Performance, and 100 for everything else. The audit ran it again on the staging build: Home, Fort Riley, K-State and Reviews 100, About 99. SEO showed 66, only because of noindex.

## Audit findings (2026-12-15)

A separate session audited `main` at `81a91d3` in Chrome at 390, 768 and 1440. It only reported; **nothing here is fixed, and Avi hasn't said yet which ones to fix**. Copy changes need his or the coach's wording.

**Blockers**

1. **Fair housing:** "family friendly community" is still in Lindsey B.'s review (`src/data/reviews.ts:17`), on Home, Fort Riley and Reviews. Swapping the review is cleaner than trimming it (checklist section 4).
2. **House number:** readable on a stake by the garage in `sold-brick-ranch.jpg` (Home and Sell). It's a blur at the sizes shown, but the full-size file is public. Cover it in `scripts/prep-photos.mjs`.
3. **PDF footer has no license number** (`guide/pcs-guide.html:103`). The site footer has it: SP00235824.
4. **Home's page title** has Lauren's name without KW (`src/pages/index.astro:29`). Every other title includes it.

**Should fix**

5. Dogs, against the "no dog photos" rule: `closing-brick-dogs` (Home, Reviews) and `session-girl-lab` (Community).
6. A "4th St" sign is readable in the full-size `town-poyntz` (Community).
7. Wording for the broker: "family resales" (`index.astro:124`, `SoldStrip.astro:7`), "Most family homes" (`sell.astro:45`), and "Start With Your Gate, Then Pick Your Town" in the PDF (`pcs-guide.html:28`). All are in the approved copy.
8. "#5 of 466 agents" lacks "by sales volume" (`Proof.astro:7`, `pcs-guide.html:95`).
9. The PDF says the monthly escrow payment is "exact" (`pcs-guide.html:73`).
10. Sell has a LATITUDE THIRTY NINE° film section with no film, only a title panel (`sell.astro:43`).
11. The PDF and the share card still use the old cream. The PDF also uses the old blush and brass (`guide/pcs-guide.css:9`).
12. Contrast under 4.5:1 on Home: "REALTOR®" over the hero at 390 and 768 (3.5 to 4.1), the "Manhattan from above" caption at 1440 (3.5), and step numbers 01 to 04 (4.0). In the PDF, the section numbers (3.2).
13. At 390, About's headline ends with "follow-through." alone on a line (`about.astro:29`).

**Small things**

- Reviews called "full, unedited" have a space added between run-on sentences (Dakota M., Monique E., Linnea R.).
- Linnea R.'s "sold quickly" is close to the no-fast-sales rule.
- Section order differs from the copy file on Home, Fort Riley and Contact.
- Visible patches where details were covered in `closing-covered-porch` and `closing-long-porch`.
- The main photos on Fort Riley, First-time buyers and Contact are slightly soft on high-resolution desktop screens.
- Single words left alone in small headings on First-time buyers ("assessments)") and Community ("REALTORS®", "PTO").

**Passed:** the homepage video (plays once, holds on a smiling frame, doesn't load with reduced motion), all six forms' setup, internal links, PDF page count and fonts, noindex settings. Her name is at most 1.95x the KW lettering, so there's almost no room to make it bigger.

**Couldn't be checked:** the Zillow and KW home search links block automated checks, so click both by hand.

## Open

First, the **4 audit blockers** above, then the rest of that list, once Avi says which to fix. Also open:

1. **Netlify setup with Lauren** (below). Avi was asked whether she's ready and hasn't answered yet.
2. **After staging is live**, check:
   - noindex on pages **and on the PDF** (`curl -I`; the header can't be tested locally)
   - the redirects in `netlify.toml`
   - Lighthouse on the staging URL (SEO will score lower because of noindex)
   - one test form; ask Avi to confirm it reached laurenfarwell8@gmail.com
   - then report the URL, scores, checklist and assumptions, and stop. No form has ever been submitted for real.
3. **Lauren's and her broker's confirmations:** checklist section 4. The main ones are the PDF drive times, the new promises, "family friendly community" in Lindsey B.'s review, and the "Verified review on Zillow" captions.
4. **Photo sign-offs:** checklist section 1, plus the photographers' permission. The film stills are approved. Lauren doesn't need a credit and is fine showing client faces. That's her own OK: each client's yes is still open.
5. **Films:** the homepage video is in. Lauren hasn't approved it yet. The About film doesn't exist yet. The site has stills from Avi's LATITUDE THIRTY NINE° film, but not the film itself: ask him for the file.
6. **Official KW logo files, and Lauren's new logo.** The site uses rebuilt KW SVGs and a typeset name. The coach said to leave the typeset name for staging.
7. **Domain and launch:** checklist section 5. Not before Avi says so.
8. **A suggestion without an answer:** smoother wording for the Fort Riley Google description. The coach's exact wording is in place, so leave it unless Avi raises it.

## Netlify status

Avi says Lauren has **signed up**. The **repo isn't connected yet**, so there's no staging URL. Walk her through it one step at a time; she does all the signing in:

1. Sign in at app.netlify.com.
2. Add a new project from GitHub and choose `laurenfarwell8/laurensellskansas-site`. GitHub may ask her to give Netlify access to the repo.
3. Deploy. Build settings come from `netlify.toml`. Don't add a domain, and don't set `SITE_ENV`.
4. Turn on form detection in the project's Forms settings.
5. Add an email notification for form submissions to laurenfarwell8@gmail.com.
6. Redeploy, because forms are only picked up by a deploy made after detection is on.

## Local preview

`main` runs at **http://localhost:4321**, in the background, for Avi to look at. **Leave it on until he says he's done.** Run these from the repo folder:

```bash
npx astro preview status
npx astro preview stop
npx astro preview --port 4321 --background
```

- It serves `dist/`, so run `npm run build` and refresh the browser to see a change.
- Only one preview runs at a time from this folder. If a new one exits straight away, check `status` for an old one.
- Submitting a form locally shows "Page not found". That's expected: forms only work on Netlify.

## Odd things about this Mac (Cohen Studio)

- **GitHub:** the `gh` command is signed in as **TopCrane**, not Lauren (`laurenfarwell8`) or Avi (`MrAviCohen`). It has push access to this private repo but not admin, and pushing works. Don't switch accounts or sign anyone out. Commits here are set to Avi's name in this repo's own git settings.
- **Lighthouse:** Chrome looks for a network proxy (`http://wpad/wpad.dat`) before its first request, which added about 4.5 to 8.5 seconds and once dragged Home down to 88. The site isn't the cause. Test with the proxy off: `--chrome-flags="--headless=new --no-proxy-server"`. The scores above came from a production build on a small local server with gzip.
- **PDF tools:** `pdfinfo` and the rest of poppler aren't installed. `npm run guide` checks the page count and fit itself and won't save a PDF that isn't exactly two pages. After any edit, look at both pages too; a short Swift script using Apple's PDFKit can turn them into images.
- The test scripts for copy, layout and screenshots were temporary and aren't in the repo.
