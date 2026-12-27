/* Marking an answer that was dictated. A phone writes capitals, full stops and figures, and cannot hear the difference between
   ó and u, rz and ż, ch and h. Those count as right here; everything that can be heard still has to match. */
const Heard = (function () {
  const LOW = 'zero jeden dwa trzy cztery pi\u0119\u0107 sze\u015b\u0107 siedem osiem dziewi\u0119\u0107 dziesi\u0119\u0107 jedena\u015bcie dwana\u015bcie trzyna\u015bcie czterna\u015bcie pi\u0119tna\u015bcie szesna\u015bcie siedemna\u015bcie osiemna\u015bcie dziewi\u0119tna\u015bcie'.split(' ');
  const TENS = ',,dwadzie\u015bcia,trzydzie\u015bci,czterdzie\u015bci,pi\u0119\u0107dziesi\u0105t,sze\u015b\u0107dziesi\u0105t,siedemdziesi\u0105t,osiemdziesi\u0105t,dziewi\u0119\u0107dziesi\u0105t'.split(','), HUND = ',sto,dwie\u015bcie,trzysta,czterysta,pi\u0119\u0107set,sze\u015b\u0107set,siedemset,osiemset,dziewi\u0119\u0107set'.split(',');
  function spell(n) { if (n < 20) return LOW[n]; if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? ' ' + LOW[n % 10] : ''); if (n < 1000) return HUND[Math.floor(n / 100)] + (n % 100 ? ' ' + spell(n % 100) : ''); return String(n); }
  /* What was written, with its figures in words too. */
  const words = given => [given.replace(/\d+/g, x => spell(+x))];
  const sound = t => QE.norm(t).replace(/[^\p{L}\p{M}\d]+/gu, ' ').trim().split(' ').map(w => w.replace(/ó/g, 'u').replace(/rz/g, '\u017c').replace(/ch/g, 'h').replace(/\u0119$/, 'e')).join(' ');
  return { spell, words, sound, fits: (given, answers) => { const g = words(given).map(sound); return answers.find(a => g.includes(sound(a))) || ''; } };
})();
