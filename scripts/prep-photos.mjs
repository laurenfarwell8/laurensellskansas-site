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
const PRO = 'From Lauren/Pro';
const OUT = path.resolve(import.meta.dirname, '../src/assets/photos');

// grade: listing photos get less saturation, warmer whites and lifted blacks to sit
// next to the golden-hour portraits. The portraits themselves are left as delivered.
const px = (x, y, w, h) => [x / 1400, y / 1050, w / 1400, h / 1050];   // measured on a 1400x1050 preview

// tone: phone snapshots need more calming than the mini-session portraits, which already match.
const tones = {
  snap: { saturation: 0.82, mul: [0.99, 0.965, 0.915], add: [8, 7, 5] },
  session: { saturation: 0.92, mul: [0.99, 0.98, 0.955], add: [5, 4, 3] },
  // Professional family and ranch photos. The older ranch set has blue skies and green grass, so it gets warmed more.
  family: { saturation: 0.9, mul: [0.99, 0.985, 0.96], add: [4, 3, 3] },
  ranch: { saturation: 0.8, mul: [1.04, 1.0, 0.915], add: [8, 6, 5] },
};

const selects = [
  { out: 'lauren-prairie', src: `${PRO}/pro_lauren_prairie_golden_portrait.jpg` },
  { out: 'lauren-front-door', src: `${PRO}/pro_lauren_front_door_welcome.jpg` },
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


  { out: 'session-blue', src: 'From Lauren/minisession_family_blue.jpg', tone: 'session' },
  { out: 'session-girl-lab', src: 'From Lauren/minisession_girl_with_lab.jpg', tone: 'session', crop: [0, 0.145, 0.92, 0.767] },
  { out: 'session-walking', src: 'From Lauren/minisession_family_walking.jpg', tone: 'session' },
  { out: 'session-sunlight', src: 'From Lauren/minisession_family_sunlight.jpg', tone: 'session', crop: [0.13, 0.27, 0.61, 0.61] },
  { out: 'session-parents-boy', src: 'From Lauren/minisession_parents_boy.jpg', tone: 'session' },
  { out: 'session-parents-toddler', src: 'From Lauren/minisession_parents_toddler.jpg', tone: 'session' },
  { out: 'session-sitting', src: 'From Lauren/minisession_family_sitting.jpg', tone: 'session' },
  { out: 'session-red-dress', src: 'From Lauren/minisession_couple_red_dress.jpg', tone: 'session', crop: [0.11, 0.14, 0.78, 0.69] },

  { out: 'family-sunflare', src: `${PRO}/pro_family_field_sunflare.jpg`, tone: 'family' },
  { out: 'family-sunset-road', src: `${PRO}/pro_family_gravel_road_sunset.jpg`, tone: 'family' },
  { out: 'family-walking', src: `${PRO}/pro_family_gravel_road_walking.jpg`, tone: 'family' },
  { out: 'family-closeup', src: `${PRO}/pro_family_closeup_golden.jpg`, tone: 'family' },
  // Cropped in on the cow whose ear tag reads "L&F AA", so the tag stays readable on the page.
  { out: 'ranch-herd', src: `${PRO}/pro_older_angus_herd_closeup.jpg`, tone: 'ranch', crop: [0.33, 0.27, 0.54, 0.54] },
  { out: 'ranch-herd-tall', src: `${PRO}/pro_older_angus_herd_closeup.jpg`, tone: 'ranch', crop: [0.345, 0.26, 0.31, 0.58] },
  { out: 'ranch-prairie', src: `${PRO}/pro_older_feeding_cattle_prairie.jpg`, tone: 'ranch' },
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
