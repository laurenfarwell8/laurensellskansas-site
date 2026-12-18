import craftsman from '../assets/photos/sold-craftsman.jpg';
import woodridge from '../assets/photos/woodridge-exterior.jpg';
import blueGray from '../assets/photos/sold-blue-gray.jpg';
import splitLevel from '../assets/photos/sold-split-level.jpg';
import brickRanch from '../assets/photos/sold-brick-ranch.jpg';
import dogs from '../assets/photos/closing-brick-dogs.jpg';
import sign from '../assets/photos/closing-sold-sign.jpg';
import covered from '../assets/photos/closing-covered-porch.jpg';
import gray from '../assets/photos/closing-gray-ranch.jpg';
import long from '../assets/photos/closing-long-porch.jpg';
import tan from '../assets/photos/closing-tan-house.jpg';

export const homes = {
  craftsman: { src: craftsman, alt: 'Craftsman-style ranch home', cap: 'Sold' },
  woodridge: { src: woodridge, alt: 'Two-story stone and siding home with a curved walk', cap: 'Sold · Woodridge' },
  splitLevel: { src: splitLevel, alt: 'Split-level home with stone accents and a covered entry', cap: 'Sold' },
  blueGray: { src: blueGray, alt: 'Blue-gray home on a large lot', cap: 'Sold' },
  brickRanch: { src: brickRanch, alt: 'Brick and siding ranch home with mature trees', cap: 'Sold' },
};

// "Recently sold": all dated 2026. Woodridge has no date on file, so it stays out and is used large on Home instead.
export const recent = [homes.craftsman, homes.splitLevel, homes.blueGray, homes.brickRanch];

// Client faces. Every photo here needs the sign-off listed in LAUNCH-CHECKLIST.md before launch.
export const closings = {
  dogs: { src: dogs, alt: 'Two clients and their two dogs with a #SoldWithLauren key on a brick front porch', cap: '#SoldWithLauren' },
  sign: { src: sign, alt: 'Two clients holding a red SOLD sign in front of a stucco home', cap: 'Sold' },
  covered: { src: covered, alt: 'Two clients holding a #SoldWithLauren key under a covered front porch', cap: '#SoldWithLauren' },
  gray: { src: gray, alt: 'A couple holding their baby in front of their new gray ranch home', cap: '#SoldWithLauren' },
  long: { src: long, alt: 'Two clients holding a #SoldWithLauren key in front of a long white-railed porch', cap: '#SoldWithLauren' },
  tan: { src: tan, alt: 'Two clients holding a #SoldWithLauren key in front of a tan ranch home', cap: '#SoldWithLauren' },
};
