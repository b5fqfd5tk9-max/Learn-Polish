/* What else is right. The question lists the bare answer; this also accepts a fuller one that is just as good:
   a subject pronoun that fits (on czyta), the words around a gap (dobra kawa), or the whole phrase.
   A pronoun of the wrong person, or a wrong word in the phrase, is still wrong. */
const Allow = (function () {
  const W = s => Why.words(s), same = x => x, WHO = { ja: 0, ty: 1, on: 2, ona: 2, ono: 2, pan: 2, pani: 2, my: 3, wy: 4, oni: 5, one: 5, 'pa\u0144stwo': 5 };
  const LIST = Object.keys(WHO).join('|'), HEAD = new RegExp('^((?:' + LIST + ')(?: / (?:' + LIST + '))*) \\+ ', 'i'), TAIL = new RegExp('\\((' + LIST + ')(?:, [^)]*)?\\)\\s*$', 'i'), FRONT = new RegExp('^(' + LIST + ')\\s+(.+)$', 'i');
  /* The persons a question asks for: "on / ona + czyta\u0107", "(ja, mie\u0107)". A question about the pronoun itself asks for none. */
  function asked(it) { const p = it.prompt || '', m = p.match(HEAD) || p.match(TAIL); return m && (it.answers || []).some(a => Forms.read(a.replace(' si\u0119', '')).some(r => r.k === 'v')) ? [...new Set(m[1].toLowerCase().split(' / '))] : []; }
  /* The answer without its pronoun. wrong: a pronoun that the question did not ask for. */
  function core(it, given) {
    const who = asked(it), g = String(given).trim(), m = who.length && g.match(FRONT); if (!m) return { word: g };
    return who.some(w => WHO[w] === WHO[m[1].toLowerCase()]) ? { word: m[2] } : { word: m[2], wrong: m[1].toLowerCase(), who };
  }
  function gap(line, answers, given, f) {
    f = f || same; const g = W(given).map(f).join(' '), at = line.indexOf('_'); if (at < 0 || !g) return false; const tail = line.replace(/^[^_]*_+/, '').replace(/\s+\([^)]*\)\s*$/, '');
    if (/\S$/.test(line.slice(0, at)) || /^[^\s.,!?]/.test(tail)) return answers.some(a => W(line.slice(0, at) + a + tail).map(f).join(' ') === g);   // letters missing inside a word
    const A = W(line.slice(0, at)).map(f), B = W(tail).map(f);
    return answers.some(a => { const M = W(a).map(f); for (let i = 0; i <= A.length; i++) for (let j = 0; j <= B.length; j++) if (A.slice(i).concat(M, B.slice(0, j)).join(' ') === g) return true; return false; });
  }
  function fits(it, given, f) {
    f = f || same; const c = core(it, given); if (c.wrong) return false;
    const ans = it.answers.map(a => W(a).map(f).join(' ')), is = x => { const g = W(x).map(f).join(' '); return !!g && (ans.includes(g) || gap(it.prompt || '', it.answers, x, f) || (it.lang !== 'en-GB' && !!it.say && W(it.say).map(f).join(' ') === g && ans.some(a => (' ' + g + ' ').includes(' ' + a + ' ')))); };
    return is(c.word) || is(given);
  }
  /* A whole sentence with or without its subject pronoun (Ja mam czas, Mam czas), and with or without czy. */
  function sentence(given, answers) {
    const drop = l => { let x = l.slice(); if (x[0] === 'czy') x = x.slice(1); const p = WHO[x[0]]; if (p === undefined || /^pa/.test(x[0])) return x.join(' '); let i = 1; while (/^(nie|si\u0119|te\u017c|bardzo|dobrze|go|j\u0105|ci\u0119|teraz|dzisiaj)$/.test(x[i] || '')) i++; return Forms.read(x[i] || '').some(r => r.k === 'v' && r.p === p) && /^(ja|ty|my|wy)$/.test(x[0]) ? x.slice(1).join(' ') : x.join(' '); };
    const q = /\?\s*$/.test(answers[0]), g = W(given), mine = drop(g); return (q || g[0] !== 'czy') && answers.some(a => drop(W(a)) === mine);
  }
  return { fits, core, gap, sentence, asked, strip: x => QE.strip(x) };
})();
