# laurensellskansas.com

Website for Lauren Farwell, REALTOR®, Keller Williams One Legacy Partners, LLC. Astro, static output, plain CSS.

    npm install
    npm run dev        # local preview
    npm run build      # builds to dist/ (staging: noindex)
    npm run photos     # re-prepares photo selects; needs the LF project folder one level up
    npm run guide      # rebuilds the PCS guide PDF; needs Google Chrome

- **Staging is the default.** Every build is noindex unless `SITE_ENV=production` is set.
- **PCS guide:** edit the words in `guide/pcs-guide.html`, run `npm run guide`, and commit the new PDF in `public/guides/`. It won't save if the text no longer fits on two pages.
- **Films:** put `home-hero.mp4`, `about-film.mp4` or `latitude-thirty-nine.mp4` in `public/films/` and rebuild. The slot switches on by itself.
- **Facts, phone, links:** `src/data/site.ts`. **Reviews:** `src/data/reviews.ts`.
- **Keller Williams rule:** `src/components/Brand.astro` keeps the KW logo beside Lauren's name. Don't show one without the other.
- **Before launch:** see `LAUNCH-CHECKLIST.md`.
