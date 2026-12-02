import { createRequire } from 'node:module'; const puppeteer = createRequire('/Users/rayane/spotback/package.json')('puppeteer');
const dom = process.argv[2] || 'basket.qubit-web.workers.dev';
const b = await puppeteer.launch({ args: ['--allow-file-access-from-files', '--disable-web-security'] });
const p = await b.newPage();
await p.setViewport({ width: 1600, height: 2000 });
await p.goto('file://' + process.cwd() + '/stills.html?dom=' + dom);
await p.waitForFunction(() => document.title === 'ready', { timeout: 20000 });
await new Promise(r => setTimeout(r, 1000));
for (const [id, f] of [['avatar', 'avatar.png'], ['banner', 'banner.png'], ['og', '../public/og.png']]) {
  await (await p.$('#' + id)).screenshot({ path: f });
}
await b.close();
console.log('done');
