// npm run film: makes the web versions of the LATITUDE THIRTY NINE film, and its poster. Needs ffmpeg.
// The original is only read. Usage: npm run film -- "/path/to/the film.mov"
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const src = process.argv[2];
if (!src) throw new Error('Give the path to the film: npm run film -- "/path/to/film.mov"');
const root = path.resolve(import.meta.dirname, '..');
const ff = (...args) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], { stdio: 'inherit' });
const tmp = mkdtempSync(path.join(tmpdir(), 'film-'));

// Two passes to a set bitrate, so the 1080p file stays under 25 MB.
const encode = (height, kbps, audio, name) => {
  const video = ['-i', src, '-map', '0:v:0', '-vf', `scale=-2:${height}:flags=lanczos,format=yuv420p`, '-c:v', 'libx264', '-preset', 'slow', '-profile:v', 'high',
    '-b:v', `${kbps}k`, '-maxrate', `${kbps * 2}k`, '-bufsize', `${kbps * 4}k`, '-passlogfile', path.join(tmp, name)];
  ff(...video, '-pass', '1', '-an', '-f', 'null', '/dev/null');
  ff(...video, '-pass', '2', '-map', '0:a:0', '-c:a', 'aac', '-b:a', `${audio}k`, '-map_metadata', '-1', '-movflags', '+faststart', path.join(root, 'public/films', name));
};
encode(1080, 1250, 128, 'latitude-thirty-nine.mp4');
encode(720, 620, 96, 'latitude-thirty-nine-720.mp4');
// The building at dusk, with its windows lit.
ff('-ss', process.argv[3] ?? '105.6', '-i', src, '-frames:v', '1', '-vf', 'scale=2200:-2:flags=lanczos', '-q:v', '3', path.join(root, 'src/assets/photos/latitude-poster.jpg'));
rmSync(tmp, { recursive: true });
