# Builder handoff

Updated 2026-12-15, in the afternoon, for a builder starting with no context.

## The project in brief

This is the new website for **Lauren Farwell**, REALTOR®, Keller Williams One Legacy Partners, LLC, Manhattan, Kansas. It replaces her Wix site at laurensellskansas.com. **Avi Cohen** (her brother, he/him) is the client contact and the person you'll be talking to. A separate **coach** thread plans the work and writes the copy; Avi pastes its instructions to you. You build, check, push and report back.

**Where it stands:** all nine pages have the approved copy, the PCS guide PDF is done, and Lauren's professional photos and homepage video are in. Everything is pushed to `main`. Nothing is online yet. Avi finds the current look **faded and templated**, and has asked for a **design round: two directions on separate branches**. That round was stopped before any code was written. **Its full brief is under "Design round" below, and it's the next piece of work, but start it only when Avi says so.** Netlify is still waiting on Lauren.

## Read these

| File | What it's for |
| --- | --- |
| `LAUNCH-CHECKLIST.md` (this repo) | Everything that needs a yes before launch: photo sign-offs, items for Lauren and her broker, domain steps, and the few lines not taken from the approved copy |
| `/Users/avicohen/Desktop/Claude Projects/LF/LF-HANDOFF.md` | The master brief and source of truth: facts, approved stats, what Lauren can truthfully promise, brand rules, design direction, open items |
| `.../LF/LF-SITE-COPY-revised.md` | **Current approved copy for all nine pages.** It replaces `LF-COPY.md`, `LF-SITE-COPY-current.md`, and the copy in the mockup |
| `.../LF/Fort-Riley-PCS-Guide.md` | Source text of the PDF guide |
| `.../LF/LF-BUILDER-PROMPT.md` | The original builder brief |
| `.../LF/Mockups/Lauren Farwell homepage mockup v2.html` | Approved homepage design (v1 is old). Use it for design only |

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
| `src/components/` | Shared pieces. `Brand.astro` keeps the KW logo beside Lauren's name; `ClosingCta.astro` is the one closing call to action; `NetlifyForm.astro` wraps every form; `Quote.astro` folds long reviews on phones |
| `src/data/site.ts` | Phone, email, links, film slots, guide path |
| `src/data/reviews.ts` | The 11 full Zillow reviews, word for word |
| `src/styles/global.css` | All shared styles and the palette |
| `src/assets/photos/` | Prepared photos. Astro makes the AVIF and WebP sizes at build time |
| `scripts/prep-photos.mjs` | Crops, grades and covers house numbers. **Reads the originals in `.../LF/Site Photos/` and never changes them** |
| `public/films/` | Holds `home-loop.mp4`, the homepage video. Add `about-film.mp4` or `latitude-thirty-nine.mp4`, rebuild, and that slot switches on |
| `guide/` | HTML, CSS and fonts for the PDF |
| `public/guides/Fort-Riley-PCS-Home-Buying-Guide.pdf` | The finished PDF. It's committed, because Netlify doesn't rebuild it |
| `scripts/social-card.html`, `public/social-card.jpg` | Share card. There's no build script: open the HTML at 1200×630 in headless Chrome and save a JPEG. It carries the homepage headline, so update them together |
| `astro.config.mjs` | Staging/production switch; writes `_headers` and `robots.txt` |
| `netlify.toml` | Build settings, and redirects from old Wix addresses |

## Rules that still apply

**Brand**
- The KW One Legacy Partners name or logo sits beside or below Lauren's name **everywhere** her name or logo appears: pages, share card, PDF. Her name is never more than **2x** the size of the KW name or logo.
- Her old logo is retired. Don't use it or take ideas from it.
- Palette on `main`: cream #F7F2EA, sand #EDE3D4, blush #B07C6E, ink #1F1B17, brass #A4834A. The design round gives each direction its own palette.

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

| Page | Main photo or video | Other photos |
| --- | --- | --- |
| Home | `home-loop.mp4` over the still `lauren-kitchen` | Four house thumbnails on the path cards; `deck-hot-tub` in Fort Riley moves; `fire-table` in Selling; four sold homes and four closing photos; `lauren-prairie` in Meet Lauren; `family-sunflare` beside `ranch-herd-tall`; `lauren-phone` by the form |
| Sell | `lauren-front-door` | Three interiors, four sold homes |
| Fort Riley | `lauren-kitchen` | `deck-hot-tub` |
| K-State | `sold-front-porch` | |
| First-time buyers | `sold-split-level` | `closing-covered-porch` |
| About | `lauren-prairie` | `family-closeup` by the family paragraph; two mini-session photos; `ranch-prairie` behind "Home is L&F Angus Acres"; `family-sunset-road`; `kendall-heifer`; `ranch-herd` |
| Community | `family-walking`, wide | Six mini-session photos |
| Reviews | | Four closing photos |
| Contact | `lauren-phone` | |

- **Ear tags:** the herd photos are cropped in on the one cow whose tag reads "L&F AA". At full frame it's too small to read.
- **Taken off this session:** both dog photos, the old cow snapshot, both trivia photos, the seated family portrait, and the Woodridge kitchen and view. The captions *Raven*, *Bailey* and *Client trivia* went too. The dogs' names stay in the bio text. The originals are untouched in `Site Photos/`.
- **Homepage video:** the source, `.../LF/Site Photos/From Lauren/lauren-hero-higgsfield.mp4`, is an AI-made push-in on Lauren's kitchen portrait (720×1072, 24 fps, 10 seconds). The site's copy plays it forward, then backward, for 20 seconds (1.3 MB). It loads after the page, and is skipped for visitors who ask for reduced motion or data saving. **Avi doesn't want the backward part; see the design round.**

## Design round: asked for, not started

Avi sent this brief on 2026-12-15, then stopped the round. **No branches, worktrees or code exist for it**, and the "fix on main first" items aren't done either. The brief was only in chat, so this is all of it.

**Goal:** two design directions on separate git branches, so Avi can compare them side by side. Don't touch `main` except for the fixes below. Avi picks a direction, or a mix, before anything merges to `main`.

### Fix on main first, then branch both directions from it

1. Remove **all** color grading from Lauren's professional photos (everything from `From Lauren/Pro/`, plus `kendall_heifer_bokeh`). Use them as delivered, only resized and compressed: they came out brown and muddy. Listing photos keep their treatment only where it looks better than ungraded. Check side by side and pick per photo.
2. Remove the hot tub photo (`deck-hot-tub`) from the whole site. The Fort Riley section on Home, and anywhere else it was used, becomes type-led: no photo, with the section's review as a large pull quote.
3. Hero video: play **once**, no reverse, then hold on the last good frame where she's smiling. The poster must also be a smiling, eyes-open frame. Pick the frames by looking at them.
4. Don't reuse the kitchen photo. It's the hero; use a different photo in the Contact section.

### Direction A, "Night Prairie" (branch `design-a`): moody

- Backgrounds near-black (#141210 / #1C1916), text off-white (#F4EFE6), secondary text at 4.5:1 contrast or better. One accent: warm gold from the golden-hour photos (around #C89B5A). Light sections only for forms, if needed.
- Headlines in a clean sans-serif ("straight lines"), self-hosted, semibold, tight tracking, large (hero 64–88px desktop). Body stays Manrope. No serif anywhere.
- Hero: full-bleed video filling the viewport, with the headline and buttons over it on a soft dark gradient.
- Photos full-bleed or near it; the golden-hour photos should glow against the black. Use the white or on-dark KW logo files.
- Feel: cinematic, like a film title sequence. Restrained motion: slow fade and rise on scroll, nothing bouncy.

### Direction B, "Homestead" (branch `design-b`): homey and light

- Warm white background (#FBF8F3), not beige; one secondary surface (#F1EAE0), used sparingly; near-black text (#1F1B17) for headlines **and** body, no light-grey body text; one accent, soft rust (#A85F45). One dark band allowed: the stats strip.
- Keep Fraunces headlines, but bigger and darker (hero 60–80px desktop). Body Manrope.
- Hero: video large (at least 60% of the width, or full-bleed with the headline in a solid warm-white panel). No half-empty void.
- Photos big, with generous white space; slightly rounded corners (6–8px) are fine. Feel: a beautifully made family photo album, warm, open, friendly.

### Both directions

- Kill the repetition. Not every section can be eyebrow + headline left + paragraph right + grid. Use full-bleed photo bands, a giant single pull quote, an asymmetric split, dark/light alternation. No more than two sections in a row with the same layout.
- Homepage order: hero video → stats strip → Meet Lauren (prairie portrait) → Fort Riley / K-State / first-time / sell paths → featured review → recently sold → contact. People and place before houses.
- Paths: replace the four small house thumbnails with something stronger, such as large text links with one image that changes on hover, or two big tiles and two text tiles. No four look-alike garage photos.
- Reviews: **one** large featured review (full text, big type), plus a simple "next" control or 2–3 short secondary quotes. No three tall text slabs.
- Header: lighter and less crowded, with more breathing room, and the KW logo still beside or below her name under the 2x rule. Consider a slimmer KW lockup from the logo folder.
- Body text at least 17px on desktop and 16px on phones, lines of 70 characters at most, real contrast everywhere.
- Copy stays exactly as on `main`. This round is design only.
- All the rules above still apply (KW 2x, fair housing, noindex and so on). Mobile must be as good as desktop.
- **Scope:** Home and About in each direction. Other pages just take on the new colors and type, so nothing looks broken.

### Deliver, then stop

- Run all three side by side and leave them running: `main` on :4321, `design-a` on :4322, `design-b` on :4323 (separate worktrees or builds).
- Full-page screenshots of each direction's Home and About at 1440 and 390, saved to `/Users/avicohen/Desktop/Claude Projects/LF/Design Round/` as `A-home-1440.png` and so on. That folder doesn't exist yet.
- Mobile Lighthouse for both homepages, 90+.
- A 5-line note per direction: what you did, and what you'd push further.

### Found before it stopped

- **What's graded now:** in `scripts/prep-photos.mjs`, the four `family-*` photos use the `family` tone and the three `ranch-*` photos use the `ranch` tone. The `lauren-*` portraits and `kendall-heifer` already have no grading. Removing those two tones and running `npm run photos -- family- ranch-` does the professional-photo part of fix 1.
- **Listing photos:** I made one graded/ungraded comparison of all 15, but no per-photo picks.
- **Hot tub photo:** used on Home and on Fort Riley.
- **Kitchen photos:** `lauren-kitchen` is the still on Home and the main photo on Fort Riley. `lauren-phone`, by the form on Home and on the Contact page, is a different pose in the same kitchen, so it's probably the repeat Avi means.
- **Video frames** (from one look at every 12th frame, so check closely before choosing): her open smile runs from the start to about 2.5 seconds and is gone by 3. Her eyes are closed around 5.5 seconds. From about 7 seconds to the end it's a soft, closed-mouth smile with her head tilted.
- **KW logos:** `.../LF/Logo/KW-One-Legacy-Partners-logo/` has color, color-on-dark, white and black versions. I didn't see a separate slimmer lockup by file name.

## Done

- All nine pages, the 404 page and both thank-you pages, with a line-by-line check against the approved copy. Only the three photo captions named above are missing, on purpose.
- Photos prepared and placed (see "What's on the pages now"), house numbers covered, every client face listed. The photo grading is about to be undone in the design round.
- PCS guide: two-page PDF, request form (`pcs-guide`), automatic download at `/thanks/pcs-guide/`, and a direct link under the form.
- Six forms coded for Netlify, each with a hidden spam trap: `home-value`, `lets-talk`, `contact`, `pcs-guide`, `k-state`, `first-time-buyer`.
- Layout clean at 390, 768 and 1440. The hero video, the guide's automatic download and the review "Read more" button were tested in Chrome. Mobile Lighthouse on a local production build: Home, Sell, Fort Riley, About and Reviews 100 for Performance, Community 99, and 100 for everything else.

## Open

1. **The design round** (above), when Avi says to start.
2. **Netlify setup with Lauren** (below). Avi was asked whether she's ready and hasn't answered yet.
3. **After staging is live**, check:
   - noindex on pages **and on the PDF** (`curl -I`; the header can't be tested locally)
   - the redirects in `netlify.toml`
   - Lighthouse on the staging URL (SEO will score lower because of noindex)
   - one test form; ask Avi to confirm it reached laurenfarwell8@gmail.com
   - then report the URL, scores, checklist and assumptions, and stop. No form has ever been submitted for real.
4. **Lauren's and her broker's confirmations:** checklist section 4. The main ones are the PDF drive times, the new promises, "family friendly community" in Lindsey B.'s review, and the "Verified review on Zillow" captions.
5. **Photo sign-offs:** checklist section 1, plus the photographers' permission. Lauren doesn't need a credit and is fine showing client faces. That's her own OK: each client's yes is still open.
6. **Films:** the homepage video is in and is due to change in the design round. Lauren hasn't approved it yet. The About and LATITUDE THIRTY NINE° films don't exist yet.
7. **Official KW logo files, and Lauren's new logo.** The site uses rebuilt KW SVGs and a typeset name. The coach said to leave the typeset name for staging.
8. **Domain and launch:** checklist section 5. Not before Avi says so.
9. **A suggestion without an answer:** smoother wording for the Fort Riley Google description. The coach's exact wording is in place, so leave it unless Avi raises it.

## Netlify status

Avi says Lauren has **signed up**. The **repo isn't connected yet**, so there's no staging URL. Walk her through it one step at a time; she does all the signing in:

1. Sign in at app.netlify.com.
2. Add a new project from GitHub and choose `laurenfarwell8/laurensellskansas-site`. GitHub may ask her to give Netlify access to the repo.
3. Deploy. Build settings come from `netlify.toml`. Don't add a domain, and don't set `SITE_ENV`.
4. Turn on form detection in the project's Forms settings.
5. Add an email notification for form submissions to laurenfarwell8@gmail.com.
6. Redeploy, because forms are only picked up by a deploy made after detection is on.

## Local preview

It was running at **http://localhost:4321** when this was written, in the background, for Avi to look at. **Leave it on until he says he's done.** Run these from the repo folder:

```bash
npx astro preview status
npx astro preview stop
npx astro preview --port 4321 --background
```

- It serves `dist/`, so run `npm run build` and refresh the browser to see a change.
- Only one preview runs at a time from this folder. If a new one exits straight away, check `status` for an old one. The design round's three previews need separate worktrees or another way of serving each build.
- Submitting a form locally shows "Page not found". That's expected: forms only work on Netlify.

## Odd things about this Mac (Cohen Studio)

- **GitHub:** the `gh` command is signed in as **TopCrane**, not Lauren (`laurenfarwell8`) or Avi (`MrAviCohen`). It has push access to this private repo but not admin, and pushing works. Don't switch accounts or sign anyone out. Commits here are set to Avi's name in this repo's own git settings.
- **Lighthouse:** Chrome looks for a network proxy (`http://wpad/wpad.dat`) before its first request, which added about 4.5 to 8.5 seconds and once dragged Home down to 88. The site isn't the cause. Test with the proxy off: `--chrome-flags="--headless=new --no-proxy-server"`. The scores above came from a production build on a small local server with gzip.
- **PDF tools:** `pdfinfo` and the rest of poppler aren't installed. `npm run guide` checks the page count and fit itself and won't save a PDF that isn't exactly two pages. After any edit, look at both pages too; a short Swift script using Apple's PDFKit can turn them into images.
- The test scripts for copy, layout and screenshots were temporary and aren't in the repo.
