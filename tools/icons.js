/* Draws icons/*.png: the name of the app in a speech bubble. node tools/icons.js   (needs Playwright) */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..');
const NAME = fs.readFileSync(path.join(ROOT, 'js/name.js'), 'utf8').match(/APP_NAME = '((?:[^'\\]|\\.)*)'/)[1].replace(/\\'/g, "'");
const face = (f, range) => `@font-face{font-family:J;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(ROOT, 'css/fonts', f)).toString('base64')})${range}}`;
const fonts = face('josefin-700.woff2', '') + face('josefin-700-ext.woff2', ';unicode-range:U+0100-02AF');
const word = NAME.split(' ')[0], esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const svg = (k, dark) => `<svg viewBox="0 0 100 100" width="100%" height="100%" style="display:block"><rect width="100" height="100" fill="${dark ? '#1c0b0f' : '#ffffff'}"/><g transform="translate(50 50) scale(${k}) translate(-50 -51)"><path d="M26 14 H74 A14 14 0 0 1 88 28 V60 A14 14 0 0 1 74 74 H48 L30 90 V74 H26 A14 14 0 0 1 12 60 V28 A14 14 0 0 1 26 14Z" fill="${dark ? '#bd1a34' : '#b3132b'}"/><text x="50" y="44" text-anchor="middle" font-family="J" font-size="40" fill="#fff">${esc(word)}</text></g></svg>`;
(async () => {
  const b = await chromium.launch();
  for (const [n, s, k, dark] of [['icon-180', 180, 1], ['icon-180-dark', 180, 1, true], ['icon-192', 192, 1], ['icon-512', 512, 1], ['icon-maskable', 512, .78]]) {   // the last keeps clear of round masks; the dark one is for an iPhone in dark mode
    const p = await b.newPage({ viewport: { width: s, height: s } });
    await p.setContent(`<style>${fonts}body{margin:0;width:${s}px;height:${s}px}</style>${svg(k, dark)}`); await p.evaluate(() => document.fonts.ready);
    await p.evaluate(() => { const t = document.querySelector('text'), w = t.getBBox().width, z = Math.min(46, 40 * 64 / w); t.setAttribute('font-size', z); const m = document.createElement('canvas').getContext('2d'); m.font = '100px J'; const d = m.measureText(t.textContent); t.setAttribute('y', 44 + (d.actualBoundingBoxAscent - d.actualBoundingBoxDescent) * z / 200); });   // as large as fits, and centred by its real height
    await p.screenshot({ path: path.join(ROOT, 'icons', n + '.png') }); await p.close();
  }
  await b.close();
})();
