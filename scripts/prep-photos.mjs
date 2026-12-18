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
const FILM = 'Manhattan Frames/From Film';
const OUT = path.resolve(import.meta.dirname, '../src/assets/photos');

// Lauren's professional photos (Pro, the LaurenF portraits, Kendall's) are used exactly as delivered: resized and
// compressed only. Don't grade them. Listing photos were compared graded and ungraded one by one on 2026-12-15, and
// only three kept the treatment (grade: less saturation, warmer whites), because their greens and concrete are harsh.
const px = (x, y, w, h) => [x / 1400, y / 1050, w / 1400, h / 1050];   // measured on a 1400x1050 preview

// tone: phone snapshots need more calming than the mini-session portraits, which already match.
const tones = {
  snap: { saturation: 0.82, mul: [0.99, 0.965, 0.915], add: [8, 7, 5] },
  session: { saturation: 0.92, mul: [0.99, 0.98, 0.955], add: [5, 4, 3] },
};

const selects = [
  { out: 'lauren-prairie', src: `${PRO}/pro_lauren_prairie_golden_portrait.jpg` },
  { out: 'lauren-front-door', src: `${PRO}/pro_lauren_front_door_welcome.jpg`, max: 3000 },
  { out: 'lauren-phone', src: 'Lauren Pictures/LaurenF_3.jpg', max: 3000 },
  { out: 'lauren-kitchen', src: 'Lauren Pictures/LaurenF_1.jpg', max: 3000 },
  { out: 'kendall-heifer', src: 'From Lauren/kendall_heifer_bokeh.jpg' },

  { out: 'white-two-story', src: `${NEW}/8/8. House1.jpeg` },
  { out: 'balcony-flint-hills', src: `${NEW}/2. Western Hills/2. House6.jpeg` },
  { out: 'fire-table', src: `${NEW}/2. Western Hills/2. House5.jpg` },
  { out: 'kitchen-western-hills', src: `${NEW}/2. Western Hills/2. House3.jpg` },
  { out: 'living-western-hills', src: `${NEW}/2. Western Hills/2. House13.jpg` },
  { out: 'bedroom-western-hills', src: `${NEW}/2. Western Hills/2. House7.jpg` },
  { out: 'woodridge-exterior', src: `${NEW}/1. Woodwridge/1. House4.jpg` },
  { out: 'great-room-beams', src: `${NEW}/7/7. House5.jpg` },

  { out: 'sold-split-level', src: `${USED}/UsedInventoryHouses_1.jpg`, clone: [[856, 867, 45, 22, -48, 0]] },
  { out: 'sold-brick-ranch', src: `${USED}/UsedInventoryHouses_2.jpg`, fill: [[1218, 1100, 10, 42, 1226, 1104, 2, 34]] },
  { out: 'sold-front-porch', src: `${USED}/UsedInventoryHouses_3.jpg`, grade: true },
  { out: 'sold-long-ranch', src: `${USED}/UsedInventoryHouses_4.jpg`, grade: true },
  { out: 'sold-blue-gray', src: `${USED}/UsedInventoryHouses_5.jpg`, grade: true, fill: [[1788, 937, 33, 15, 1791, 934, 26, 3]], clone: [[2059, 916, 26, 28, 0, 28]] },
  { out: 'sold-craftsman', src: `${USED}/UsedInventoryHouses_6.jpg` },

  // clone and fill cover house numbers and a family name, in pixels of the upright original, before any resizing.
  // clone: [left, top, width, height, dx, dy] copies the same-sized piece of wall found dx, dy away.
  // fill: [left, top, width, height, then the same four for a clean spot] blanks a sign with the clean spot's color.
  // bridge: [left, top, width, height, slope, dx] blends the wall from one side to the other, row by row, following the
  // slope of the siding, with the wall's own grain taken from dx to the right. For walls where the light changes.
  // Lauren's own photos. crop and hide are [left, top, width, height] as fractions of the upright photo.
  // hide: house numbers, covered before anything else happens to the picture. from: clean wall to cover them with.
  // closing-covered-porch is also cropped to lose a street sign reflected in the right-hand window.
  { out: 'closing-tan-house', src: 'From Lauren/closing_2508_tan_house.jpg', tone: 'snap', hide: [px(440, 408, 72, 76)], crop: px(520, 340, 560, 420) },
  { out: 'closing-covered-porch', src: 'From Lauren/closing_200_covered_porch.jpg', tone: 'snap', bridge: [[1817, 1374, 138, 84, 0.024, 92]], crop: px(300, 330, 860, 645) },
  { out: 'closing-long-porch', src: 'From Lauren/closing_2105_porch.jpg', tone: 'snap', bright: 1.12, clone: [[2378, 1400, 31, 54, -31, -1], [2458, 1476, 40, 54, 90, 1], [2502, 1514, 36, 54, 50, 1]], crop: px(540, 380, 540, 405) },
  { out: 'closing-brick-dogs', src: 'From Lauren/closing_brick_porch_dogs.jpg', tone: 'snap', crop: px(440, 280, 640, 480) },
  // The house number "2909" is covered by smooth siding (rows), colored row by row from the clean wall on each side, so no digits survive and the panel's light-to-dark gradient carries through. No grade.
  { out: 'closing-gray-ranch', src: 'From Lauren/closing_2909_gray_ranch_baby.jpg', rows: [[1546, 1295, 190, 320, 12]], crop: [0.23, 0.3, 0.6, 0.6] },
  { out: 'closing-sold-sign', src: 'From Lauren/closing_stucco_sold_sign.jpg', tone: 'snap', crop: px(500, 380, 620, 465) },


  { out: 'session-blue', src: 'From Lauren/minisession_family_blue.jpg', tone: 'session' },
  { out: 'session-girl-lab', src: 'From Lauren/minisession_girl_with_lab.jpg', tone: 'session', crop: [0, 0.145, 0.92, 0.767] },
  { out: 'session-walking', src: 'From Lauren/minisession_family_walking.jpg', tone: 'session' },
  { out: 'session-sunlight', src: 'From Lauren/minisession_family_sunlight.jpg', tone: 'session', crop: [0.13, 0.27, 0.61, 0.61] },
  { out: 'session-parents-boy', src: 'From Lauren/minisession_parents_boy.jpg', tone: 'session' },
  { out: 'session-parents-toddler', src: 'From Lauren/minisession_parents_toddler.jpg', tone: 'session' },

  { out: 'family-sunflare', src: `${PRO}/pro_family_field_sunflare.jpg` },
  { out: 'family-fall-blanket', src: 'From Lauren/family_fall_blanket_2026.jpg' },
  { out: 'family-walking', src: `${PRO}/pro_family_gravel_road_walking.jpg` },
  { out: 'family-closeup', src: `${PRO}/pro_family_closeup_golden.jpg` },
  // Cropped in on the cow whose ear tag reads "L&F AA", so the tag stays readable on the page.
  { out: 'ranch-herd', src: `${PRO}/pro_older_angus_herd_closeup.jpg`, crop: [0.33, 0.27, 0.54, 0.54] },
  { out: 'ranch-prairie', src: `${PRO}/pro_older_feeding_cattle_prairie.jpg` },

  // Stills from the LATITUDE THIRTY NINE film. Already graded: never add a grade or tone here.
  { out: 'town-aggieville-arch', src: `${FILM}/aggieville_arch.jpg` },
  // Anderson Hall: a high, wide drone shot, so the whole hall (tower and both wings) fits. The tower sits at about 53% across. No grade.
  { out: 'town-anderson-wide', src: `${FILM}/anderson_campus_wide.jpg` },
  { out: 'town-city-park-pool', src: `${FILM}/city_park_pool_aerial.jpg` },
  { out: 'town-courthouse', src: `${FILM}/downtown_courthouse_aerial.jpg` },
  { out: 'town-ks-hill', src: `${FILM}/ks_hill_river_aerial.jpg` },
  { out: 'town-manhattan-sign', src: `${FILM}/manhattan_hillside_sign_b.jpg` },
  { out: 'town-poyntz', src: `${FILM}/poyntz_downtown_aerial.jpg` },
  // Cropped to the towers: the university wordmark and the large Powercat on the ends of the building could read as an endorsement.
  { out: 'town-stadium', src: `${FILM}/kstate_stadium_west.jpg`, crop: [0.2865, 0.165, 0.4233, 0.344] },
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

// Lays a same-sized piece over an area with a 2px soft edge, so nothing readable is left underneath.
async function lay(buf, piece, left, top, w, h) {
  const a = Buffer.alloc(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) a[y * w + x] = Math.min(255, 85 * (1 + Math.min(x, y, w - 1 - x, h - 1 - y)));
  const patch = await sharp(await sharp(piece).removeAlpha().png().toBuffer()).joinChannel(a, { raw: { width: w, height: h, channels: 1 } }).png().toBuffer();
  return sharp(buf).composite([{ input: patch, left, top }]).png({ compressionLevel: 1 }).toBuffer();
}
const cloneArea = async (buf, [left, top, width, height, dx, dy]) =>
  lay(buf, await sharp(buf).extract({ left: left + dx, top: top + dy, width, height }).png().toBuffer(), left, top, width, height);
async function fillArea(buf, [left, top, width, height, l, t, w, h]) {
  const clean = await sharp(buf).extract({ left: l, top: t, width: w, height: h }).removeAlpha().png().toBuffer();
  const [r, g, b] = (await sharp(clean).stats()).channels.map((c) => c.mean);
  return lay(buf, await sharp({ create: { width, height, channels: 3, background: { r, g, b } } }).png().toBuffer(), left, top, width, height);
}

// rows: [left, top, width, height, margin] repaints the area one row at a time, blending the average color of the clean
// margin pixels just left of it into the margin just right of it, with a little fine noise so it keeps the photo's grain.
async function rowsArea(buf, [left, top, w, h, m]) {
  const P = 16; // extra rows read above and below the area, to match the wall's brightness at both ends
  const { data, info } = await sharp(buf).extract({ left: left - m, top: top - P, width: w + m * 2, height: h + P * 2 }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const px = (x, y, c) => data[(y * info.width + x) * 3 + c];
  const side = (x0, y, c) => { let t = 0, n = 0; for (let yy = Math.max(0, y - 3); yy <= Math.min(info.height - 1, y + 3); yy++) for (let x = x0; x < x0 + m; x++) { t += px(x, yy, c); n++; } return t / n; };
  // the wall's real cross-section just above and just below the area, relative to the straight blend of its two edges,
  // so the shading across the panel (darker near the trim) carries on through the patch
  const shape = (y0, c) => {
    const row = new Float64Array(w);
    for (let x = 0; x < w; x++) {
      let act = 0, lin = 0;
      for (let y = y0; y < y0 + 10; y++) { act += px(m + x, y, c) / 10; lin += (side(0, y, c) + (side(w + m, y, c) - side(0, y, c)) * ((x + 0.5) / w)) / 10; }
      row[x] = act / lin;
    }
    const sm = new Float64Array(w);
    for (let x = 0; x < w; x++) { let t = 0, n = 0; for (let i = Math.max(0, x - 6); i <= Math.min(w - 1, x + 6); i++) { t += row[i]; n++; } sm[x] = t / n; }
    return sm;
  };
  const out = Buffer.alloc(w * h * 3);
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5) * 2.4;
  for (let c = 0; c < 3; c++) {
    const up = shape(2, c), down = shape(P + h + 2, c);
    for (let y = 0; y < h; y++) {
      const a = side(0, y + P, c), b = side(w + m, y + P, c), t = y / h;
      for (let x = 0; x < w; x++) out[(y * w + x) * 3 + c] = Math.max(0, Math.min(255, Math.round((a + (b - a) * ((x + 0.5) / w)) * (up[x] + (down[x] - up[x]) * t) + rnd())));
    }
  }
  return lay(buf, await sharp(out, { raw: { width: w, height: h, channels: 3 } }).png().toBuffer(), left, top, w, h);
}

async function bridgeArea(buf, [left, top, w, h, slope, dx]) {
  const pad = 10, band = { left: left - pad, top: top - pad, width: w + pad * 2 + dx, height: h + pad * 2 };
  const { data, info } = await sharp(buf).extract(band).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const at = (x, y, c) => data[(Math.max(0, Math.min(info.height - 1, y)) * info.width + x) * 3 + c];
  const mean = (x0, n, y, c) => { let s = 0; for (let i = 0; i < n; i++) s += at(x0 + i, y, c); return s / n; };
  const row = (x0, y, c) => { const f = Math.floor(y), k = y - f; return mean(x0, pad, f, c) * (1 - k) + mean(x0, pad, f + 1, c) * k; };
  const out = Buffer.alloc(w * h * 3);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (let c = 0; c < 3; c++) {
    const t = (x + 0.5) / w, Y = y + pad;
    const base = row(0, Y - slope * (x + pad / 2), c) * (1 - t) + row(pad + w, Y + slope * (w - x + pad / 2), c) * t;
    // grain: one clean pixel less its neighbors on the same row
    const gx = pad + w + (x % (dx - pad)) + pad / 2;
    const grain = at(gx, Y, c) - mean(gx - 4, 9, Y, c);
    out[(y * w + x) * 3 + c] = Math.max(0, Math.min(255, Math.round(base + grain)));
  }
  return lay(buf, await sharp(out, { raw: { width: w, height: h, channels: 3 } }).png().toBuffer(), left, top, w, h);
}

const only = process.argv.slice(2); // npm run photos -- closing  (only outputs starting with that)
for (const { out, src, grade, tone, hide = [], from, clone = [], fill = [], rows = [], bridge = [], crop, bright, max = 2200 } of selects.filter((x) => !only.length || only.some((o) => x.out.startsWith(o)))) {
  let buf = await sharp(path.join(PHOTOS, src)).rotate().toColourspace('srgb').png({ compressionLevel: 1 }).toBuffer();
  const { width: W, height: H } = await sharp(buf).metadata();
  for (const [i, h] of hide.entries()) buf = await hideArea(buf, box(h, W, H), from?.[i] && box(from[i], W, H));
  for (const f of fill) buf = await fillArea(buf, f);
  for (const r of rows) buf = await rowsArea(buf, r);
  for (const b of bridge) buf = await bridgeArea(buf, b);
  for (const c of clone) buf = await cloneArea(buf, c);
  if (crop) buf = await sharp(buf).extract(box(crop, W, H)).png({ compressionLevel: 1 }).toBuffer();
  let img = sharp(buf).resize({ width: max, height: max, fit: 'inside', withoutEnlargement: true });
  if (grade) img = img.modulate({ saturation: 0.72 }).linear([0.95, 0.93, 0.885], [11, 10, 9]);
  if (tone) img = img.modulate({ saturation: tones[tone].saturation, brightness: bright ?? 1 }).linear(tones[tone].mul, tones[tone].add);
  // Metadata (including any GPS position) is dropped by default.
  const info = await img.jpeg({ quality: 88, mozjpeg: true }).toFile(path.join(OUT, `${out}.jpg`));
  console.log(out, `${info.width}x${info.height}`, `${Math.round(info.size / 1024)} KB`);
}
