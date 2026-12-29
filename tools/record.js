/* Makes the recordings in audio/ with ElevenLabs, for lines that do not have one yet.
   node tools/record.js list    count the lines and characters still to record (free)
   node tools/record.js make    record them (uses ElevenLabs credits, about one a character)
   node tools/record.js index   rewrite content/audio.js from the files in audio/
   Needs Playwright. The key comes from ELEVENLABS_API_KEY, or from a proxy that adds it. */
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), cp = require('child_process');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'audio'), DO = process.argv[2] || 'list';
const VOICES = { s: 'Bz1e1clEKwgN71Vx7cxj', g: '4JO8nSrlCNlFYx6PlAhC' };   // Asia, Ryszard

async function lines() {
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
  const srv = http.createServer((q, r) => { let f = decodeURIComponent(q.url.split('?')[0]); if (f === '/') f = '/index.html'; const p = path.join(ROOT, f); if (!fs.existsSync(p)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': types[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r); }).listen(0);
  const b = await chromium.launch(), p = await b.newPage(); await p.goto('http://localhost:' + srv.address().port + '/'); await p.waitForFunction('window.PolishApp');
  const all = await p.evaluate(() => {
    /* Both forms of "I" sentences: a man's by g, a woman's by s. A line of the learner in a conversation is made in both voices, because the learner may be either. */
    const out = [], add = (k, raw, v, en) => { const [m, f] = ['m', 'f'].map(g => Speech.plain(Me.t(raw, g)).trim()), put = (t, v, must) => out.push({ k, t, v, must: !!must, id: Speech.id(t), en }); if (m !== f && (v === 's' || v === 'g')) { put(m, v, true); put(f, v, true); } /* someone else, speaking to the learner */ else if (m !== f || v === 'both') { put(m, 'g', true); put(f, 's', true); } else put(m, v || '', k === 'talk' || k === 'read'); };
    const who = (n, t) => n === 'Ty' ? 'both' : Speech.voiceOf(n, t);
    SITUATIONS.forEach(s => s.lines.forEach(l => add('talk', l[1], who(l[0]))));
    STORIES.forEach(s => s.lines.forEach(l => add('talk', l[1], l[0] ? who(l[0]) : s.v)));
    TOPIC_ORDER.forEach(t => QE.topic(t).reading.lines.forEach(l => add('read', l[1], l[0] ? who(l[0]) : Speech.voiceOf(null, t))));
    SITUATIONS.forEach(s => s.phrases.forEach(x => add('phrase', x[0], '', x[1])));
    TOPIC_ORDER.forEach(t => { const T = QE.topic(t); T.models.forEach(m => add('model', m[0], '', m[1])); T.writing.forEach(w => add('write', w[1][0], '', w[0])); T.items.forEach(({ id }) => { const it = T.make(id); if (it.say) add(/ /.test(it.say) ? 'drill' : 'word', it.say); }); });
    Object.values(EXAMPLES).forEach(x => add('example', x.pl, '', x.en));
    VOCAB.ENTRIES.forEach(e => add('word', e.pl));
    return out;
  });
  await b.close(); srv.close();
  const got = new Map(), res = []; let turn = 0;
  const put = (x, v) => { const key = v + x.id, clash = got.get(key); if (clash) { return; } got.set(key, x); res.push(Object.assign({}, x, { v })); };
  all.filter(x => x.must).forEach(x => put(x, x.v));
  all.filter(x => !x.must).forEach(x => {
    if (got.has('s' + x.id) || got.has('g' + x.id)) return;
    const made = ['s', 'g'].find(v => fs.existsSync(path.join(OUT, v, x.id + '.mp3')));   // either voice will do, so keep the one there is
    put(x, made || x.v || 'sg'[turn++ % 2]);
  });
  res.forEach(x => { x.text = x.t; if (x.k !== 'word' && !/[.!?]$/.test(x.text)) x.text += /\?$/.test(x.en || '') ? '?' : '.'; });
  return res;
}
async function one(x) {
  const body = { text: x.text, model_id: 'eleven_multilingual_v2', voice_settings: { stability: 0.6, similarity_boost: 0.75, speed: 0.92 } };
  if (x.k === 'word') body.previous_text = 'Teraz przeczytam kilka polskich słów.';
  if (x.seed) body.seed = x.seed;
  const args = ['-sS', '-m', '60', '-w', '%{http_code}', '-o', x.file + '.part', '-H', 'content-type: application/json'];
  if (process.env.ELEVENLABS_API_KEY) args.push('-H', 'xi-api-key: ' + process.env.ELEVENLABS_API_KEY);
  args.push('-d', JSON.stringify(body), 'https://api.elevenlabs.io/v1/text-to-speech/' + VOICES[x.v] + '?output_format=mp3_44100_64');
  for (let n = 0; ; n++) {
    const code = await new Promise(r => cp.execFile('curl', args, (e, o) => r(e ? 'x' : o.trim())));
    if (code === '200') { fs.renameSync(x.file + '.part', x.file); return; }
    const why = fs.existsSync(x.file + '.part') ? fs.readFileSync(x.file + '.part', 'latin1').slice(0, 400) : ''; fs.rmSync(x.file + '.part', { force: true });
    if (n > 4 || !(code === 'x' || code === '429' || code[0] === '5')) throw new Error(code + ' ' + why);
    await new Promise(r => setTimeout(r, 1500 * 2 ** n));
  }
}
function index() {
  const f = v => fs.readdirSync(path.join(OUT, v)).filter(n => /\.mp3$/.test(n)).map(n => n.slice(0, -4)).sort().join(' ');
  fs.writeFileSync(path.join(ROOT, 'content/audio.js'), "/* Which lines have a recording: s a woman, g a man. Written by tools/record.js. */\nconst AUDIO = {\n  s: '" + f('s') + "',\n  g: '" + f('g') + "'\n};\n");
}
(async () => {
  for (const v in VOICES) fs.mkdirSync(path.join(OUT, v), { recursive: true });
  if (DO === 'index') return index();
  const all = await lines(), ids = new Map();
  all.forEach(x => { x.file = path.join(OUT, x.v, x.id + '.mp3'); const n = x.t.toLowerCase().replace(/\.+$/, ''); if (ids.has(x.id) && ids.get(x.id) !== n) throw new Error('two lines share an id: ' + n + ' / ' + ids.get(x.id)); ids.set(x.id, n); });
  if (process.argv[3]) fs.writeFileSync(process.argv[3], JSON.stringify(all, null, 1));
  const todo = all.filter(x => !fs.existsSync(x.file)), sum = a => a.reduce((n, x) => n + x.text.length, 0);
  console.log(all.length + ' recordings in all; to make: ' + todo.length + ', ' + sum(todo) + ' characters');
  if (DO !== 'make') return; if (!VOICES.s || !VOICES.g) throw new Error('the voices have not been chosen');
  let i = 0, stop = null; await Promise.all([1, 2, 3, 4].map(async () => { while (i < todo.length && !stop) { const x = todo[i++]; try { await one(x); } catch (e) { stop = e; } } }));
  index(); if (stop) { console.error('stopped: ' + stop.message); process.exit(1); } console.log('done');
})();
