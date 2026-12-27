/* Explains a sentence word by word (what each word means) and its grammar (what each form is), from content/forms.js, content/vocab.js and content/lexicon.js.
   Where a form could be several cases, the words around it decide: a preposition, the verb, or the adjective and noun beside it. Notes use the two marks of js/why.js. */
const Explain = (function () {
  const norm = QE.norm, F = Forms, { CASE, NUM, P } = { CASE: { nom: 'nominative', gen: 'genitive', dat: 'dative', acc: 'accusative', ins: 'instrumental', loc: 'locative' }, NUM: { s: 'singular', p: 'plural' }, P: ['ja', 'ty', 'on / ona', 'my', 'wy', 'oni / one'] };
  const DET = { ten: 'this, that', 'm\u00f3j': 'my', 'tw\u00f3j': 'your (one friend)', nasz: 'our', wasz: 'your (several friends)', jaki: 'which, what kind of', 'kt\u00f3ry': 'which' };
  let D = null;
  function data() {
    if (D) return D; const en = Object.assign({}, DET), small = new Map(), phrases = new Map(), kind = new Map();
    VOCAB.ENTRIES.forEach(e => { if (!en[e.pl]) en[e.pl] = e.en.join(', '); kind.set(norm(e.pl), e); }); LEXICON.words.forEach(w => { if (!en[w.pl]) en[w.pl] = w.en; });
    LEXICON.small.forEach(r => small.set(norm(r[0]), r)); LEXICON.phrases.forEach(r => phrases.set(norm(r[0]), r)); return (D = { en, small, phrases, kind });
  }
  const mean = w => data().en[w] || '';
  const tokens = t => Speech.plain(t).replace(/[.,;:!?"\u201e\u201c\u201d()\u2026]/g, ' ').trim().split(/\s+/).filter(x => x && x !== '/');
  const isVerb = w => F.read(w).some(r => r.k === 'v' && !r.inf);
  /* Of the readings of a noun or adjective, those in the likeliest case. */
  function best(l, pref) { for (const c of pref) { const k = l.filter(r => r.c === c); if (k.length) { const s = k.filter(r => r.n === 's'); return s.length ? s : k; } } return l; }
  const nounRow = (it, r) => ({ it, lem: r.w, en: mean(r.w), gr: '[noun], ' + (r.g === 'p' ? 'plural only' : F.three(r.g)) + ', [' + CASE[r.c] + ']' + (r.n === 'p' && r.g !== 'p' ? ' plural' : '') + (norm(r.w) !== norm(it) ? ' of {' + r.w + '}' : ''), k: 'n', r });
  const adjRow = (it, l) => { const r = l[0], g = [...new Set(l.map(x => F.three(x.g)))]; return { it, lem: r.w, en: mean(r.w), gr: (DET[r.w] ? '[agrees like an adjective]' : '[adjective]') + ', ' + (r.n === 'p' ? 'plural' : g.join(' or ')) + ' [' + CASE[r.c] + ']' + (norm(r.w) !== norm(it) ? ' of {' + r.w + '}' : ''), k: 'a', r }; };
  function clause(T, out) {
    const d = data(), se = T.some(x => norm(x) === 'si\u0119'); let gov = null, verb = '';   // gov: the cases that a preposition allows, until its noun; verb: the last verb
    for (let i = 0; i < T.length; i++) {
      const w = norm(T[i]); let ph = null, n = 4; for (; n > 1 && !ph; n--) if (i + n <= T.length) ph = d.phrases.get(T.slice(i, i + n).map(norm).join(' ')); if (ph) n++;
      if (ph) { out.push({ it: T.slice(i, i + n).join(' '), en: ph[1], gr: ph[2], k: 'x' }); i += n - 1; continue; }
      const s = d.small.get(w), R = F.read(w), V = R.filter(r => r.k === 'v'), NA = R.filter(r => r.k !== 'v'), next = norm(T[i + 1] || '');
      if (s && s[3]) { gov = s[3].split(' ').map(c => c); out.push({ it: T[i], en: s[1], gr: s[2], k: 'p' }); continue; }
      if (w === 'to' && NA.length && (gov || (verb && verb !== 'by\u0107') || isVerb(T[i + 2] || '')) && F.read(next).some(r => r.k !== 'v' && r.g === 'n' && /nom|acc/.test(r.c)) && !isVerb(next)) { out.push(adjRow(T[i], best(NA.filter(r => r.n === 's'), verb && verb !== 'by\u0107' ? ['acc'] : ['nom']))); continue; }
      const asPro = w === 'je' ? !!verb && !gov : !V.length || !!gov;
      if (s && asPro && !(NA.length && w !== 'to' && !s[2])) { if (/^popro|^prosz/.test(w)) verb = 'prosi\u0107'; out.push({ it: T[i], en: s[1], gr: s[2] || '', k: 's' }); if (gov) gov = null; continue; }
      if (V.length && !gov) {
        const r = V.find(x => se && / si\u0119$/.test(x.w)) || V.find(x => !/ si\u0119$/.test(x.w)) || V[0], p = [...new Set(V.filter(x => x.w === r.w && x.p != null).map(x => P[x.p]))]; verb = r.inf ? verb || r.w : r.w; if (r.inf && r.w !== 'by\u0107') verb = r.w;
        out.push({ it: T[i], lem: r.w, en: mean(r.w), gr: r.inf ? '[infinitive]' : '[' + p.join('] or [') + '] form of {' + r.w + '}', k: 'v', r }); continue;
      }
      if (NA.length) {   // the adjectives and their noun together
        let j = i; const all = [NA]; const nounIn = l => l.some(r => r.k === 'n'); while (!nounIn(all[all.length - 1]) && j + 1 < T.length && !isVerb(T[j + 1])) { const x = F.read(T[j + 1]).filter(r => r.k !== 'v'); if (!x.length || d.small.has(norm(T[j + 1]))) break; all.push(x); j++; }
        if (nounIn(all[all.length - 1]) && T[j + 1] && !isVerb(T[j + 1])) { const x = F.read(T[j + 1]).filter(r => r.k === 'a'), after = T[j + 2] && F.read(T[j + 2]).some(r => r.k === 'n'); if (x.length && !after && x.some(r => all[all.length - 1].some(q => q.c === r.c && q.n === r.n && q.g === r.g)) && !DET[x[0].w]) { all.push(x); j++; } }
        const pref = gov || (verb === 'by\u0107' ? ['nom', 'ins'] : verb ? ['acc', 'ins', 'nom', 'gen'] : ['nom', 'acc', 'ins']), h = all.findIndex(nounIn), fit = (r, l) => l.some(q => q.c === r.c && q.n === r.n && (q.g === r.g || r.g === 'p' && q.n === 'p'));
        const head = h >= 0 ? all[h].filter(r => r.k === 'n') : null, agreeing = head && head.filter(r => all.every((l, z) => z === h || fit(r, l))), pick = head ? best(agreeing.length ? agreeing : head, pref)[0] : null;
        all.forEach((l, z) => { if (z === h) out.push(nounRow(T[i + z], pick)); else { const a = l.filter(r => r.k === 'a'), k = pick && a.filter(r => r.c === pick.c && r.n === pick.n && (r.g === pick.g || pick.g === 'p')); out.push(adjRow(T[i + z], k && k.length ? k : best(a, pref))); } });
        gov = null; i = j; continue;
      }
      if (s) { out.push({ it: T[i], en: s[1], gr: s[2] || '', k: 's' }); continue; }
      const e = d.kind.get(w); out.push({ it: T[i], en: e ? e.en.join(', ') : '', gr: e && e.code === 'd' ? '[adverb]' : '', k: e ? 'x' : '' });
    }
  }
  /* The words of a sentence: [{ it, en, gr, lem, k, r }]. */
  function parse(text) { const out = []; (Speech.plain(text).match(/[^.!?,:]+/g) || []).forEach(x => { const T = tokens(x); if (T.length) clause(T, out); }); return out; }
  /* The forms that a word belongs with: the persons of a verb, or three cases of a noun. */
  function table(row) {
    const r = row.r; if (!r || r.inf) return null;
    if (r.k === 'v') return { title: r.w + ', present', forms: P.map((l, p) => [l, F.verb(r.w, p)]), at: r.p };
    if (r.k !== 'n' || r.g === 'p' || r.n === 'p') return null; const C = ['nom', 'acc', 'ins']; return { title: r.w + ', singular', forms: C.map(c => [CASE[c], F.noun(r.w, c)]), at: C.indexOf(r.c) };
  }
  /* The steps of the course whose rule a sentence shows, the most telling first. */
  function rules(text) {
    const out = [], add = k => { if (!out.includes(k)) out.push(k); }, rows = parse(text), cls = {}; ['am', 'is', 'es', 'ir'].forEach(g => QE.topic('present').tables.find(t => t.id === g).rows.forEach(x => { cls[x.label.split(',')[0]] = 'present.' + { am: 'a', is: 'b', es: 'c', ir: 'd' }[g]; }));
    rows.forEach((r, i) => { if (r.k === 'n' && r.r.c === 'ins') add(rows.slice(0, i).some(x => /^(z|ze)$/i.test(x.it)) ? 'ins.b' : rows.slice(0, i).some(x => x.lem === 'by\u0107') ? 'ins.a' : 'ins.c'); });
    rows.forEach(r => { if (r.k === 'n' && r.r.c === 'acc') add(r.r.g === 'f' ? 'acc.a' : 'acc.b'); if (r.k === 's' && /^\[accusative\]/.test(r.gr)) add('acc.c'); });
    rows.forEach(r => { if (r.k === 'v' && cls[r.lem]) add(cls[r.lem]); if (r.lem === 'by\u0107') add('byc.a'); if (/^pani?$/i.test(r.it)) add('byc.c'); }); rows.forEach(r => { if (r.k === 'a') add(DET[r.lem] ? 'gender.c' : 'gender.b'); }); return out.slice(0, 2);
  }
  /* A sentence from the course with this word in it, to see it in use. */
  let book = null;
  function example(word, not) {
    if (!book) { book = []; const add = (a, b) => { if (b) book.push([Speech.plain(a), b]); }; TOPIC_ORDER.forEach(t => { const T = QE.topic(t); T.models.forEach(m => add(m[0], m[1])); T.reading.lines.forEach(l => add(l[1], l[2])); T.writing.forEach(w => add(w[1][0], w[0])); }); SITUATIONS.forEach(s => { s.phrases.forEach(p => add(p[0], p[1])); s.lines.forEach(l => add(l[1], l[2])); }); STORIES.forEach(s => s.lines.forEach(l => add(l[1], l[2]))); book.sort((a, b) => a[0].length - b[0].length); }
    const w = ' ' + tokens(word).map(norm).join(' ') + ' ', me = norm(not || ''), long = b => norm(b[0]) !== me && b[0].split(' ').length > 2; const hit = book.find(b => long(b) && (' ' + tokens(b[0]).map(norm).join(' ') + ' ').includes(w)); if (hit) return hit;
    const L = F.read(w.trim()); return L.length ? book.find(b => long(b) && tokens(b[0]).some(x => F.read(x).some(r => r.w === L[0].w))) || null : null;
  }
  return { parse, table, rules, example, tokens, mean, data };
})();
