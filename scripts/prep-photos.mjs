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
];

await mkdir(OUT, { recursive: true });
for (const { out, src, grade } of selects) {
  let img = sharp(path.join(PHOTOS, src)).rotate().resize({ width: 2200, height: 2200, fit: 'inside', withoutEnlargement: true });
  if (grade) img = img.modulate({ saturation: 0.72 }).linear([0.95, 0.93, 0.885], [11, 10, 9]);
  // Metadata (including any GPS position) is dropped by default.
  const info = await img.toColourspace('srgb').jpeg({ quality: 88, mozjpeg: true }).toFile(path.join(OUT, `${out}.jpg`));
  console.log(out, `${info.width}x${info.height}`, `${Math.round(info.size / 1024)} KB`);
}
