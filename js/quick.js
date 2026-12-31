/* Quick questions: one small fact at a time, with answers to choose from. The letters are written out in content/letters.js; the questions on words are made from
   content/forms.js, only for words that the learner has met. A question is a key in the saved progress, so never change what a key means:
   q:le:ż  the sound of a letter        q:ls:ż  the letter for a sound        q:ge:noc|f  the gender of a noun
   q:ca:kawa|f:ins  which case a form is        q:fo:kawa|f:acc  the form for a case        q:pe:czytać:0  which person a form is        q:vf:czytać:0  the form for a person */
const Quick = (function () {
  const F = Forms, CASE = { nom: 'nominative', gen: 'genitive', acc: 'accusative', ins: 'instrumental' }, uniq = l => [...new Set(l)], up = w => w[0].toUpperCase() + w.slice(1);
  const WHO = ['I', 'you (singular)', 'he or she', 'we', 'you (plural)', 'they'], isMan = g => g === 'm1' || g === 'm2';
  /* The kinds of question, with the step that teaches each. */
  const KINDS = [
    { id: 'letters', t: 'Letters and sounds', d: 'Which sound a letter has, and which letter a sound has', step: 'sounds.a' },
    { id: 'gender', t: 'Gender', d: 'Masculine, feminine or neuter; ten, ta or to; m\u00f3j, moja or moje', step: 'gender.a' },
    { id: 'cases', t: 'Cases', d: 'Which case a form is, and the form for a case', step: 'acc.a' },
    { id: 'verbs', t: 'Verb endings', d: 'Who a form is about, and the form for each person', step: 'present.a' }];
  const KIND = { le: 'letters', ls: 'letters', ge: 'gender', ca: 'cases', fo: 'cases', pe: 'verbs', vf: 'verbs' }, kindOf = k => KIND[k.split(':')[1]];
  const NOUN = /^(m1|m2|m3|f|n)$/, NOFORMS = ['muzeum'];   // muzeum has one form for every case of the singular
  const forms = (w, g) => F.data().words.get(w + '|' + g).f;
  /* A form can be asked about only if it is one case, whatever word it might belong to. */
  const only = (f, c) => { const r = F.read(f); return r.length > 0 && r.every(x => x.c === c && x.n === 's'); };
  function wordKeys(e) {
    const id = e.pl + '|' + e.code;
    if (e.code === 'v') return [0, 1, 2, 3, 4, 5].flatMap(p => ['q:pe:' + e.pl + ':' + p, 'q:vf:' + e.pl + ':' + p]);
    if (!NOUN.test(e.code)) return [];
    const k = ['q:ge:' + id]; if (NOFORMS.includes(e.pl)) return k;
    ['nom', 'acc', 'ins'].forEach(c => { if (only(F.noun(e.pl, c), c)) k.push('q:ca:' + id + ':' + c); }); ['acc', 'ins'].forEach(c => k.push('q:fo:' + id + ':' + c)); return k;
  }
  /* Every question of a kind, for the words given. */
  const keys = (kind, words) => (kind === 'letters' ? LETTERS.flatMap(l => ['q:le:' + l.k].concat(l.back ? ['q:ls:' + l.k] : [])) : words.flatMap(wordKeys)).filter(k => kindOf(k) === kind);

  const last = w => w[w.length - 1];
  function whyGender(w, g) {
    if (w === 'pani') return 'Pani means a woman, so it is feminine, though it does not end in -a.';
    if (g === 'm1' && last(w) === 'a') return up(w) + ' ends in -a, but it means a man, so it is masculine.';
    if (g === 'f' && last(w) !== 'a') return 'Most nouns that end in a consonant are masculine. ' + up(w) + ' is one of the exceptions: learn it with ta.';
    if (g[0] === 'm') return 'It ends in a consonant, so it is masculine.';
    if (g === 'f') return 'It ends in -a, so it is feminine.';
    return 'It ends in -' + (/um$/.test(w) ? 'um' : last(w)) + ', so it is neuter.';
  }
  function whyCase(w, g, c) {
    const f = F.noun(w, c), is = f + ' is the ' + CASE[c] + '. ', a = last(w) === 'a';
    if (c === 'nom') return f + ' is the nominative, the form in the dictionary. It is used for the subject.';
    if (c === 'ins') return is + (a || g === 'f' ? 'Nouns in -a, and all feminine nouns, end in -\u0105.' : w === 'imi\u0119' ? 'Nouns in -mi\u0119 put -eni- before the ending -em.' : /iem$/.test(f) && /[kg]o?$/.test(w) ? 'Masculine and neuter nouns end in -em, which is -iem after k and g.' : 'Masculine and neuter nouns end in -em.');
    if (w === 'pani') return is + 'Pani is an exception: it has -\u0105 here, not -\u0119.';
    if (a) return is + 'Nouns in -a change it to -\u0119.';
    if (isMan(g)) return is + 'For men and animals it ends in -a, the same as the genitive.';
    return is + (g === 'f' ? 'A feminine noun that ends in a consonant does not change.' : g === 'n' ? 'Neuter nouns do not change.' : 'For masculine things it is the same as the nominative.');
  }
  const PERSON = ['the first person singular ends in -m or -\u0119.', 'the second person singular ends in -sz.', 'the third person singular has none of the endings of the other persons.', 'the first person plural ends in -my.', 'the second person plural ends in -cie.', 'the third person plural ends in -\u0105.'];
  const whyPerson = (v, p) => v === 'by\u0107' ? 'By\u0107 is irregular: jestem, jeste\u015b, jest, jeste\u015bmy, jeste\u015bcie, s\u0105.' : F.verb(v, p) + ': ' + PERSON[p];

  const pick = (l, n) => QE.shuffle(l).slice(0, n), en = (w, code) => { const e = VOCAB.ENTRIES.find(x => x.pl === w && x.code === code); return e ? e.en.join(', ') : ''; };
  /* The question for a key: { it, rule }, as js/app.js asks it. show: the letter or word in large print. */
  function make(key) {
    const [, k, w, x] = key.split(':'), it = o => Object.assign({ id: key }, o);
    if (k === 'le' || k === 'ls') {
      const l = LETTERS.find(r => r.k === w); if (!l || (k === 'ls' && !l.back)) return null; const explain = l.why, rule = { t: 'sounds', s: [/^(w|\u0142|j|c|g|y|i|\u00f3|\u0105|\u0119)$/.test(w) ? 0 : /^(\u017c|rz|sz|cz|d\u017c|dz|ch)$/.test(w) ? 1 : 2] }, eg = [l.pl, l.en];
      return k === 'le' ? { rule, eg, it: it({ show: w, prompt: 'Which sound is it?', answers: [l.sound], choices: [l.sound].concat(l.other), lang: 'en-GB', explain, say: l.pl }) }
        : { rule, eg, it: it({ show: l.sound, showEn: true, prompt: 'How is this sound written in Polish?', answers: [w], choices: [w].concat(l.back), explain, say: l.pl }) };
    }
    if (k === 'pe' || k === 'vf') {
      const d = F.data().words.get(w + '|v'), p = +x; if (!d || !(p >= 0 && p < 6)) return null; const f = F.verb(w, p), rule = w === 'by\u0107' ? { t: 'byc', s: [0] } : { t: 'present', s: [0] }, others = pick([0, 1, 2, 3, 4, 5].filter(q => q !== p), 3);
      return k === 'pe' ? { rule, it: it({ show: f, gloss: w + ': ' + en(w, 'v'), prompt: 'Who is it about?', answers: [WHO[p]], choices: others.concat(p).sort().map(q => WHO[q]), fixed: true, lang: 'en-GB', explain: whyPerson(w, p), say: f }) }
        : { rule, it: it({ show: w, gloss: en(w, 'v'), prompt: 'Which form goes with "' + WHO[p] + '"?', answers: [f], choices: [f].concat(others.map(q => F.verb(w, q))), explain: whyPerson(w, p), say: f }) };
    }
    const [n, g] = w.split('|'); if (!F.data().words.has(w)) return null; const gloss = en(n, g), three = F.three(g), at = ['masculine', 'feminine', 'neuter'].indexOf(three);
    if (k === 'ge') {
      const v = Math.floor(Math.random() * 3), explain = whyGender(n, g), rule = { t: 'gender', s: v === 2 ? [0, 2] : [0] }, o = { show: n, gloss, explain, say: n, fixed: true };
      if (!v) return { rule, it: it(Object.assign(o, { prompt: 'Which gender is it?', answers: [three], choices: ['masculine', 'feminine', 'neuter'], lang: 'en-GB' })) };
      const l = v === 1 ? ['ten', 'ta', 'to'] : ['m\u00f3j', 'moja', 'moje'], full = l[at] + ' ' + n;
      return { rule, it: it(Object.assign(o, { prompt: v === 1 ? 'Which word for "this" goes with it?' : 'Which word for "my" goes with it?', answers: [l[at]], choices: l, say: full })) };
    }
    if (!CASE[x]) return null; const right = F.noun(n, x), rule = x === 'ins' ? { t: 'ins', s: [0] } : { t: 'acc', s: [x === 'nom' || last(n) === 'a' || g === 'f' ? 0 : 1] };
    if (k === 'ca') return { rule, it: it({ show: right, gloss, prompt: 'Which case is it?', answers: [CASE[x]], choices: Object.values(CASE), fixed: true, lang: 'en-GB', explain: whyCase(n, g, x), say: right }) };
    if (k !== 'fo') return null;
    const all = forms(n, g), good = all[F.CASES.indexOf(x)], rest = l => uniq(l.map(f => f[0])).filter(f => !good.includes(f)), one = rest(all.slice(0, 6)), wrong = pick(one, 3), more = rest([all[6], all[7], all[10]]).filter(f => !one.includes(f));
    return { rule, it: it({ show: n, gloss, prompt: x === 'acc' ? 'Which is the accusative, as after widz\u0119 (I see)?' : 'Which is the instrumental, as after z (with)?', answers: good, choices: [right].concat(wrong, more).slice(0, 4), explain: whyCase(n, g, x), say: right }) };
  }
  return { KINDS, keys, kindOf, make };
})();
