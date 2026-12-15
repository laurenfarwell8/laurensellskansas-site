// Prepares the photo selects for the site. Originals are only read, never changed.
// Usage: npm run photos            (expects the LF project folder one level up)
//        LF_DIR=/path npm run photos
import sharp from 'sharp';
import path from 'node:path';
import { mkdir } from 'node:fs/promises';

const LF = process.env.LF_DIR ?? path.resolve(import.meta.dirname, '../..');
const PHOTOS = path.join(LF, 'Site Photos');
const NEW = 'New Construction Homes - Desktop Pics';
const USED = 'Non New Constrction Houses Sold - Desktop';
const OUT = path.resolve(import.meta.dirname, '../src/assets/photos');

// grade: listing photos get less saturation, warmer whites and lifted blacks to sit
// next to the golden-hour portraits. The portraits themselves are left as delivered.
const px = (x, y, w, h) => [x / 1400, y / 1050, w / 1400, h / 1050];   // measured on a 1400x1050 preview
const tall = (x, y, w, h) => [x / 1050, y / 1400, w / 1050, h / 1400]; // measured on a 1050x1400 preview

// tone: phone snapshots need more calming than the mini-session portraits, which already match.
const tones = {
  snap: { saturation: 0.82, mul: [0.99, 0.965, 0.915], add: [8, 7, 5] },
  dusk: { saturation: 0.72, mul: [1.06, 0.99, 0.9], add: [8, 7, 5] },
  session: { saturation: 0.92, mul: [0.99, 0.98, 0.955], add: [5, 4, 3] },
};

const selects = [
  { out: 'lauren-prairie', src: 'Lauren Pictures/LaurenF_4.jpg' },
  { out: 'lauren-family', src: 'Lauren Pictures/LaurenF_2.jpg' },
  { out: 'lauren-kitchen', src: 'Lauren Pictures/LaurenF_1.jpg' },
  { out: 'lauren-phone', src: 'Lauren Pictures/LaurenF_3.jpg' },
  { out: 'kendall-heifer', src: 'From Lauren/kendall_heifer_bokeh.jpg' },

  { out: 'white-two-story', src: `${NEW}/8/8. House1.jpeg`, grade: true },
  { out: 'balcony-flint-hills', src: `${NEW}/2. Western Hills/2. House6.jpeg`, grade: true },
  { out: 'fire-table', src: `${NEW}/2. Western Hills/2. House5.jpg`, grade: true },
  { out: 'kitchen-western-hills', src: `${NEW}/2. Western Hills/2. House3.jpg`, grade: true },
  { out: 'living-western-hills', src: `${NEW}/2. Western Hills/2. House13.jpg`, grade: true },
  { out: 'bedroom-western-hills', src: `${NEW}/2. Western Hills/2. House7.jpg`, grade: true },
  { out: 'deck-hot-tub', src: `${NEW}/3. Travers/3. House2.jpg`, grade: true },
  { out: 'woodridge-exterior', src: `${NEW}/1. Woodwridge/1. House4.jpg`, grade: true },
  { out: 'woodridge-kitchen', src: `${NEW}/1. Woodwridge/1. House19.jpg`, grade: true },
  { out: 'woodridge-view', src: `${NEW}/1. Woodwridge/1. House6.jpeg`, grade: true },
  { out: 'great-room-beams', src: `${NEW}/7/7. House5.jpg`, grade: true },

  { out: 'sold-split-level', src: `${USED}/UsedInventoryHouses_1.jpg`, grade: true },
  { out: 'sold-brick-ranch', src: `${USED}/UsedInventoryHouses_2.jpg`, grade: true },
  { out: 'sold-front-porch', src: `${USED}/UsedInventoryHouses_3.jpg`, grade: true },
  { out: 'sold-long-ranch', src: `${USED}/UsedInventoryHouses_4.jpg`, grade: true },
  { out: 'sold-blue-gray', src: `${USED}/UsedInventoryHouses_5.jpg`, grade: true },
  { out: 'sold-craftsman', src: `${USED}/UsedInventoryHouses_6.jpg`, grade: true },

  // Lauren's own photos. crop and hide are [left, top, width, height] as fractions of the upright photo.
  // hide: house numbers, covered before anything else happens to the picture. from: clean wall to cover them with.
  // closing-covered-porch is also cropped to lose a street sign reflected in the right-hand window.
  { out: 'closing-tan-house', src: 'From Lauren/closing_2508_tan_house.jpg', tone: 'snap', hide: [px(440, 408, 72, 76)], crop: px(520, 340, 560, 420) },
  { out: 'closing-covered-porch', src: 'From Lauren/closing_200_covered_porch.jpg', tone: 'snap', hide: [px(632, 476, 60, 41)], from: [px(692, 476, 16, 41)], crop: px(300, 330, 860, 645) },
  { out: 'closing-long-porch', src: 'From Lauren/closing_2105_porch.jpg', tone: 'snap', bright: 1.12, hide: [px(826, 480, 18, 36), px(857, 508, 38, 48)], from: [null, px(897, 508, 14, 48)], crop: px(540, 380, 540, 405) },
  { out: 'closing-brick-dogs', src: 'From Lauren/closing_brick_porch_dogs.jpg', tone: 'snap', crop: px(440, 280, 640, 480) },
  { out: 'closing-sold-sign', src: 'From Lauren/closing_stucco_sold_sign.jpg', tone: 'snap', crop: px(500, 380, 620, 465) },

  { out: 'event-trivia-table', src: 'From Lauren/event_trivia_group_2.jpg', tone: 'snap', crop: px(0, 100, 1400, 700) },
  { out: 'event-trivia-three', src: 'From Lauren/event_trivia_selfie_1.jpg', tone: 'snap', crop: tall(0, 250, 1050, 700) },

  { out: 'session-blue', src: 'From Lauren/minisession_family_blue.jpg', tone: 'session' },
  { out: 'session-girl-lab', src: 'From Lauren/minisession_girl_with_lab.jpg', tone: 'session', crop: [0, 0.145, 0.92, 0.767] },
  { out: 'session-walking', src: 'From Lauren/minisession_family_walking.jpg', tone: 'session' },
  { out: 'session-sunlight', src: 'From Lauren/minisession_family_sunlight.jpg', tone: 'session', crop: [0.13, 0.27, 0.61, 0.61] },
  { out: 'session-parents-boy', src: 'From Lauren/minisession_parents_boy.jpg', tone: 'session' },
  { out: 'session-parents-toddler', src: 'From Lauren/minisession_parents_toddler.jpg', tone: 'session' },
  { out: 'session-sitting', src: 'From Lauren/minisession_family_sitting.jpg', tone: 'session' },
  { out: 'session-red-dress', src: 'From Lauren/minisession_couple_red_dress.jpg', tone: 'session', crop: [0.11, 0.14, 0.78, 0.69] },

  { out: 'ranch-calves', src: 'From Lauren/ranch_cows.jpg', tone: 'session', crop: px(0, 20, 1400, 860) },
  // Cropped to lose the drink can in the cupholder. ranch_raven_in_ranger.jpg is the same shot.
  { out: 'dog-raven', src: 'From Lauren/ranch_raven.jpg', tone: 'dusk', crop: tall(255, 268, 508, 635) },
  { out: 'dog-bailey', src: 'From Lauren/ranch_bailey.jpg', tone: 'snap', crop: tall(120, 200, 880, 1100) },
];

await mkdir(OUT, { recursive: true });
const box = ([x, y, w, h], W, H) => ({ left: Math.round(x * W), top: Math.round(y * H), width: Math.round(w * W), height: Math.round(h * H) });

// Covers the area so nothing under it survives. With a clean strip of wall beside it, the strip's
// color is stretched across, so siding lines carry on. Without one, the area itself is averaged to a smear.
async function hideArea(buf, area, strip) {
  const { width: w, height: h, left, top } = area;
  const source = strip
    ? sharp(buf).extract({ ...strip, top, height: h }).resize(1, h, { fit: 'fill' })
    : sharp(buf).extract(area).resize(3, 4, { fit: 'fill', kernel: 'cubic' });
  const tiny = await source.png().toBuffer();
  const rgb = await sharp(tiny).resize(w, h, { fit: 'fill', kernel: 'cubic' }).blur(strip ? 0.8 : Math.max(4, w / 12)).removeAlpha().png().toBuffer();
  const soft = Math.round(Math.min(w, h) * 0.06);
  const mask = await sharp({ create: { width: w - soft * 2, height: h - soft * 2, channels: 3, background: '#fff' } })
    .extend({ top: soft, bottom: soft, left: soft, right: soft, background: '#000' }).blur(Math.max(0.5, soft / 2)).toColourspace('b-w').png().toBuffer();
  const patch = await sharp(rgb).joinChannel(await sharp(mask).extractChannel(0).raw().toBuffer(), { raw: { width: w, height: h, channels: 1 } }).png().toBuffer();
  return sharp(buf).composite([{ input: patch, left, top }]).png({ compressionLevel: 1 }).toBuffer();
}

const only = process.argv.slice(2); // npm run photos -- closing  (only outputs starting with that)
for (const { out, src, grade, tone, hide = [], from, crop, bright } of selects.filter((x) => !only.length || only.some((o) => x.out.startsWith(o)))) {
  let buf = await sharp(path.join(PHOTOS, src)).rotate().toColourspace('srgb').png({ compressionLevel: 1 }).toBuffer();
  const { width: W, height: H } = await sharp(buf).metadata();
  for (const [i, h] of hide.entries()) buf = await hideArea(buf, box(h, W, H), from?.[i] && box(from[i], W, H));
  if (crop) buf = await sharp(buf).extract(box(crop, W, H)).png({ compressionLevel: 1 }).toBuffer();
  let img = sharp(buf).resize({ width: 2200, height: 2200, fit: 'inside', withoutEnlargement: true });
  if (grade) img = img.modulate({ saturation: 0.72 }).linear([0.95, 0.93, 0.885], [11, 10, 9]);
  if (tone) img = img.modulate({ saturation: tones[tone].saturation, brightness: bright ?? 1 }).linear(tones[tone].mul, tones[tone].add);
  // Metadata (including any GPS position) is dropped by default.
  const info = await img.jpeg({ quality: 88, mozjpeg: true }).toFile(path.join(OUT, `${out}.jpg`));
  console.log(out, `${info.width}x${info.height}`, `${Math.round(info.size / 1024)} KB`);
}
