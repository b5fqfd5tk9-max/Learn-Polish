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
  /* polsk\u0105 is the adjective, Polsk\u0105 the country: a word with a small letter is not a name if it can be anything else. */
  const reads = t => { const R = F.read(t), z = /^\p{Ll}/u.test(t) ? R.filter(r => !/^\p{Lu}/u.test(r.w)) : R; return z.length ? z : R; };
  function clause(T, out) {
    const d = data(), se = T.some(x => norm(x) === 'si\u0119'); let gov = null, by = '', verb = '', near = false, not = false;   // gov: the cases that a preposition (by) allows, until its noun; verb: the last verb; near: it is in this part of the sentence, since the last "and"; not: it has nie before it
    for (let i = 0; i < T.length; i++) {
      const w = norm(T[i]); let ph = null, n = 4; for (; n > 1 && !ph; n--) if (i + n <= T.length) ph = d.phrases.get(T.slice(i, i + n).map(norm).join(' ')); if (ph) n++;
      if (ph) { out.push({ it: T.slice(i, i + n).join(' '), en: ph[1], gr: ph[2], k: 'x' }); i += n - 1; continue; }
      const s = d.small.get(w), R = reads(w), V = R.filter(r => r.k === 'v'), NA = R.filter(r => r.k !== 'v'), next = norm(T[i + 1] || '');
      if (/^(i|a|ale|lub|albo|bo|\u017ce)$/.test(w)) near = not = false;
      if (s && s[3]) { gov = s[3].split(' '); by = w; out.push({ it: T[i], en: s[1], gr: s[2], k: 'p' }); continue; }
      if (w === 'to' && NA.length && (gov || T[0] === 'to' || (verb && verb !== 'by\u0107') || isVerb(T[i + 2] || '')) && reads(next).some(r => r.k !== 'v' && r.g === 'n' && /nom|acc/.test(r.c)) && !isVerb(next)) { out.push(adjRow(T[i], best(NA.filter(r => r.n === 's'), verb && verb !== 'by\u0107' ? ['acc'] : ['nom']))); continue; }
      const asPro = w === 'je' ? (near || isVerb(next)) && !gov : !V.length || !!gov;
      if (s && asPro && !(NA.length && w !== 'to' && !s[2])) { if (/^popro|^prosz/.test(w)) { verb = 'poprosi\u0107'; near = true; } out.push({ it: T[i], en: s[1], gr: s[2] || '', k: 's', by: gov ? by : '' }); if (gov) gov = null; continue; }
      if (V.length && !gov) { if (norm(T[i - 1] || '') === 'nie') not = true;
        const r = V.find(x => se && / si\u0119$/.test(x.w)) || V.find(x => !/ si\u0119$/.test(x.w)) || V[0], p = [...new Set(V.filter(x => x.w === r.w && x.p != null).map(x => P[x.p]))]; verb = r.inf ? verb || r.w : r.w; if (r.inf && r.w !== 'by\u0107') verb = r.w; near = true;
        out.push({ it: T[i], lem: r.w, en: mean(r.w), gr: r.inf ? '[infinitive]' : '[' + p.join('] or [') + '] form of {' + r.w + '}', k: 'v', r }); continue;
      }
      if (NA.length) {   // the adjectives and their noun together
        let j = i; const all = [NA]; const nounIn = l => l.some(r => r.k === 'n'); while (!nounIn(all[all.length - 1]) && j + 1 < T.length && !isVerb(T[j + 1])) { const x = reads(T[j + 1]).filter(r => r.k !== 'v'); if (!x.length || d.small.has(norm(T[j + 1]))) break; all.push(x); j++; }
        if (nounIn(all[all.length - 1]) && T[j + 1] && !isVerb(T[j + 1])) { const x = reads(T[j + 1]).filter(r => r.k === 'a'), after = T[j + 2] && reads(T[j + 2]).some(r => r.k === 'n'); if (x.length && !after && x.some(r => all[all.length - 1].some(q => q.c === r.c && q.n === r.n && q.g === r.g)) && !DET[x[0].w]) { all.push(x); j++; } }
        const pref = gov ? [...gov] : (verb === 'by\u0107' ? ['nom', 'ins'] : verb && not ? ['gen', 'ins', 'nom', 'acc'] : verb ? ['acc', 'ins', 'nom', 'gen'] : ['nom', 'acc', 'ins']), h = all.findIndex(nounIn), fit = (r, l) => l.some(q => q.c === r.c && q.n === r.n && (q.g === r.g || r.g === 'p' && q.n === 'p'));
        const owner = !gov && out.length && out[out.length - 1].k === 'n' && i && h === 0 && !NA.some(r => r.n === 's' && /nom|acc/.test(r.c)) && NA.some(r => r.c === 'gen'); if (owner) pref.unshift('gen');   // szklanka mleka: a noun that depends on the noun before it
        const head = h >= 0 ? all[h].filter(r => r.k === 'n') : null, agreeing = head && head.filter(r => all.every((l, z) => z === h || fit(r, l))), pick = head ? best(agreeing.length ? agreeing : head, pref)[0] : null;
        all.forEach((l, z) => { if (z === h) out.push(Object.assign(nounRow(T[i + z], pick), { by: gov ? by : '', verb, not })); else { const a = l.filter(r => r.k === 'a'), k = pick && a.filter(r => r.c === pick.c && r.n === pick.n && (r.g === pick.g || pick.g === 'p')); out.push(Object.assign(adjRow(T[i + z], k && k.length ? k : best(a, pref)), { noun: h >= 0 ? T[i + h] : '' })); } });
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
  /* For the panel of js/words.js: what kind of word it is, which form it is here, why, and all its forms with the grammar page of each. */
  const TYPE = { n: '[noun]', a: '[adjective]', v: '[verb]', p: '[preposition]' };
  function detail(row) {
    const r = row.r, own = !!row.lem && !DET[row.lem], type = own ? TYPE[row.k] : row.k === 'p' ? TYPE.p : ''; let here = row.gr.replace(/^\[(noun|adjective|preposition)\],? ?/, own || row.k === 'p' ? '' : '$&').replace(/ of \{[^}]*\}$/, row.lem ? '' : '$&'), why = '', t = null;
    if (row.k === 'v') here = r.inf ? '[infinitive]' : here.replace(' form', '') + ' form, [present tense]';
    if (r && row.k === 'n') {
      if (row.by) why = '{' + row.by + '} takes the [' + CASE[r.c] + '] here.';
      else if (r.c === 'ins' && row.verb === 'by\u0107') why = 'After {by\u0107}, what someone is goes in the [instrumental].';
      else if (r.c === 'acc' && row.verb && !STILL.includes(row.verb)) why = 'It is the object of {' + row.verb + '}.';
      else if (r.c === 'gen' && row.not) why = 'After a verb with {nie} the object goes in the [genitive].';
      const f = F.word(r.w + '|' + r.g) || F.word(r.w), only = r.g === 'p', none = NOPLURAL.test(r.w), six = k => F.CASES.map((c, i) => (f.f[k + i] || []).join(' / '));
      t = grid(r.w, only ? [['plural', six(6)]] : none ? [['singular', six(0)]] : [['singular', six(0)], ['plural', six(6)]], r.c, only || r.n === 's' ? 0 : 1); if (t && RARE.includes(r.w)) t.note = 'The plural is rare.';
    } else if (r && row.k === 'a') {
      if (row.noun) why = 'It agrees with {' + row.noun + '}.';
      const men = r.g === 'm1', g = r.g === 'p' ? 'f' : r.g; t = grid(r.w + ', ' + F.three(g) + (men ? ' (a man)' : g === 'm2' ? ' (an animal)' : g === 'm3' ? ' (a thing)' : ''), [['singular', F.CASES.map(c => F.adj(r.w, g, c))], ['plural', F.CASES.map(c => F.adjs(r.w, g, c))]], r.c, r.n === 's' ? 0 : 1);
    } else if (r && row.k === 'v') { if (!r.inf) why = 'The ending shows the person, so the pronoun is often left out.'; t = { title: r.w + (PAIR.includes(r.w) ? ', future' : ', present'), forms: P.map((l, p) => [l, F.verb(r.w, p)]), at: r.inf ? -1 : r.p }; }
    else if (row.by) why = 'After {' + row.by + '}.';
    return { type, here, why, table: t };
  }
  /* All the cases, one under another, with a column for the singular and one for the plural. at: the row and the column of the form that was clicked. */
  function grid(title, cols, c, n) { return cols.every(x => x[1].every(Boolean)) ? { title, cols: cols.map(x => x[0]), rows: F.CASES.map((k, i) => [CASE[k], cols.map(x => x[1][i])]), at: [F.CASES.indexOf(c), n] } : null; }
  const NOPLURAL = /^(Polska|Anglia|Warszawa|Krak\u00f3w|Londyn|Wis\u0142a|Ania|Ewa|Maria|Tomek|Marek|Pawe\u0142|Burek)$/, RARE = ['mleko', 'mas\u0142o', 'mi\u0119so', 'ry\u017c', 'muzyka', 'pogoda'];
  const PAIR = ['kupi\u0107'];   // perfective: its forms are the future
  const STILL = ['by\u0107', 'i\u015b\u0107', 'jecha\u0107', 'mieszka\u0107'];   // no object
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
  /* Wrong choices for a missing word (js/ladder.js): another form or two of the same word, then other words in the same form, those that have been met first.
     The genitive is never offered: after some verbs it would be right as well. */
  const YOU = [1, 2, 4, 5];   // each of these can be "you", so none is a wrong choice for another
  function others(row, met) {
    const r = row.r; if (!r || r.inf || (r.k !== 'v' && r.g === 'p')) return [];
    const code = { n: /^(m|f|n)/, v: /^v/, a: /^a/ }[row.k], share = w => mean(w).split(/[,;] */).some(m => row.en.split(/[,;] */).includes(m));
    const pool = QE.shuffle(VOCAB.ENTRIES.filter(e => code.test(e.code) && !/ (?!si\u0119)/.test(e.pl) && e.pl !== row.lem && !share(e.pl) && !DET[row.lem])).sort((a, b) => !!met(b) - !!met(a)), out = [], add = f => { try { const x = f(); if (x && QE.norm(x) !== QE.norm(row.it) && !out.includes(x)) out.push(x); } catch (e) { /* no such form */ } };
    const own = []; QE.shuffle(r.k === 'v' ? (YOU.includes(r.p) ? [0, 3] : [0, 1, 2, 3, 4, 5].filter(p => p !== r.p)) : ['nom', 'acc', 'ins'].filter(c => c !== r.c)).forEach(x => add(() => r.k === 'v' ? F.verb(r.w, x) : r.k === 'n' ? F.noun(r.w, x, r.n) : r.n === 'p' ? F.adjs(r.w, r.g, x) : F.adj(r.w, r.g, x)));
    own.push(...out.splice(0, DET[row.lem] ? 3 : 1)); out.length = 0;
    for (const e of pool) { if (out.length > 5) break; const g = r.k === 'n' && F.gender ? F.gender(e.pl) : ''; if (r.k === 'n' && (g === 'p' || NOPLURAL.test(e.pl) || F.three(g) !== F.three(r.g))) continue; add(() => r.k === 'v' ? F.verb(e.pl, r.p) : r.k === 'n' ? F.noun(e.pl, r.c, r.n) : r.n === 'p' ? F.adjs(e.pl, r.g, r.c) : F.adj(e.pl, r.g, r.c)); }
    return own.concat(out).map(x => x.replace(/ si\u0119$/, ''));
  }
  /* Is this a word of the language? For js/lesson.js. */
  const knows = w => F.read(w).length > 0 || !!(parse(w)[0] || {}).k;
  return { parse, detail, table, rules, example, tokens, mean, data, knows, others };
})();
