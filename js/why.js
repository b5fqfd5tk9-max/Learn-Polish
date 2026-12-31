/* Says what a wrong answer was: another case, person or gender of the same word, another word, or a slip with the Polish letters.
   It only names forms that content/forms.js and content/lexicon.js hold, and says nothing when it is not sure. Notes are written with two marks:
   {word} for Polish and [term] for grammar and meanings; both are shown in the app's colour (.term). */
const Why = (function () {
  const norm = QE.norm, strip = QE.strip, F = Forms, P = ['ja', 'ty', 'on / ona', 'my', 'wy', 'oni / one'];
  const CASE = { nom: 'nominative', gen: 'genitive', dat: 'dative', acc: 'accusative', ins: 'instrumental', loc: 'locative' }, NUM = { s: 'singular', p: 'plural' };
  const words = s => norm(s).replace(/[.,;:!?"\u201e\u201d\u201c()]/g, ' ').trim().split(/\s+/).filter(Boolean);
  let small = null; const little = w => { if (!small) small = new Map(LEXICON.small.map(r => [norm(r[0]), r])); return small.get(norm(w)); };
  const uniq = l => [...new Set(l)], or = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' or ' + l[l.length - 1];
  /* What separates two readings of one word. */
  const FEAT = r => r.k === 'v' ? [['p', r.inf ? '[infinitive]' : '[' + P[r.p] + '] form']] : r.k === 'n' ? [['c', '[' + CASE[r.c] + ']'], ['n', '[' + NUM[r.n] + ']']] : [['g', '[' + F.three(r.g) + ']'], ['c', '[' + CASE[r.c] + ']'], ['n', '[' + NUM[r.n] + ']']];
  function differ(r, a) { const x = FEAT(r), y = FEAT(a); return x.map((f, i) => f[1] !== y[i][1] ? [f[0], f[1], y[i][1]] : null).filter(Boolean); }
  /* One wrong word for one right one. want: the case that the question asks for. */
  function one(g, a, want) {
    const G = F.read(g); let A = F.read(a); if (want && A.some(r => r.c === want)) A = A.filter(r => r.c === want);
    if (!G.length || !A.length) { const x = little(g), y = little(a); return x && y && /pronoun|accusative|instrumental|possessive|question word/.test(x[2]) ? '{' + norm(g) + '} means [' + x[1] + ']' + (/accusative|instrumental/.test(x[2]) ? ': ' + x[2] : '') + '.' : ''; }
    const pairs = []; G.forEach(r => A.forEach(q => { if (r.w === q.w && r.k === q.k) pairs.push(differ(r, q)); }));
    if (pairs.length) {
      const least = Math.min(...pairs.map(p => p.length)); if (!least) return '';
      let best = pairs.filter(p => p.length === least); const kinds = uniq(best.map(p => p.map(x => x[0]).join())); if (kinds.length > 1) best = best.filter(p => p.map(x => x[0]).join() === kinds.sort((x, y) => (y.includes('c') ? 1 : 0) - (x.includes('c') ? 1 : 0))[0]);
      const keys = best[0].map(x => x[0]), at = i => p => p[i], is = keys.map((k, i) => or(uniq(best.map(p => at(i)(p)[1])))), not = keys.map((k, i) => uniq(best.map(p => at(i)(p)[2])));
      if (not.some(n => n.length > 1)) return '{' + norm(g) + '} is the ' + is.join(' ') + '.';
      const the = keys[0] === 'c' || keys[0] === 'p' ? 'the ' : ''; return '{' + norm(g) + '} is ' + the + is.join(' ') + ', not ' + the + not.map(n => n[0]).join(' ') + '.';
    }
    const from = uniq(G.map(r => r.w)), to = uniq(A.map(r => r.w)); if (from.length > 1 || to.length > 1 || G[0].k !== A[0].k) return '';
    const m = Explain.mean(from[0]); return G[0].k === 'v' ? '{' + norm(g) + '} is from {' + from[0] + '}' + (m ? ' [' + m + ']' : '') + ', not {' + to[0] + '}.' : m ? '{' + norm(g) + '} means [' + m + '].' : '';
  }
  function each(given, answer, want) {
    const g = words(given), a = words(answer); if (a.includes('si\u0119') && !g.includes('si\u0119')) { const v = each(given, a.filter(x => x !== 'si\u0119').join(' '), want); return 'The word {si\u0119} is missing.' + (v ? ' ' + v : ''); }
    if (g.length !== a.length) return ''; const at = g.map((w, i) => i).filter(i => g[i] !== a[i]); return at.length && at.length < 3 ? at.map(i => one(g[i], a[i], want)).filter(Boolean).join(' ') : '';
  }
  const SAME = s => norm(s).replace(/\u00f3/g, 'u').replace(/rz/g, '\u017c').replace(/ch/g, 'h');   // spellings that sound alike
  function oneOff(a, b) { a = norm(a); b = norm(b); if (a === b || Math.abs(a.length - b.length) > 1) return false; let i = 0; while (i < a.length && a[i] === b[i]) i++; return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i); }
  /* Which Polish letter is missing or too many. */
  function letters(given, a) { const g = norm(given), b = norm(a), i = [...b].findIndex((c, k) => c !== g[k]); return i < 0 || g.length !== b.length ? '' : '{' + b[i] + '}, not {' + g[i] + '}'; }
  function slip(given, answers) {
    const m = answers.find(a => strip(norm(a)) === strip(norm(given))); if (m) { const l = letters(given, m); return 'The basic letters are right. Check the Polish marks' + (l ? ': ' + l + '.' : '.'); }
    if (answers.some(a => SAME(a) === SAME(given))) return 'It sounds right, but it is spelt differently.';
    return norm(given).length > 3 && !F.read(given).length && answers.some(a => oneOff(given, a)) ? 'Nearly: one letter is different.' : '';
  }
  function vocab(it, given) {
    const E = VOCAB.ENTRIES, [k, n] = it.id.split(':'), e = E[+n], g = norm(given);
    if (k === 'ie') { const hit = E.find(x => x !== e && norm(x.en.join(', ')) === g); return hit ? '[' + given + '] is {' + hit.pl + '}.' : ''; }
    const hit = E.filter(x => x !== e && norm(x.pl) === g); if (hit.length) return '{' + g + '} means [' + hit[0].en[0] + '].';
    const r = F.read(g).filter(x => x.w === e.pl); if (!r.length) return '';
    if (e.code === 'v') return r[0].inf ? 'The verb is {' + e.pl + '}, with {si\u0119}.' : '{' + g + '} is the [' + P[r[0].p] + '] form: give the [infinitive].';
    if (e.code === 'a') return '{' + g + '} is a form of the right word: give the [masculine nominative].';
    const c = uniq(r.map(x => CASE[x.c] + (x.n === 'p' ? ' plural' : ''))); return '{' + g + '} is the [' + or(c.slice(0, 2)) + ']: give the [nominative].';
  }
  const WANT = { acc: 'acc', ins: 'ins', gender: 'nom' };
  /* The note for a question from topic t (or a vocabulary question), or ''. */
  function note(t, it, given, typed) {
    given = String(given || '').replace(/[.!?]+$/, '').trim(); if (!given || it.kind === 'understand' || it.lang === 'en-GB' && !/^ie:/.test(it.id || '')) return '';
    const ans = it.answers.map(a => a.replace(/[.!?]+$/, '')); if (ans.some(x => norm(x) === norm(given))) return '';
    const s = /^(ie|ei):/.test(it.id || '') ? vocab(it, given) : t === 'sounds' ? '' : each(given, ans[0], WANT[t]);
    return s || (typed ? slip(given, ans) : '');
  }

  /* A whole sentence against the models. sure: an error whatever was meant (a nominative where the model has an accusative or instrumental,
     an adjective of the wrong gender beside its noun, a word misspelt). Anything that could be another way of saying it is only described,
     and the learner decides: another order, another person, a genitive. */
  let known = null;
  function lexicon() {
    if (known) return known; known = new Set([...F.data().read.keys(), ...LEXICON.small.map(r => norm(r[0]))]); const add = x => words(Me.t(x, 'm') + ' ' + Me.t(x, 'f')).forEach(w => known.add(w));
    VOCAB.ENTRIES.forEach(e => add(e.pl)); LEXICON.phrases.forEach(p => add(p[0])); TOPIC_ORDER.forEach(t => { const T = QE.topic(t); T.models.forEach(m => add(Speech.plain(m[0]))); T.writing.forEach(w => w[1].forEach(add)); T.reading.lines.forEach(l => add(Speech.plain(l[1]))); });
    SITUATIONS.forEach(x => { x.lines.forEach(l => { add(l[1]); (l[4] || []).forEach(add); }); x.phrases.forEach(f => { add(f[0]); (f[2] || []).forEach(add); }); }); return known;
  }
  function sentence(given, answers) {
    const g = words(given), soft = [];
    for (const x of answers) {
      const a = words(x); if (a.length !== g.length) continue;
      const at = g.map((w, i) => i).filter(i => g[i] !== a[i]); if (!at.length || at.length > 3) continue;
      for (const i of at) {
        const G = F.read(g[i]), A = F.read(a[i]), kin = G.filter(r => A.some(q => q.w === r.w && q.k === r.k)), cs = l => uniq(l.map(r => r.c)), rest = at.length === 1 || at.every(j => { const X = F.read(g[j]), Y = F.read(a[j]); return X.some(r => Y.some(q => q.w === r.w)); });
        if (rest && kin.length && kin.every(r => r.k !== 'v')) {
          const mine = cs(G), need = cs(A), only = c => need.length && need.every(z => z === c), noun = G[0].k === 'n';
          if (noun && mine.every(c => c === 'nom') && !need.includes('nom')) return { sure: true, note: one(g[i], a[i]) };
          if (noun && only('acc') && mine.every(c => c === 'ins') || noun && only('ins') && mine.every(c => c === 'acc')) return { sure: true, note: one(g[i], a[i]) };
          const next = g[i + 1] === a[i + 1] && g[i + 1] && F.read(g[i + 1]).filter(r => r.k === 'n'); if (G[0].k === 'a' && next && next.length && !G.some(r => next.some(q => q.c === r.c && q.n === r.n && (q.g === r.g || q.g === 'p')))) return { sure: true, note: one(g[i], a[i]) || '{' + g[i] + '} does not agree with {' + g[i + 1] + '}.' };
        }
        if (at.length === 1 && g[i].length > 3 && !lexicon().has(g[i]) && strip(g[i]) !== strip(a[i])) { if (SAME(g[i]) === SAME(a[i])) return { sure: true, note: 'It sounds right, but it is spelt {' + a[i] + '}.' }; if (oneOff(g[i], a[i])) return { sure: true, note: 'Nearly: one letter is different in {' + g[i] + '}.' }; }
      }
      if (!soft.length) at.forEach(i => { const w = one(g[i], a[i]); if (w) soft.push(w); });
    }
    if (!soft.length && answers.some(x => words(x).slice().sort().join(' ') === g.slice().sort().join(' '))) return { sure: false, note: 'The same words in another order. Polish order is fairly free, so this may well be right.' };
    return { sure: false, note: soft.slice(0, 2).join(' ') };
  }
  function show(s) {
    if (!s) return ''; const p = QE.h('p', { class: 'why-note' });
    Lesson.proper(s).split(/(\{[^}]*\}|\[[^\]]*\])/).forEach(x => { if (x) p.append(/^[{[]/.test(x) ? QE.h(x[0] === '{' ? 'i' : 'b', { class: x[0] === '{' ? 'fw' : 'term', lang: x[0] === '{' ? 'pl' : null, text: x.slice(1, -1) }) : x); });
    return Lesson.tint(p);
  }
  return { note, sentence, show, words, little, CASE, NUM, P };
})();
