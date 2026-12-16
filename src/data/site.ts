import { existsSync } from 'node:fs';
import { join } from 'node:path';

export const live = process.env.SITE_ENV === 'production';

export const contact = {
  phone: '(785) 564-2693',
  tel: 'tel:+17855642693',
  sms: 'sms:+17855642693',
  email: 'laurenfarwell8@gmail.com',
  mailto: 'mailto:laurenfarwell8@gmail.com',
  facebook: 'https://www.facebook.com/laurenfarwell.kwonelegacypartners',
  instagram: 'https://www.instagram.com/laurenfarwell_kwrealtor/',
};

export const brokerage = 'Keller Williams One Legacy Partners, LLC';
export const zillow = 'https://www.zillow.com/profile/Lauren%20Farwell';
export const searchHomes = 'https://laurensellskansas.kw.com/';
export const luxGroup = 'https://www.luxgrouppm.com';
// Built by `npm run guide` from guide/pcs-guide.html.
export const pcsGuide = '/guides/Fort-Riley-PCS-Home-Buying-Guide.pdf';

// Drop a finished film into public/films/ with one of these names and rebuild.
// Until the file exists, its slot shows the poster image only.
const film = (file: string) => (existsSync(join(process.cwd(), 'public/films', file)) ? `/films/${file}` : null);
export const films = {
  homeHero: film('home-hero.mp4'),
  about: film('about-film.mp4'),
  latitude: film('latitude-thirty-nine.mp4'),
  latitudeSmall: film('latitude-thirty-nine-720.mp4'),
  // The 23-second teaser montage from the LATITUDE THIRTY NINE° site. It loops silently behind the Sell film panel.
  teaser: film('film-teaser.mp4'),
  teaserSmall: film('film-teaser-720.mp4'),
  teaserPosterWebp: film('film-teaser-poster.webp'),
  teaserPosterJpg: film('film-teaser-poster.jpg'),
};

export const buyLinks = [
  { href: '/fort-riley/', label: 'Fort Riley moves' },
  { href: '/k-state/', label: 'K-State families' },
  { href: '/first-time-buyers/', label: 'First-time buyers' },
  { href: searchHomes, label: 'Search homes', external: true },
];
export const aboutLinks = [
  { href: '/about/', label: 'About Lauren' },
  { href: '/community/', label: 'Community' },
];
