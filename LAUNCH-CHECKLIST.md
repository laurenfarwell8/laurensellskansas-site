# Launch checklist

Nothing here blocks staging. Everything here needs a yes before laurensellskansas.com points to this site.

## 1. Photo sign-offs

Client faces are on the staging site. **Each photo below needs a yes from everyone in it (a parent, for children) before launch.** File names are in `src/assets/photos/`; the originals in `Site Photos/From Lauren/` are unchanged.

**Closing photos**

| Image | Original | Who is in it | Where | OK'd |
| --- | --- | --- | --- | --- |
| `closing-brick-dogs.jpg` | `closing_brick_porch_dogs.jpg` | Two clients, two dogs | Home, Reviews | [ ] |
| `closing-sold-sign.jpg` | `closing_stucco_sold_sign.jpg` | Two clients | Home, Reviews | [ ] |
| `closing-covered-porch.jpg` | `closing_200_covered_porch.jpg` | Two clients | Home, First-time buyers | [ ] |
| `closing-long-porch.jpg` | `closing_2105_porch.jpg` | Two clients | Home, Reviews | [ ] |
| `closing-tan-house.jpg` | `closing_2508_tan_house.jpg` | Two clients | Reviews | [ ] |

**Client events**

| Image | Original | Who is in it | Where | OK'd |
| --- | --- | --- | --- | --- |
| `event-trivia-table.jpg` | `event_trivia_group_2.jpg` | Lauren and four clients | Community, About | [ ] |
| `event-trivia-three.jpg` | `event_trivia_selfie_1.jpg` | Lauren and two clients (other guests in the background) | Community | [ ] |
| `session-blue.jpg` | `minisession_family_blue.jpg` | Two adults, **two children** | Community | [ ] |
| `session-girl-lab.jpg` | `minisession_girl_with_lab.jpg` | **One child**, alone with a dog | Community | [ ] |
| `session-walking.jpg` | `minisession_family_walking.jpg` | Two adults, **three children** | Community | [ ] |
| `session-parents-boy.jpg` | `minisession_parents_boy.jpg` | Two adults, **one child** | Community | [ ] |
| `session-sunlight.jpg` | `minisession_family_sunlight.jpg` | Two adults, **two children** | Community | [ ] |
| `session-parents-toddler.jpg` | `minisession_parents_toddler.jpg` | Two adults, **one child** | Community | [ ] |
| `session-sitting.jpg` | `minisession_family_sitting.jpg` | Two adults, **four children** | About | [ ] |
| `session-red-dress.jpg` | `minisession_couple_red_dress.jpg` | Two adults | About | [ ] |

**Lauren's family**

| Image | Who is in it | Where | OK'd |
| --- | --- | --- | --- |
| `lauren-family.jpg` | Lauren, Eric, Easton, Kendall, Lucas (children's faces) | Home, About | [ ] Lauren |
| `kendall-heifer.jpg` | Kendall (child's face) | About | [ ] Lauren |

**Also confirm**

- [ ] The photographer who shot the mini sessions allows them on a business website, and whether they want a credit.
- [ ] Lauren is fine with the closing photos sitting near reviews. The people pictured aren't presented as the reviewers, and nothing says the couple on the First-time buyers page are first-time buyers.
- [x] Drinks on the table, and a bar in the background, in the trivia photos: approved by the coach, as cropped. Lauren still signs off on the people in them (table above).

**What was edited**

- House numbers: covered on `closing-covered-porch` and `closing-long-porch` (filled with matching siding or blurred). On `closing-tan-house` they are covered and then cropped out of the picture.
- `closing-covered-porch` is also cropped to remove a street sign that was readable, in mirror image, in a window reflection.
- `ranch_raven.jpg` is the same shot as `ranch_raven_in_ranger.jpg` and has the beer can in it too. The site uses it cropped, with no can. `ranch_raven_in_ranger.jpg` isn't used.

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
- [ ] The PCS guide itself. The form is live in a "coming soon" state, so requests will start a list Lauren has to email.

## 4. Things to confirm (assumed or written by the builder)

**Reviews**
- Only wording that appears in the review selects file or the approved mockup is quoted. Some quotes are short fragments.
- Usernames that don't clearly show a real name are labelled "Buyer" or "First-time buyer", not given a guessed name.
- Michael G., Zac S., Dan S. and Katie L. had no exact wording on file, so the Reviews page summarizes them and says so.
- The November 2016 seller review (sold in one day) was left out because it comes close to a speed claim.

**Copy written by the builder**
- Every line is listed in section 6, at the bottom.
- The long bio's "proudest of" and "love handing keys" lines came from LF-COPY.md, which asks Lauren to glance at them.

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

## 6. Every line the builder wrote

**Coach review: done, approved with edits to G2, F12 and R4 (made below). Still pending: Lauren's read.** These are the lines on the built pages that are **not** in `LF-COPY.md` or the approved homepage mockup. Anything not listed was copied from one of those two, or is a quoted review. *(adapted)* means the idea is in the approved copy or mockup but the wording was changed. Nothing here will be changed until Lauren has read it.

The homepage has no builder-written sentences. Apart from the headline change just below, the only added words there are the "#SoldWithLauren" and "Sold" captions on the closing photos.

Not listed: photo descriptions for screen readers, "Film coming soon", and plain form labels such as Name and Email.

### Headline change (2026-12-14)

Approved by Avi, Lauren to confirm. These replace the headlines in `LF-COPY.md` and the mockup.

| # | Where | Line | Lauren |
| --- | --- | --- | --- |
| H1 | Homepage headline, and the social share card | Eleven years. 500+ homes. Every one of them personal. | [ ] |
| H2 | Homepage, under the headline | I grew up in Manhattan and taught kindergarten at Fort Riley before I sold my first house. Most of my business now comes from past clients and the friends they send my way, and those relationships are what I’m proudest of. | [ ] |
| H3 | About page headline | From a Fort Riley classroom to 500+ homes across the Flint Hills. | [ ] |

### Sell

| # | Section | Line |
| --- | --- | --- |
| S1 | How I sell a home: label | How I sell a home |
| S2 | Pricing | Your price comes from what homes near yours actually sold for, not from an online estimate. |
| S3 | Pricing | A website has never walked through your house. I will. |
| S4 | Preparation | Before you list, I’ll give you staging and repair advice: what’s worth doing, what you can skip, and what order to do it in. |
| S5 | Marketing | Most buyers meet your house on a phone first, so the pictures have to do it justice. |
| S6 | Communication | Updates by text or call at every step, and same-day replies when you have a question. *(adapted)* |
| S7 | Communication | Problems get handled behind the scenes, so you get solutions, not stress. *(adapted from the mockup)* |
| S8 | Film: introduction | LATITUDE THIRTY NINE° is a Manhattan condo building I represent. *(adapted from the mockup)* |
| S9 | Film: introduction | Most homes don’t need a film like this, and not every listing gets one. |
| S10 | Film: introduction | It’s here to show how far the marketing can go when a property calls for it. |
| S11 | Price range: label | Your price range |
| S12 | Price range: headline | Start with an honest number. |
| S13 | Price range | Whether you’re listing this spring or only wondering, I’ll look at recent sales near you and tell you what I see. You’ll hear back the same day. |

### Fort Riley

| # | Section | Line |
| --- | --- | --- |
| F1 | Steps: label | How it works from far away |
| F2 | Step 1, Orders & a clear timeline | Tell me your report date and we’ll work backward from it, so you know what has to happen and when. |
| F3 | Step 2, Live video tours | You tell me where to point the camera, and I’ll show you the street and the basement along with the kitchen. |
| F4 | Step 3, Offer & inspection | We write the offer together. |
| F5 | Step 3, Offer & inspection | I’ll be at the inspection if you’d like me there, and I’ll walk you through what it turns up. *(first half adapted)* |
| F6 | Step 4, Final walk-through and keys | I do the final walk-through, and the keys are handed over at closing. *(adapted)* |
| F7 | Drive times | Ask me for real drive times to the gates from Manhattan, Junction City, Ogden and Wamego. *(adapted)* |
| F8 | Drive times | You’ll get the facts, and you decide where home is. |
| F9 | VA loans | I work with VA loans all the time. *(adapted)* |
| F10 | Reviews: label | Military families and long-distance buyers |
| F11 | Reviews: headline | They bought from far away, too. |
| F12 | Reviews | Every one of these comes from a Zillow review. |
| F13 | PCS guide: label | Free guide · Coming soon |
| F14 | PCS guide form: heading | Be first to get it |
| F15 | PCS guide form | I’m still putting the guide together. Leave your email and I’ll send it as soon as it’s ready. |
| F16 | PCS guide form | Orders already in hand? Text me and we’ll start now. |
| F17 | PCS guide form: label and button | Report date, if you know it · Month and year · Send me the guide |

### K-State

| # | Section | Line |
| --- | --- | --- |
| K1 | Top of page: button | Run the numbers with me |
| K2 | Before you buy: label | Before you buy |
| K3 | Before you buy: headline | Three numbers decide it. |
| K4 | Before you buy | If they work, we go look at houses. If they don’t, I’ll tell you, and renting is a perfectly good answer. |
| K5 | The purchase price | What homes near campus are actually selling for, and what the monthly payment looks like next to four years of rent. |
| K6 | The upkeep | Taxes, insurance, repairs and yard work. They’re easy to leave out of the math, and they belong in it. |
| K7 | The exit plan | What happens after graduation: sell it, or keep it and rent it out. It’s better to know before you make an offer. |
| K8 | After graduation: label | After graduation |
| K9 | Rent it out | My company, Lux Group Property Management, handles tenant placement, rent collection, repairs, marketing and leasing across the Flint Hills, so you can own it from another city. *(services listed in the handoff)* |
| K10 | Sell it | When you’re ready, I’ll price it from real local sales and have it professionally photographed. Here’s how I sell a home. |
| K11 | Joining the faculty or staff? | Same straight numbers, different timeline. If you’re moving from out of town, we can tour on live video first. |
| K12 | Form introduction: label | Talk it through |
| K13 | Form introduction: headline | Send me what you’re weighing. |
| K14 | Form introduction | A rough budget and a start date are plenty to begin with. You’ll hear back the same day. |
| K15 | Form: heading | Buy or rent? Let’s find out. |
| K16 | Form | No pressure either way. I’ll walk you through the numbers. |
| K17 | Form: labels and choices | When would you need it? · Not sure yet · This semester · Next school year · More than a year out · Budget, start date, or what rent looks like right now. |
| K18 | Form introduction: link | Search homes for sale now |

### First-time buyers

| # | Section | Line |
| --- | --- | --- |
| B1 | Top of page: button | Ask me anything |
| B2 | Steps: label | What happens, in order |
| B3 | Step 1, We talk | What you want, what worries you, and when you’d like to move. A text is a fine way to start. |
| B4 | Step 2, Your lender call | You’ll find out what you can borrow and what the real monthly number looks like, before you fall for a house. |
| B5 | Step 3, Looking and offering | We look at houses at your pace. When one fits, I explain the offer line by line before you sign it. |
| B6 | Step 4, Inspection to keys | I keep the dates and details moving and tell you what’s next. We do a final walk-through, and you get the keys at closing. |
| B7 | Word list: label and headline | The translation · Words you’ll hear, in plain English. |
| B8 | Pre-approval | A lender’s letter saying how much they expect to lend you. It’s the first step, because sellers want to see it with your offer. |
| B9 | Down payment | The part of the price you pay up front. How much depends on your loan. |
| B10 | Earnest money | A deposit you make when your offer is accepted, to show you mean it. It normally counts toward what you owe at closing. |
| B11 | Inspection | A professional goes through the house and writes up what they find, so you know what you’re buying. |
| B12 | Appraisal | The lender’s check that the house is worth what you’re paying. |
| B13 | Closing costs | Fees for the loan, title and paperwork, separate from your down payment. Your lender gives you an estimate early on. |
| B14 | Escrow | An account, usually run by your lender, that sets aside part of each payment for property taxes and insurance. |
| B15 | Reviews: label and headline | From first-time buyers · What it felt like. |
| B16 | Form introduction: label and headline | Your turn · Ask the question you think is too basic. |
| B17 | Form introduction | It isn’t. Send it over and you’ll hear back the same day. |
| B18 | Form: heading | Start with a question |
| B19 | Form | You don’t need a lender, a budget or a plan yet. |
| B20 | Form: labels | When might you buy? · What you’re wondering about. |
| B21 | Form introduction: link | Search homes for sale now |

### About

| # | Section | Line |
| --- | --- | --- |
| A1 | After the bio: link | More about the community work |
| A2 | Client event photos: captions | Client photo sessions · Client trivia |
| A3 | Ranch: label | Off the clock |
| A4 | Ranch | It’s our family’s cattle ranch in northern Riley County, and it’s where you’ll find Eric, the kids, Raven, Bailey and me when I’m not showing houses. |
| A5 | Ranch: photo caption | Kendall and a heifer |

### Community

| # | Section | Line |
| --- | --- | --- |
| C1 | Where I serve: label | Where I serve |
| C2 | Where I serve | I support many local charities and organizations, with time as well as money. *(second half added, from the handoff)* |
| C3 | Riley County Grade School PTO | Member. My husband Eric teaches 6th grade there. *(fact from the handoff)* |
| C4 | Client appreciation: headline | Closing day isn’t the last time you’ll see me. |
| C5 | Client appreciation | I host get-togethers for the people I’ve worked with, because the relationships are what I’m proudest of. |
| C6 | Client event photos: captions | Client trivia · Mini photo sessions |

### Reviews

| # | Section | Line |
| --- | --- | --- |
| R1 | Group headings | Fort Riley families and buyers from far away · Sellers, and people who’ve done both |
| R2 | Under the reviews | “…” marks where a review has been shortened. The full text of each one is on my Zillow profile. |
| R3 | Summaries: label and headline | The situations behind the stars · Moves that didn’t start in Kansas. |
| R4 | Summaries | Summaries in my words, each from a Zillow review. |
| R5 | Michael G., July 2025 | Bought in Junction City while his wife, an Army captain, was PCSing to Fort Riley. |
| R6 | Zac S., October 2023 | An Army officer and first-time buyer moving from Georgia. The review mentions FaceTimes, photos, and help on evenings and weekends. |
| R7 | Dan S., September 2016 | Started house-hunting while deployed, with walk-throughs over Skype. |
| R8 | Katie L., May 2016 | Was leaving the military and bought from Florida without seeing the house in person. |
| R9 | Labels under quotes (also used on other pages) | Buyer, Wamego · First-time buyers, Manhattan · First-time buyer · bought from out of state · bought virtually, then sold · Military family, virtual-only tours · sold in Manhattan · bought and sold |

### Contact, thank-you pages and page not found

| # | Section | Line |
| --- | --- | --- |
| T1 | Contact form: label | When are you hoping to move? |
| T2 | Thank-you page | Got it. Thank you. You’ll hear back from me the same day. If it can’t wait, call or text. |
| T3 | PCS guide thank-you page | You’re on the list. I’ll email the Fort Riley PCS guide as soon as it’s ready. If you already have orders, don’t wait for it. Text me and we’ll get started. |
| T4 | Page not found | This page moved without leaving a forwarding address. Try the menu above, or tell me what you were looking for. |
| T5 | Thank-you pages and page not found: link | Back to the homepage |

### Google titles and descriptions (LF-COPY.md asked for these to be written)

| # | Section | Line |
| --- | --- | --- |
| G1 | Sell | Sell Your Home in Manhattan, KS<br>Selling around Manhattan, KS? Pricing from real local sales, professional photography on every listing, and straight updates by text or call. |
| G2 | Fort Riley | Fort Riley PCS Home Buying<br>PCSing to Fort Riley? Tour on live video, get honest eyes on every house, and many close before their moving truck arrives, with a former Fort Riley teacher. |
| G3 | K-State | Buying Near K-State<br>Buying a house for a K-State student instead of paying four years of rent? Honest local numbers, and property management ready after graduation. |
| G4 | First-time buyers | First-Time Home Buyers in Manhattan, KS<br>Buying your first home around Manhattan, KS? Straight answers on down payments, closing costs and inspections from a former kindergarten teacher. |
| G5 | About | About Lauren Farwell, REALTOR®<br>Manhattan native, K-State grad and former Fort Riley kindergarten teacher. 11 years and 500+ homes across the Flint Hills. |
| G6 | Reviews | 87 Five-Star Reviews<br>87 Zillow reviews, every one five stars. Read what first-time buyers, sellers and Fort Riley military families say about working with Lauren. |
| G7 | Community | Community<br>The boards, committees and client get-togethers Lauren gives her time to around Manhattan, Fort Riley and the Flint Hills. |
| G8 | Contact | Contact Lauren Farwell, REALTOR®<br>Call, text or send a note about buying or selling around Manhattan, Fort Riley and the Flint Hills. You’ll hear back the same day. |
