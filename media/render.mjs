import { createRequire } from 'node:module';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
const puppeteer = createRequire('/Users/rayane/spotback/package.json')('puppeteer');
const FF = '/Users/rayane/Library/Python/3.9/lib/python/site-packages/imageio_ffmpeg/binaries/ffmpeg-macos-aarch64-v7.1';
const FPS = 30, OUT = process.env.FRAMES||'frames';
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT);
const b = await puppeteer.launch({ args: ['--allow-file-access-from-files', '--disable-web-security'] });
const p = await b.newPage();
await p.setViewport({ width: 1920, height: 1080 });
await p.goto('file://' + process.cwd() + '/'+(process.env.PAGE||'video.html'));
await p.waitForFunction(() => document.title === 'ready', { timeout: 30000 });
const dur = await p.evaluate(() => window.DUR);
for (let f = 0; f < dur * FPS; f++) {
  await p.evaluate(t => window.render(t), f / FPS);
  await p.screenshot({ path: `${OUT}/${String(f).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 92 });
}
await b.close();
execFileSync(FF, ['-y', '-v', 'error', '-framerate', String(FPS), '-i', `${OUT}/%05d.jpg`, '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-movflags', '+faststart', (process.env.OUT||'basket-first-post.mp4')]);
console.log('done');
