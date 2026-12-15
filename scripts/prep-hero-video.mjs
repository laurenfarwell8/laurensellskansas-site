// Rebuilds public/films/home-hero.mp4 from the AI-made clip. Needs ffmpeg. The original is only read.
// Frames were picked by eye: her open smile holds from frame 1 to 50 with no blink. After that it fades, and she
// blinks at about 5.3 and 7.7 seconds. So the site uses frames 1 to 50, slowed down, easing to a stop on frame 50,
// where the page holds it. Frame 1 is the same picture as lauren-kitchen.jpg, the still shown before the video.
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const LF = process.env.LF_DIR ?? path.resolve(import.meta.dirname, '../..');
const src = path.join(LF, 'Site Photos/From Lauren/lauren-hero-higgsfield.mp4');
const out = path.resolve(import.meta.dirname, '../public/films/home-hero.mp4');
const HOLD = 50, SECONDS = 5.6, FPS = 30;

const tmp = mkdtempSync(path.join(tmpdir(), 'hero-'));
const ff = (...args) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], { stdio: 'inherit' });
const name = (kind, n) => path.join(tmp, `${kind}-${String(n).padStart(4, '0')}.png`);
// Ten in-between frames for each real one, so the slow version moves smoothly.
ff('-i', src, '-vf', `trim=end_frame=${HOLD + 6},minterpolate=fps=240:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1`, path.join(tmp, 'in-%04d.png'));
const last = (HOLD - 1) * 10 + 1, total = Math.round(SECONDS * FPS);
for (let i = 0; i < total; i++) {
  const eased = 1 - (1 - i / (total - 1)) ** 1.9;
  copyFileSync(name('in', 1 + Math.round(eased * (last - 1))), name('out', i + 1));
}
ff('-framerate', String(FPS), '-i', path.join(tmp, 'out-%04d.png'), '-vf', 'scale=1080:1608:flags=lanczos,cas=0.35,format=yuv420p', '-c:v', 'libx264', '-preset', 'veryslow', '-crf', '23', '-profile:v', 'high', '-an', '-movflags', '+faststart', out);
rmSync(tmp, { recursive: true });
