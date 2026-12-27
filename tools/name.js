/* Renames the app: node tools/name.js "New name". Changes js/name.js, the page, the manifest and the icons, and nothing else:
   saved progress, the cache names and the web address do not depend on the name. */
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..'), name = (process.argv[2] || '').trim();
if (!name || /[<>"\\]/.test(name)) { console.log('Give the new name: node tools/name.js "New name"'); process.exit(1); }
const edit = (f, fn) => { const p = path.join(ROOT, f), a = fs.readFileSync(p, 'utf8'), b = fn(a); if (a === b) console.log(f + ' already says it'); fs.writeFileSync(p, b); };
edit('js/name.js', s => s.replace(/APP_NAME = '(?:[^'\\]|\\.)*'/, () => "APP_NAME = '" + name.replace(/'/g, "\\'") + "'"));
edit('index.html', s => s.replace(/<title>[^<]*/, () => '<title>' + name.replace(/&/g, '&amp;')).replace(/(web-app-title" content=")[^"]*/, (m, a) => a + name.replace(/&/g, '&amp;')));
edit('manifest.webmanifest', s => s.replace(/("(?:short_)?name": )"[^"]*"/g, (m, a) => a + JSON.stringify(name)));
require('./icons.js'); console.log('Renamed to ' + name + '. Change VERSION in sw.js before publishing.');
