/* The forms of Polish words, read from content/forms.js: what a form is (its readings), and the form that a question needs.
   A reading: { w: the word, k: 'n' 'a' or 'v', c: case, n: 's' or 'p', g: gender, p: person 0 to 5 }. Genders: m1 men, m2 animals, m3 things, f, n. */
const Forms = (function () {
  const CASES = ['nom', 'gen', 'dat', 'acc', 'ins', 'loc'], A = QE.norm;
  /* Adjective slots, as in content/forms.js: [case(s), number, genders]. */
  const ADJ = [['nom', 's', 'm'], ['nom', 's', 'f'], ['nom', 's', 'n'], ['gen', 's', 'mn'], ['dat', 's', 'mn'], ['ins loc', 's', 'mn'], ['gen dat loc', 's', 'f'], ['acc', 's', 'f'], ['ins', 's', 'f'], ['nom', 'p', 'm1'], ['nom', 'p', 'x'], ['gen loc', 'p', '*'], ['dat', 'p', '*'], ['ins', 'p', '*']];
  let D = null;
  function data() {
    if (D) return D; const words = new Map(), read = new Map();
    const put = (f, r) => { f = A(f); const l = read.get(f) || []; l.push(r); read.set(f, l); };
    FORMS.trim().split('\n').forEach(l => {
      const [w, code, all] = l.split('|'), f = all.split(' ').map(x => x === '-' ? [] : x.split('/')); if (!words.has(w + '|' + code)) words.set(w + '|' + code, { w, code, f }); if (!words.has(w)) words.set(w, { w, code, f });
      if (code === 'v') { f.forEach((x, p) => x.forEach(y => put(y, { w, k: 'v', p }))); put(w.replace(' się', ''), { w, k: 'v', inf: true }); }
      else if (code === 'a') {
        f.forEach((x, i) => { const [cs, n, g] = ADJ[i]; x.forEach(y => cs.split(' ').forEach(c => (g === 'm' ? ['m1', 'm2', 'm3'] : g === 'mn' ? ['m1', 'm2', 'm3', 'n'] : g === 'x' ? ['m2', 'm3', 'f', 'n'] : g === '*' ? ['m1', 'm2', 'm3', 'f', 'n'] : [g]).forEach(q => put(y, { w, k: 'a', c, n, g: q })))); });
        f[0].forEach(y => put(y, { w, k: 'a', c: 'acc', n: 's', g: 'm3' })); f[2].forEach(y => put(y, { w, k: 'a', c: 'acc', n: 's', g: 'n' })); f[3].forEach(y => ['m1', 'm2'].forEach(g => put(y, { w, k: 'a', c: 'acc', n: 's', g })));
        f[10].forEach(y => ['m2', 'm3', 'f', 'n'].forEach(g => put(y, { w, k: 'a', c: 'acc', n: 'p', g }))); f[11].forEach(y => put(y, { w, k: 'a', c: 'acc', n: 'p', g: 'm1' }));
      } else f.forEach((x, i) => x.forEach(y => put(y, { w, k: 'n', c: CASES[i % 6], n: i < 6 ? 's' : 'p', g: code === 'pl' ? 'p' : code })));
    });
    return (D = { words, read });
  }
  const word = w => data().words.get(w), read = f => data().read.get(A(f)) || [];
  /* The form of one noun, and of an adjective that goes with a noun of gender g. */
  const noun = (w, c, n) => word(w).f[CASES.indexOf(c) + (n === 'p' ? 6 : 0)][0];
  function adj(w, g, c) {   // singular
    const f = word(w + '|a').f, at = g === 'f' ? { nom: 1, gen: 6, dat: 6, acc: 7, ins: 8, loc: 6 }[c] : c === 'nom' ? (g === 'n' ? 2 : 0) : c === 'acc' ? (g === 'n' ? 2 : g === 'm3' ? 0 : 3) : { gen: 3, dat: 4, ins: 5, loc: 5 }[c];
    return f[at][0];
  }
  function adjs(w, g, c) { const f = word(w + '|a').f, men = g === 'm1'; return f[c === 'nom' ? (men ? 9 : 10) : c === 'acc' ? (men ? 11 : 10) : { gen: 11, dat: 12, ins: 13, loc: 11 }[c]][0]; }   // plural
  const gender = w => word(w).code, three = g => g[0] === 'm' ? 'masculine' : g === 'f' ? 'feminine' : g === 'n' ? 'neuter' : 'plural';
  /* "nowa książka" in a case: phrase('nowy', 'książka', 'acc'). */
  const phrase = (a, w, c) => (a ? adj(a, gender(w), c) + ' ' : '') + noun(w, c);
  const verb = (v, p) => { const r = v.endsWith(' się'); return word(v).f[p][0] + (r ? ' się' : ''); };
  return { data, word, read, noun, adj, adjs, gender, three, phrase, verb, CASES };
})();
/* Polish sometimes shows whether a man or a woman is speaking or spoken to. In the content <a|b> gives both: a man's form, then a woman's.
   The setting says which to practise. Until it is chosen, or with "both", the two take turns, a day each, and either is accepted. */
const Me = {
  get both() { return !/^[mf]$/.test(Store.S.set.me); },
  get now() { const s = Store.S.set.me; if (!this.both) return s; const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5) % 2 ? 'f' : 'm'; },
  t(s, g) { return String(s).replace(/<([^|>]*)\|([^>]*)>/g, (g || this.now) === 'm' ? '$1' : '$2'); },
  all(l) { const now = this.now; return [...new Set(l.map(x => this.t(x, now)).concat(this.both ? l.map(x => this.t(x, now === 'm' ? 'f' : 'm')) : []))]; }
};
