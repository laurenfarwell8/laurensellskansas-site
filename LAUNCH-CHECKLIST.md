# Launch checklist

Nothing here blocks staging. Everything here needs a yes before laurensellskansas.com points to this site.

## 1. Photo sign-offs

**Client faces: none on the site right now.** The client-event and closing photos aren't in the project folder yet. When they're added, list each one here with the client's OK.

| Image | Who is in it | Where | OK'd |
| --- | --- | --- | --- |
| `lauren-family.jpg` | Lauren, Eric, Easton, Kendall, Lucas (children's faces) | Home, About | [ ] Lauren |
| `kendall-heifer.jpg` | Kendall (child's face) | About | [ ] Lauren |

## 2. Accounts and forms

- [ ] Netlify site created under Lauren's account
- [ ] Form detection turned on, and email notifications for every form sent to laurenfarwell8@gmail.com
- [ ] Test submission received by Lauren for each form: `home-value`, `lets-talk`, `contact`, `pcs-guide`, `k-state`, `first-time-buyer`
- [ ] Netlify's form limits checked against her plan
- [ ] Analytics and Google Business Profile, under Lauren's accounts

## 3. Still open from the handoff

- [ ] KW's official One Legacy Partners logo files (from KWConnect or the office). The site uses the rebuilt SVGs.
- [ ] Lauren's new logo. The site uses the mockup's typeset wordmark; she needs to approve it or have one designed.
- [ ] Full wording of the reviews, from Zillow (see section 4)
- [ ] Zillow's terms on reusing review text, or switch to Zillow's own widget
- [ ] Films: homepage loop, About film, LATITUDE THIRTY NINE° film. The slots are built and say "Film coming soon."
- [ ] Final photo selects, then Kling push-ins
- [ ] Originals of the calves, Raven and Bailey photos. The site uses the copies embedded in the mockup, which are small.
- [ ] Client-event photos for the Community page
- [ ] The PCS guide itself. The form is live in a "coming soon" state, so requests will start a list Lauren has to email.

## 4. Things to confirm (assumed or written by the builder)

**Reviews**
- Only wording that appears in the review selects file or the approved mockup is quoted. Some quotes are short fragments.
- Usernames that don't clearly show a real name are labelled "Buyer" or "First-time buyer", not given a guessed name.
- Michael G., Zac S., Dan S. and Katie L. had no exact wording on file, so the Reviews page summarizes them and says so.
- The November 2016 seller review (sold in one day) was left out because it comes close to a speed claim.

**Copy written to fill approved outlines. Lauren should read it.**
- Sell: the four short paragraphs (pricing, preparation, marketing, communication), the film introduction, and "Start with an honest number"
- Fort Riley: the sentence under each of the four steps, and the drive-times row
- K-State: "Three numbers decide it", the rent-or-sell rows, and the faculty and staff row
- First-time buyers: the four steps and the plain-English word list
- About: the short ranch introduction. Community: "Closing day isn't the last time you'll see me"
- Long bio: the "proudest of" and "love handing keys" lines, as already noted in LF-COPY.md

**Facts**
- "Recently sold": three of the four photos are dated March to August 2026. The Woodridge home's date isn't on file (its photo file is from 2024 or earlier). Confirm it counts as recent, or swap it.
- "#5 of 466, 2026", "87 reviews" and "11 years" will go out of date. Set a reminder to update them.
- Old-site address redirects are in `netlify.toml`. `/buy` goes to First-time buyers, and the old blog and resources pages go to the homepage. Old blog posts and property pages are not redirected one by one.

**Design choices**
- Small brass, blush and grey text uses slightly darker shades than the palette so it's readable on cream. The palette colors are used everywhere else.
- Phones get a hamburger menu and a fixed Call / Text / Let's talk bar, in place of the mockup's Call button.
- The slow zoom on the main photo runs on desktop only, because it made phones score as slow.
- The browser-tab icon is a prairie sunrise with no name or initials, so the KW rule doesn't apply to it.
- "REALTORS" in the association's name has the ® added.

**Compliance, for Lauren's broker**
- [ ] Footer disclosure, license number and Equal Housing mark reviewed. The Equal Housing logo is redrawn; swap in the official file if the office prefers.
- [ ] Whether the forms need a privacy policy or a text-message consent line. None has been added.

## 5. Going live: domain and DNS

1. Finish sections 1 to 4.
2. In Netlify, set the environment variable `SITE_ENV` to `production` and redeploy. This removes noindex from the pages, the headers and robots.txt, and adds the sitemap.
3. In Netlify, add `laurensellskansas.com` and `www.laurensellskansas.com` as custom domains, with www as the primary (the site's links assume www).
4. Lauren signs in to GoDaddy. Write down every current DNS record first. Then change only the website records to the values Netlify shows. Leave any MX and TXT records alone.
5. Wait for Netlify's HTTPS certificate, then check the homepage, one inner page, one old address (`/testimonials`) and one form.
6. Add the site to Google Search Console and submit `/sitemap-index.xml`.
7. Keep the Wix site for a couple of weeks, then cancel it. Check first that the domain isn't managed or renewed through Wix.
