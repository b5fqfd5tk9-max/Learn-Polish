/* Gender of nouns, and the words that agree with them. */
(function () {
  /* noun, English, level, why (when the ending does not show the gender) */
  const NOUNS = [['kawa', 'coffee'], ['dom', 'house'], ['okno', 'window'], ['herbata', 'tea'], ['chleb', 'bread'], ['mleko', 'milk'], ['siostra', 'sister'], ['brat', 'brother'], ['dziecko', 'child'], ['książka', 'book'], ['stół', 'table'], ['mieszkanie', 'flat'], ['szkoła', 'school'], ['pies', 'dog'], ['zdjęcie', 'photograph'], ['ulica', 'street'], ['sklep', 'shop'], ['miasto', 'town'],
    ['imię', 'first name', 'c', 'Nouns in -ę are neuter.'], ['tata', 'dad', 'c', 'It ends in -a but names a man, so it is masculine.'], ['mężczyzna', 'man', 'c', 'It ends in -a but names a man, so it is masculine.'], ['noc', 'night', 'c', 'It ends in a consonant but is feminine, and has to be learned.'], ['kolega', 'friend (a man)', 'e', 'It ends in -a but names a man, so it is masculine.'], ['sól', 'salt', 'e', 'It ends in a consonant but is feminine, and has to be learned.'], ['muzeum', 'museum', 'e', 'Latin words in -um stay neuter.'], ['pani', 'lady', 'e', 'It names a woman, so it is feminine.']];
  const PAIRS = [['dobry', 'kawa', 'good coffee'], ['nowy', 'dom', 'a new house'], ['mały', 'dziecko', 'a small child'], ['stary', 'miasto', 'an old town'], ['zimny', 'woda', 'cold water'], ['ciepły', 'mleko', 'warm milk'], ['duży', 'pies', 'a big dog'], ['ładny', 'zdjęcie', 'a nice photograph'], ['ciekawy', 'książka', 'an interesting book'], ['czarny', 'kot', 'a black cat'], ['biały', 'okno', 'a white window'], ['długi', 'ulica', 'a long street'], ['wysoki', 'kobieta', 'a tall woman'],
    ['polski', 'piwo', 'Polish beer'], ['polski', 'kuchnia', 'Polish cooking'], ['drogi', 'hotel', 'an expensive hotel'], ['drogi', 'mieszkanie', 'an expensive flat'], ['tani', 'restauracja', 'a cheap restaurant'], ['tani', 'krzesło', 'a cheap chair'], ['miły', 'kolega', 'a pleasant colleague (a man)'], ['zielony', 'herbata', 'green tea'], ['angielski', 'śniadanie', 'an English breakfast'], ['niebieski', 'morze', 'a blue sea', 'e'], ['wysoki', 'mężczyzna', 'a tall man', 'e'], ['gorący', 'zupa', 'hot soup', 'e'], ['świeży', 'jajko', 'a fresh egg', 'e']];
  const POSS = [['mój', 'brat', 'my brother'], ['mój', 'siostra', 'my sister'], ['mój', 'dziecko', 'my child'], ['twój', 'dom', 'your house'], ['twój', 'praca', 'your job'], ['twój', 'imię', 'your first name'], ['nasz', 'ogród', 'our garden', 'e'], ['nasz', 'szkoła', 'our school'], ['nasz', 'mieszkanie', 'our flat'], ['mój', 'mąż', 'my husband'], ['twój', 'mama', 'your mum'], ['nasz', 'miasto', 'our town'], ['wasz', 'syn', 'your son (yours, several people)', 'e'], ['wasz', 'córka', 'your daughter (yours, several people)', 'e']];
  const F = Forms, SHORT = { masculine: 'ten', feminine: 'ta', neuter: 'to' }, name = w => F.three(F.gender(w));
  const why = (w, x) => w + ' is ' + name(w) + (x ? '. ' + x : name(w) === 'masculine' ? ': it ends in a consonant.' : name(w) === 'feminine' ? ': it ends in -a.' : ': it ends in -' + w.slice(-1) + '.');
  const agree = (id, grp, L) => L.map(([a, w, en, l], n) => { const all = [...new Set(['m3', 'f', 'n'].map(g => F.adj(a, g, 'nom')))], f = F.adj(a, F.gender(w), 'nom'); return { id: id + ':' + n, type: 'mk', lvl: l || 'c', grp, prompt: '___ ' + w + '  (' + a + ')', gloss: en, answers: [f], wrong: all.filter(x => x !== f), explain: why(w, (NOUNS.find(x => x[0] === w) || [])[3]) + ' So ' + f + ' ' + w + '.', say: f + ' ' + w }; });
  TOPICS.gender = {
    title: 'Gender',
    desc: 'Masculine, feminine and neuter nouns, and the adjectives and words like <i lang="pl">mój</i> that agree with them.',
    latin: pl('<strong>Latin comparison.</strong> Polish has kept the three genders of Latin, and even the adjective pattern is familiar: *dobry, dobra, dobre* stands beside *bonus, bona, bonum*. The neuter in *-o* (*wino*) matches *vinum*, and words such as *tata* and *mężczyzna* behave like *nauta* and *poeta*: a feminine ending on a masculine noun, with masculine adjectives.'),
    sections: [
      { h: 'Three genders', html: pl(`<p>Every noun is masculine, feminine or neuter, and the ending of the dictionary form nearly always shows which. Learn each noun with "this": *ten* for a masculine noun, *ta* for a feminine one, *to* for a neuter one.</p>`) + nt(['Gender', 'Ending', 'Examples'], [['masculine', 'a consonant', '*ten dom, ten brat, ten sklep*'], ['feminine', '*-a*', '*ta kawa, ta siostra, ta książka*'], ['neuter', '*-o, -e, -ę, -um*', '*to okno, to zdjęcie, to imię, to muzeum*']]) + pl(`<p>The exceptions are few:</p><ul>
<li>Words for men are masculine even if they end in *-a*: *ten tata, ten kolega, ten mężczyzna*.</li>
<li>Some feminine nouns end in a consonant and have to be learned: *ta noc* (night), *ta sól* (salt), *ta rzecz* (thing). All abstract nouns in *-ość* are feminine: *ta miłość* (love).</li>
<li>*Pani* is feminine.</li></ul>`) },
      { h: 'Adjectives agree', html: nt(['Gender', 'Usual', 'After k or g', 'Soft'], [['masculine', '*dobry*', '*polski, drogi*', '*tani*'], ['feminine', '*dobra*', '*polska, droga*', '*tania*'], ['neuter', '*dobre*', '*polskie, drogie*', '*tanie*']]) + pl(`<ul>
<li>After *k* and *g* Polish does not write *y* or a plain *e*: *polski, polskie*, not "polsky, polske".</li>
<li>An adjective usually stands before its noun: *dobra kawa*. It stands after the noun when it says what kind of thing it is: *język polski* (the Polish language).</li>
<li>After *być* it agrees with the subject: *Kawa jest dobra. Mleko jest zimne.*</li></ul>`) },
      { h: 'My, your, our and which', html: nt(['', 'masculine', 'feminine', 'neuter'], [['my', '*mój*', '*moja*', '*moje*'], ['your (one friend)', '*twój*', '*twoja*', '*twoje*'], ['our', '*nasz*', '*nasza*', '*nasze*'], ['your (several friends)', '*wasz*', '*wasza*', '*wasze*'], ['which, what kind of', '*jaki*', '*jaka*', '*jakie*'], ['one', '*jeden*', '*jedna*', '*jedno*']]) + pl(`<ul>
<li>They agree with the thing owned, not with the owner: a man and a woman both say *moja siostra*.</li>
<li>*Jego* (his), *jej* (her) and *ich* (their) never change: *jego siostra, jej brat, ich dom*.</li>
<li>The polite "your" is *pana* (to a man) or *pani* (to a woman): *pana żona, pani mąż*.</li></ul>`) },
    ],
    groups: { tn: 'Ten, ta, to', ag: 'Adjectives', ps: 'My, your, which' },
    lines: [
      ['ps', 'c', '___ siostra jest lekarką.', '(his)', 'His sister is a doctor.', 'jego', 'jej|ich|swój', 'Jego never changes.'],
      ['ps', 'c', '___ brat jest w domu.', '(her)', 'Her brother is at home.', 'jej', 'jego|ich|ona', 'Jej never changes.'],
      ['ps', 'c', '___ dom jest duży.', '(their)', 'Their house is big.', 'ich', 'jego|jej|nasz', 'Ich never changes.'],
      ['ps', 'c', '___ to jest język?', '(jaki)', 'Which language is this?', 'jaki', 'jaka|jakie|co', 'Język is masculine, so jaki.'],
      ['ps', 'c', '___ to jest ulica?', '(jaki)', 'Which street is this?', 'jaka', 'jaki|jakie|co', 'Ulica is feminine, so jaka.'],
      ['ps', 'c', '___ to jest miasto?', '(jaki)', 'Which town is this?', 'jakie', 'jaki|jaka|co', 'Miasto is neuter, so jakie.'],
      ['ag', 'c', 'Zupa jest ___.', '(smaczny)', 'The soup is tasty.', 'smaczna', 'smaczny|smaczne', 'Zupa is feminine. After jest the adjective agrees with the subject.'],
      ['ag', 'c', 'Ciasto jest ___.', '(dobry)', 'The cake is good.', 'dobre', 'dobry|dobra', 'Ciasto is neuter, so dobre.'],
      ['ag', 'c', 'Pociąg jest ___.', '(stary)', 'The train is old.', 'stary', 'stara|stare', 'Pociąg ends in a consonant, so it is masculine.'],
      ['ag', 'c', 'To jest język ___.', '(polski)', 'This is the Polish language.', 'polski', 'polska|polskie', 'Język is masculine. The adjective comes after the noun, because it says what kind of language it is.'],
    ],
    more: () => [
      ...NOUNS.map(([w, en, l, x]) => ({ id: 'tn:' + w, type: 'mk', lvl: l || 'c', grp: 'tn', prompt: '___ ' + w + '  (ten, ta or to?)', gloss: 'this ' + en, answers: [SHORT[name(w)]], wrong: ['ten', 'ta', 'to'].filter(t => t !== SHORT[name(w)]), explain: why(w, x), say: SHORT[name(w)] + ' ' + w })),
      ...NOUNS.map(([w, en, l, x]) => ({ id: 'gn:' + w, type: 'id', lvl: l || 'c', grp: 'tn', lang: 'en-GB', prompt: 'What gender is ' + w + ' (' + en + ')?', answers: [name(w)], choices: ['masculine', 'feminine', 'neuter'], explain: why(w, x), say: w })),
      ...agree('ag', 'ag', PAIRS), ...agree('ps', 'ps', POSS),
    ],
    tables: () => [{ id: 'ad', label: 'Adjectives', rows: ['dobry', 'nowy', 'polski', 'drogi', 'tani'].map(a => ({ label: a, cells: ['m3', 'f', 'n'].map(g => ({ id: 't:ad:' + a + ':' + g, label: F.three(g), value: F.adj(a, g, 'nom') })) })) },
      { id: 'my', label: 'My, your, our, which', rows: [['mój', 'my'], ['twój', 'your'], ['nasz', 'our'], ['wasz', 'your (several people)'], ['jaki', 'which']].map(([a, en]) => ({ label: a + ', ' + en, cells: ['m3', 'f', 'n'].map(g => ({ id: 't:my:' + a + ':' + g, label: F.three(g), value: F.adj(a, g, 'nom') })) })) }],
    models: [
      ['{Ta kawa} jest bardzo {dobra}.', 'This coffee is very good.', 'Kawa is feminine: ta, dobra.'],
      ['{Ten dom} jest {stary}.', 'This house is old.', 'Dom ends in a consonant: masculine.'],
      ['{To mieszkanie} jest {małe}.', 'This flat is small.', 'Mieszkanie ends in -e: neuter.'],
      ['{Mój tata} jest {wysoki}.', 'My dad is tall.', 'Tata names a man, so it is masculine in spite of its -a.'],
      ['{Moja siostra} ma na imię Ewa.', 'My sister is called Ewa.', 'Moja agrees with siostra, not with the speaker.'],
      ['{Jego żona} jest z Polski.', 'His wife is from Poland.', 'Jego never changes.'],
      ['Czy {polska kuchnia} jest {dobra}?', 'Is Polish cooking good?', 'Kuchnia is "kitchen" and also "cooking".'],
      ['{Jakie} to jest {miasto}?', 'Which town is this?', 'Jakie agrees with miasto, although other words stand between them.'],
    ],
    reading: { title: 'our street', lines: [
      ['', 'To jest nasza ulica. Jest długa i bardzo stara.', 'This is our street. It is long and very old.'],
      ['', 'Ten biały dom to nasz dom.', 'That white house is our house.'],
      ['', 'Mieszkanie jest małe, ale ciepłe. Kuchnia jest nowa.', 'The flat is small but warm. The kitchen is new.'],
      ['', 'Tam jest mój pokój. Okno jest duże.', 'My room is there. The window is large.'],
      ['', 'Nasz [sąsiad|neighbour] to miły, wysoki mężczyzna.', 'Our neighbour is a pleasant, tall man.'],
      ['', 'Jego kot jest czarny, a jego pies jest biały.', 'His cat is black, and his dog is white.']],
    questions: [
      ['What is new?', 'The kitchen', ['The house', 'The street', 'The window'], 'Kuchnia jest nowa.'],
      ['What is the neighbour like?', 'Tall and pleasant', ['Old and tall', 'Small but pleasant', 'Young and busy'], 'Miły, wysoki mężczyzna: masculine adjectives, though the noun ends in -a.'],
      ['Which animal is white?', 'The dog', ['The cat', 'Both', 'Neither'], 'Jego pies jest biały.']] },
    writing: [
      ['This is good coffee.', ['To jest dobra kawa.', 'To dobra kawa.'], 'Dobra agrees with kawa.'],
      ['My flat is small.', ['Moje mieszkanie jest małe.'], 'Mieszkanie is neuter: moje, małe.'],
      ['Her brother is very tall.', ['Jej brat jest bardzo wysoki.'], 'Jej never changes.'],
      ['This is an old town.', ['To jest stare miasto.', 'To stare miasto.'], ''],
      ['Our dad is tired.', ['Nasz tata jest zmęczony.'], 'Tata is masculine: nasz, zmęczony.'],
      ['The water is cold.', ['Woda jest zimna.'], ''],
    ],
    understand: [
      ['A noun ends in a consonant. What gender is it, most of the time?', 'Masculine', ['Feminine', 'Neuter', 'It has none'], 'A few such nouns are feminine: noc, sól, rzecz, and all those in -ość.'],
      ['Why is it wysoki mężczyzna, not wysoka mężczyzna?', 'The noun names a man, so it is masculine', ['Adjectives never change before a noun', 'The noun is neuter', 'Wysoki is an exception'], 'The meaning decides, as with Latin nauta and poeta.'],
      ['A man speaks about his sister. Which does he say?', 'moja siostra', ['mój siostra', 'moje siostra', 'jego siostra'], 'The word agrees with the person or thing owned.'],
      ['Which is correct?', 'polskie piwo', ['polske piwo', 'polska piwo', 'polski piwo'], 'After k and g the neuter ending is -ie.'],
      ['Which of these never changes?', 'jego', ['mój', 'nasz', 'jaki'], 'Jego, jej and ich have one form for everything.'],
    ],
  };
})();
