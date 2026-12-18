# Builder handoff

Updated 2026-12-15, after the coach's final hit list, for a builder starting with no context.

## The project in brief

This is the new website for **Lauren Farwell**, REALTOR®, Keller Williams One Legacy Partners, LLC, Manhattan, Kansas. It replaces her Wix site at laurensellskansas.com. **Avi Cohen** (her brother, he/him) is the client contact and the person you'll be talking to. A separate **coach** thread plans the work and writes the copy; Avi pastes its instructions to you. You build, check, push and report back.

**Where it stands:** the design round is finished. Avi approved a **mix** of the two directions, and it's merged to `main` on every page, with real Manhattan photos from Avi's LATITUDE THIRTY NINE° film. All nine pages have the approved copy, and the PCS guide PDF is done. A separate audit found 4 blockers; they and the rest of the coach's final hit list are **fixed** (see "Final hit list" below). Lauren can review it once Avi has looked. **Nothing is online yet:** Netlify is still waiting on Lauren.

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
npm run guide      # rebuilds the PCS guide PDF and the share card; needs Google Chrome
npm run film -- "/path/to/film.mov"   # remakes the full Sell film files; needs ffmpeg
```

`SITE_ENV=production npm run build` is the launch build: it removes noindex and adds the sitemap. Don't set it on staging.

## Folder structure

| Path | Contents |
| --- | --- |
| `src/pages/` | The nine pages, `404.astro`, and `thanks/` (general, and the PCS guide download page) |
| `src/components/` | Shared pieces. `Opening.astro` is the full-screen dark opening (K-State, Community, Home); `PageHero.astro` is the light split one; `Featured.astro` shows one large review with "Read more" (`cut={3}` shows three whole sentences first, `center` is for a single quote); `HeroMedia.astro` is the photo or video behind an opening. `Brand.astro` keeps the KW logo beside Lauren's name; `ClosingCta.astro` is the one closing call to action; `NetlifyForm.astro` wraps every form; `Quote.astro` folds long reviews on phones |
| `src/data/site.ts` | Phone, email, links, film slots, guide path |
| `src/data/sold.ts` | Sold homes and closing photos. `recent` is the "Recently sold" list; Woodridge has no date on file, so it stays out of it |
| `src/data/reviews.ts` | The 10 full Zillow reviews, word for word |
| `src/styles/global.css` | All shared styles and the palette. `.dark` turns any section into a dark band |
| `src/assets/photos/` | Prepared photos. Astro makes the AVIF and WebP sizes at build time |
| `scripts/prep-photos.mjs` | Crops, grades and covers house numbers. **Reads the originals in `.../LF/Site Photos/` and never changes them** |
| `public/films/` | Holds the Sell film in two sizes and its silent teaser. Add `about-film.mp4`, rebuild, and that slot switches on |
| `guide/` | HTML, CSS and fonts for the PDF |
| `public/guides/Fort-Riley-PCS-Home-Buying-Guide.pdf` | The finished PDF. It's committed, because Netlify doesn't rebuild it |
| `scripts/social-card.html`, `public/social-card.jpg` | Share card, saved by `npm run guide`. It carries the homepage headline, so update them together |
| `astro.config.mjs` | Staging/production switch; writes `_headers` and `robots.txt` |
| `netlify.toml` | Build settings, and redirects from old Wix addresses |

## Rules that still apply

**Brand**
- The KW One Legacy Partners name or logo sits beside or below Lauren's name **everywhere** her name or logo appears: pages, share card, PDF. Her name is never more than **2x** the size of the KW name or logo.
- Her old logo is retired. Don't use it or take ideas from it.
- Design: Fraunces headlines, Manrope body. Light sections are warm white #FBF8F3 and sand #F1EAE0, near-black text #1F1B17, rust #A85F45. Dark bands are #141210 with off-white text #F4EFE6 and gold #C89B5A.
- Avi doesn't like: beige or faded color, white bands holding only a headline, walls of review text, single-word headline lines, empty text tiles, and rows of look-alike garage photos.

**Claims**
- Approved stats only: 500+ homes sold; #5 of 466 agents by sales volume (FHAR MLS, 2026); 5.0 across 87 Zillow reviews; licensed since 2015; 2025 "20 Under 40"; top 5% of Keller Williams military agents, 2024 (also in Lauren's bio).
- **Never** claim her listings sell faster than average.
- Promise only what the truth table in `LF-HANDOFF.md` allows. For example, keys are handed over at closing; she doesn't meet buyers on arrival. The newest copy adds promises that Lauren still has to confirm (checklist, section 4).

**Fair housing**
- No steering. Never describe a town, neighborhood or school as good or bad for a type of person or family. Stick to facts.

**Privacy**
- Easton, Kendall and Lucas can be named, but **never print their ages**.
- Don't name the charities she supports, or any lender.
- Client faces are fine on staging. Every one is listed in checklist section 1 and needs a sign-off before launch. Add any new one to the list.
- Keep house numbers and street signs out of client photos.
- Lauren's professional photos are in `.../LF/Site Photos/From Lauren/Pro/`. Use at most one of the two older family photos there (the kids are much younger), never beside the recent ones; none is used now. No photos of her own dogs (clients' dogs are fine). For Kendall use `kendall_heifer_bokeh.jpg`, not the `_original` or `_clean` versions. Don't use anything in `_to_delete`.

**Photos**
- **Never use these again:** the drone shot of the LATITUDE THIRTY NINE° building and its parking lot (`l39_lot_aerial_unused.jpg`; it was once mislabeled "Manhattan from above"), and the dusk shot of the building that was the Sell film's poster (it looks like a render). Neither is on the site, and none of their files were kept.
- **Never add a color grade** to Lauren's professional photos or to the film stills. They're only cropped, resized and compressed.
- Film stills come from `.../LF/Site Photos/Manhattan Frames/From Film/`. Skip every `*_unused.jpg` and everything in `AI guide frames - do not use`: those are AI-made and must never go on the site. Both folders have a KS hill picture with nearly the same view. The site's `town-ks-hill` comes from `From Film/ks_hill_river_aerial.jpg`, not from the AI `KS_Hill_Push.jpg`.
- **Don't use `kstate_stadium_golden`,** because K-State logos could read as an official endorsement. `kstate_stadium_west` also shows a large Powercat and the university's name, so the site uses a crop of the towers. Don't widen it.
- Captions on town photos are plain place names. Never caption the Manhattan photo on the Fort Riley page as Fort Riley.

**Copy**
- Say each thing once (copy consolidation, 2026-12-18). Teaching kindergarten: Fort Riley's opening and the About bio. Lux Group Property Management: Fort Riley "New orders" and K-State "Rent it out". Attending the inspection in person: Fort Riley step 03. "No pressure" and "usually the same day": Contact only. Don't add them anywhere else.
- Use the approved copy exactly. Change words only when Avi or the coach says so.
- Reviews stay word for word. The Fort Riley and Reviews pages call them "full, unedited".
- Every page ends with exactly **one** closing call to action. Home, K-State, First-time buyers and Contact end with their form; the other five end with `ClosingCta`.

**Technical**
- Every phone number is tap-to-call and every email is a mailto link.
- No sideways scrolling at any width. Check 390, 768 and 1440.
- Phones (below 700px) have their own layout, at the end of `global.css` and in a `max-width:699px` block in each page. Targets at 390x844: Home 9 screens or fewer, every other page 7 or fewer. Nothing in those blocks may change 1000px and up.
- Rows of cards or photos swipe sideways below 1000px: class `swipe` on the row, then `<Dots n={count} label="..." />` right after it. Plain CSS scroll-snap; `scripts/swipe.ts` only moves the dots and adds arrow keys.
- `<span class="brk"></span>` inside a long paragraph is a paragraph break on phones only. Use it instead of splitting or rewording Lauren's copy.
- The phone Call / Text bar shows after the opening scrolls away, and hides while the menu is open or a form field is in use (script in `Footer.astro`).
- On About, phones fold the bio after two paragraphs ("Read Lauren's full story"). The whole text stays in the HTML.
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
| Home | `lauren-kitchen`, a still | Four moves: `town-ks-hill` (Fort Riley), `town-anderson-wide` (K-State), `closing-covered-porch` (first home; so the photo strip below uses `closing-tan-house`), `lauren-front-door` (selling). `lauren-phone` sits beside the form. Never the same photo twice on a page. The couch interior (`living-western-hills`) is off Home for good and stays on Sell | `lauren-prairie` in Meet Lauren; `family-sunflare` (the herd photo and "L&F Angus Acres" line were removed 2026-12-17); `living-western-hills` (Sell move); `woodridge-exterior`; four closing photos, four sold homes; `lauren-front-door` by the form |
| Sell | `lauren-front-door` | | Three interiors; the film panel (the teaser behind its button, poster `film-teaser-poster`); four sold homes |
| Fort Riley | `balcony-flint-hills` | `town-ks-hill`, above the drive times | |
| K-State | `town-anderson-wide`, full screen | `town-stadium` | |
| First-time buyers | `sold-split-level` | | `closing-covered-porch` |
| About | `lauren-prairie` | | `family-closeup`; Lauren's full bio in one wide column (~70ch); the community-work paragraphs; `ranch-prairie`, `kendall-heifer`, `ranch-herd`; `family-fall-blanket` last. No film portrait and no client session photos |
| Community | `town-poyntz`, full screen (swapped from `town-manhattan-sign`, which Lauren didn't like, 2026-12-17) | `town-aggieville-arch`, `town-courthouse`, `town-city-park-pool` | Six mini-session photos; `family-walking` |
| Reviews | Dark, words only | | Four closing photos, no captions: `closing-tan-house`, `closing-gray-ranch`, `closing-brick-dogs`, `closing-sold-sign` |
| Contact | `lauren-front-door`, beside the form | | |

- **Ear tags:** the herd photos are cropped in on the one cow whose tag reads "L&F AA". At full frame it's too small to read.
- **Film portrait:** removed from About on 2026-12-17 (Lauren's review notes). `lauren-film` is no longer on the site.
- **No homepage video.** Lauren said the AI-made push-in clip doesn't look like her, so it was removed with all its code. The top of Home is her real kitchen photo, `lauren-kitchen` (from `Lauren Pictures/LaurenF_1.jpg`), with no motion or zoom. Don't bring the clip, or any frame of it, back.
- Prepared but not used now: `bedroom-western-hills`, `fire-table` (Avi didn't like it), `sold-front-porch`, `sold-long-ranch`, `white-two-story`.

### The Manhattan film stills

All are from Avi's LATITUDE THIRTY NINE° film, prepared by `scripts/prep-photos.mjs` with no added grade. **Avi approved using them, including Lauren's portrait, on 2026-12-15** (checklist section 1).

| On the site | File in `From Film/` |
| --- | --- |
| `town-aggieville-arch` | `aggieville_arch.jpg` |
| `town-anderson-wide` | `anderson_campus_wide.jpg` (the whole hall; the old close crop is retired) |
| `town-city-park-pool` | `city_park_pool_aerial.jpg` |
| `town-courthouse` | `downtown_courthouse_aerial.jpg` |
| `town-ks-hill` | `ks_hill_river_aerial.jpg` |
| `town-manhattan-sign` | `manhattan_hillside_sign_b.jpg` |
| `town-poyntz` | `poyntz_downtown_aerial.jpg` |
| `town-stadium` | `kstate_stadium_west.jpg`, cropped to the towers |
| `lauren-film` | `lauren_film_entry_b.jpg`, cropped (removed from the site 2026-12-17) |

## The design round, closed

Two directions were built, `design-a` (Night Prairie, dark) and `design-b` (Homestead, light). Avi chose a mix, built on `design-mix` and merged to `main` on 2026-12-15 (merge commit `81a91d3`). Only checklist and handoff edits have landed since. **Keep the `design-a` and `design-b` branches.** The worktrees `.../LF/laurensellskansas-site-design-a`, `-b` and `-mix` are still on this Mac. Screenshots are in `.../LF/Design Round/`; the `FINAL-*` files show what's on `main`.

## Done

- All nine pages, the 404 page and both thank-you pages, with the approved copy. The design round changed no approved wording: it only added photo captions and the review button.
- Photos prepared and placed (see "What's on the pages now"), house numbers covered, every client face listed.
- PCS guide: two-page PDF, request form (`pcs-guide`), a thank-you page at `/thanks/pcs-guide/` with a download button, and a direct link under the form. The download starts by itself when the page opens, and the button is the fallback.
- Six forms coded for Netlify, each with a hidden spam trap: `home-value`, `lets-talk`, `contact`, `pcs-guide`, `k-state`, `first-time-buyer`.
- Every page checked at 390, 768 and 1440: no sideways scrolling, text sizes, the 2x KW rule, noindex. The video, menus, hover photos and review buttons were tested in Chrome.
- Mobile Lighthouse after the final hit list (2026-12-15, local): Home, Sell and Reviews 100, About 99 for Performance, and 100 for Accessibility and Best Practices. SEO is 100 on a production build, and 66 on staging only because of noindex.

## Final hit list (2026-12-15), done

The coach sorted the audit and a copy review into one list, which wins over `LF-SITE-COPY-revised.md` where they differ. What a new builder needs to know from it:

- **Reviews:** one set per page, and Home doesn't repeat the inner pages. Home: Ashley B. in the Fort Riley section, then Dakota M., Monique E., Josh E. Fort Riley: Zac S., Kyle K. First-time buyers: Blake W., Chelsey W. About: Linnea R. Sell: Jacob M. Reviews: all ten. **Never bring back Lindsey B.** (fair housing) **or James O.** (24-hour sale).
- **Review button:** "Read more" / "Show less" everywhere, from `src/scripts/read-more.ts`. It measures each review and only shows on ones that are cut off. Reviews of 300 characters or fewer never fold.
- **House numbers:** `prep-photos.mjs` has `clone`, `fill` and `bridge` for covering numbers without a visible patch. Check any new house photo at full size, not at the size shown.
- **Sell film:** `npm run film -- "/path/to/film.mov"` makes the 1080p and 720p files. The silent teaser behind the panel (`film-teaser*.mp4` plus its poster, in `public/films/`) was copied from `LATITUDE-THIRTY-NINE-website/site/assets/video/`; it plays muted and looped only while the panel is on screen, and not at all with reduced motion. The original is in `/Users/avicohen/Code/LATITUDE-THIRTY-NINE-website/video/`; only read it. Nothing downloads until someone presses play.
- **PDF and share card:** both use the site's colors, and `npm run guide` now makes both.
- **Contact:** on desktop the form has the office details beside it, and the photo sits beside the opening words.
- **Kept on purpose** (checklist section 1): client photos with dogs, the "4th St" sign, "Start With Your Gate", the KS hill photo, section order and captions.
- **Still limited:** the Fort Riley main photo is only 1280px wide at the source, so it stays slightly soft on high-resolution desktop screens. A bigger original would fix it.
- Her name is at most 1.95x the KW lettering, so there's almost no room to make it bigger.

## Open

1. **Netlify setup with Lauren** (below). Avi was asked whether she's ready and hasn't answered yet.
2. **After staging is live**, check:
   - noindex on pages **and on the PDF** (`curl -I`; the header can't be tested locally)
   - the redirects in `netlify.toml`
   - Lighthouse on the staging URL (SEO will score lower because of noindex)
   - one test form; ask Avi to confirm it reached laurenfarwell8@gmail.com
   - then report the URL, scores, checklist and assumptions, and stop. No form has ever been submitted for real.
3. **Lauren's and her broker's confirmations:** checklist section 4. The main ones are the PDF drive times, the new promises, Linnea R.'s "sold quickly", and the "Verified review on Zillow" captions.
4. **Photo sign-offs:** checklist section 1, plus the photographers' permission. The film stills are approved. Lauren doesn't need a credit and is fine showing client faces. That's her own OK: each client's yes is still open.
5. **Films:** the homepage video is in. Lauren hasn't approved it yet. The About film doesn't exist yet. The LATITUDE THIRTY NINE° film is on Sell.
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
