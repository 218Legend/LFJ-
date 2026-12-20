#!/usr/bin/env node
// Turns a folder of videos into web-ready reels for the Social Media page.
// Usage: node scripts/add-reels.mjs <folder> "<Client name>"
// Needs ffmpeg. Output: public/videos/reels/reel-XX.mp4 + reel-XX.jpg, and
// rewrites src/data/socialReels.ts.
import { execFileSync } from 'node:child_process';
import { readdirSync, mkdirSync, writeFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const [, , inDir, client = 'Client'] = process.argv;
if (!inDir) {
  console.error('Usage: node scripts/add-reels.mjs <folder> "<Client name>"');
  process.exit(1);
}
const outDir = 'public/videos/reels';
mkdirSync(outDir, { recursive: true });
const files = readdirSync(inDir)
  .filter((f) => ['.mp4', '.mov', '.m4v'].includes(extname(f).toLowerCase()))
  .sort((a, b) => statSync(join(inDir, b)).mtimeMs - statSync(join(inDir, a)).mtimeMs);

const reels = [];
files.slice(0, 8).forEach((file, i) => {
  const n = String(i + 1).padStart(2, '0');
  const src = join(inDir, file);
  const mp4 = join(outDir, `reel-${n}.mp4`);
  const jpg = join(outDir, `reel-${n}.jpg`);
  // 720px wide max, H.264, no audio (carousel plays muted), max 30s, fast start.
  execFileSync('ffmpeg', ['-y', '-i', src, '-t', '30', '-an',
    '-vf', "scale='min(720,iw)':-2", '-c:v', 'libx264', '-preset', 'veryfast',
    '-crf', '26', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', mp4], { stdio: 'inherit' });
  execFileSync('ffmpeg', ['-y', '-ss', '1', '-i', mp4, '-frames:v', '1', '-q:v', '4', jpg], { stdio: 'inherit' });
  reels.push({ video: `/videos/reels/reel-${n}.mp4`, poster: `/videos/reels/reel-${n}.jpg`, client, views: '' });
});

const body = `/**
 * Real client reels for the Social Media page phone carousel.
 * Each entry fills one card (in order). Cards without a reel keep the
 * placeholder look. Files live in public/videos/reels/.
 * Regenerate with: node scripts/add-reels.mjs <folder-with-videos> "<Client name>"
 */
export interface SocialReel {
  video: string;
  poster: string;
  client: string;
  views: string;
}

export const SOCIAL_REELS: SocialReel[] = ${JSON.stringify(reels, null, 2)};
`;
writeFileSync('src/data/socialReels.ts', body);
console.log(`Added ${reels.length} reels.`);
