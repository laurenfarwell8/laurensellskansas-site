# Builder handoff

Written 2026-12-15 for a builder starting with no context.

## The project in brief

This is the new website for **Lauren Farwell**, REALTOR®, Keller Williams One Legacy Partners, LLC, Manhattan, Kansas. It replaces her Wix site at laurensellskansas.com. **Avi Cohen** (her brother, he/him) is the client contact and the person you'll be talking to. A separate **coach** thread plans the work and writes the copy; Avi pastes its instructions to you. You build, check, push and report back.

**Where it stands:** all nine pages are built with the approved copy, the PCS guide PDF is done, and everything is pushed. Nothing is online yet. **The next step is connecting the repo to Netlify with Lauren.**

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
- Palette: cream #F7F2EA, sand #EDE3D4, blush #B07C6E, ink #1F1B17, brass #A4834A.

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

## Done

- All nine pages, the 404 page and both thank-you pages, with a line-by-line check against the approved copy.
- Photos prepared, house numbers covered, every client face listed.
- PCS guide: two-page PDF, request form (`pcs-guide`), automatic download at `/thanks/pcs-guide/`, and a direct link under the form.
- Six forms coded for Netlify, each with a hidden spam trap: `home-value`, `lets-talk`, `contact`, `pcs-guide`, `k-state`, `first-time-buyer`.
- Layout clean at 390, 768 and 1440. Mobile Lighthouse on a local production build: Home, Sell, Fort Riley, About and Reviews 100 for Performance, Community 99, and 100 for everything else.

## Open

1. **Netlify setup with Lauren** (next section).
2. **After staging is live**, check:
   - noindex on pages **and on the PDF** (`curl -I`; the header can't be tested locally)
   - the redirects in `netlify.toml`
   - Lighthouse on the staging URL (SEO will score lower because of noindex)
   - one test form; ask Avi to confirm it reached laurenfarwell8@gmail.com
   - then report the URL, scores, checklist and assumptions, and stop. No form has ever been submitted for real.
3. **Lauren's and her broker's confirmations:** checklist section 4. The main ones are the PDF drive times, the new promises, "family friendly community" in Lindsey B.'s review, and the "Verified review on Zillow" captions.
4. **Photo sign-offs:** checklist section 1, plus the photographers' permission. Lauren doesn't need a credit and is fine showing client faces.
5. **Films:** the homepage loop is in, made from `.../LF/Site Photos/From Lauren/lauren-hero-higgsfield.mp4` by playing it forward then backward so it doesn't jump. Its still is the matching kitchen portrait, so change the two together. The About and LATITUDE THIRTY NINE° films don't exist yet.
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

It was running at **http://localhost:4321** when this was written, in the background, for Avi to look at. **Leave it on until he says he's done.** Run these from the repo folder:

```bash
npx astro preview status
npx astro preview stop
npx astro preview --port 4321 --background
```

- It serves `dist/`, so run `npm run build` and refresh the browser to see a change.
- Only one preview runs at a time. If a new one exits straight away, check `status` for an old one.
- Submitting a form locally shows "Page not found". That's expected: forms only work on Netlify.

## Odd things about this Mac (Cohen Studio)

- **GitHub:** the `gh` command is signed in as **TopCrane**, not Lauren (`laurenfarwell8`) or Avi (`MrAviCohen`). It has push access to this private repo but not admin, and pushing works. Don't switch accounts or sign anyone out. Commits here are set to Avi's name in this repo's own git settings.
- **Lighthouse:** Chrome looks for a network proxy (`http://wpad/wpad.dat`) before its first request, which added about 4.5 to 8.5 seconds and once dragged Home down to 88. The site isn't the cause. Test with the proxy off: `--chrome-flags="--headless=new --no-proxy-server"`. The scores above came from a production build on a small local server with gzip.
- **PDF tools:** `pdfinfo` and the rest of poppler aren't installed. `npm run guide` checks the page count and fit itself and won't save a PDF that isn't exactly two pages. After any edit, look at both pages too.
- The earlier builder's test scripts were temporary and aren't in the repo.
