/* The accusative. */
(function () {
  const F = Forms, G = { f: 'fe', n: 'ma', m1: 'ma', m2: 'ma', m3: 'ma' };
  /* verb with its object: [Polish frame, adjective or '', noun, English, level] */
  const L = [['Mam', '', 'siostra', 'I have a sister.'], ['Piję', '', 'kawa', 'I drink coffee.'], ['Czytam', 'ciekawy', 'książka', 'I am reading an interesting book.'], ['Lubię', 'zielony', 'herbata', 'I like green tea.'], ['Mam', 'nowy', 'praca', 'I have a new job.'], ['Kupuję', '', 'gazeta', 'I am buying a newspaper.'], ['Znam', 'ten', 'kobieta', 'I know this woman.'], ['Jem', 'dobry', 'zupa', 'I am eating good soup.'], ['Kocham', 'mój', 'rodzina', 'I love my family.'], ['Widzę', 'stary', 'szkoła', 'I can see an old school.'], ['Pijemy', 'zimny', 'woda', 'We drink cold water.'], ['Znam', '', 'pani', 'I know the lady.', 'e'], ['Mam', 'ciekawy', 'lekcja', 'I have an interesting lesson.', 'e'], ['Lubię', '', 'noc', 'I like the night.', 'e'],
    ['Mam', 'nowy', 'dom', 'I have a new house.'], ['Mam', '', 'brat', 'I have a brother.'], ['Mam', 'duży', 'pies', 'I have a big dog.'], ['Widzę', 'czarny', 'kot', 'I can see a black cat.'], ['Znam', 'dobry', 'lekarz', 'I know a good doctor.'], ['Kupuję', '', 'chleb', 'I am buying bread.'], ['Pijemy', 'polski', 'piwo', 'We are drinking Polish beer.'], ['Oglądam', 'ciekawy', 'film', 'I am watching an interesting film.'], ['Kupuję', 'biały', 'ser', 'I am buying white cheese.'], ['Mam', 'mały', 'dziecko', 'I have a small child.'], ['Mamy', 'mały', 'mieszkanie', 'We have a small flat.'], ['Znam', 'twój', 'syn', 'I know your son.'], ['Kocham', 'mój', 'mąż', 'I love my husband.'], ['Widzę', 'wysoki', 'student', 'I can see a tall student.'], ['Mam', '', 'bilet', 'I have a ticket.'], ['Jem', '', 'jabłko', 'I am eating an apple.'], ['Znam', 'nowy', 'kelner', 'I know the new waiter.'], ['Mam', 'miły', 'kolega', 'I have a pleasant colleague (a man).', 'e'], ['Widzę', 'wysoki', 'mężczyzna', 'I can see a tall man.', 'e'], ['Mam', '', 'dziadek', 'I have a grandfather.', 'e']];
  const why = (a, w) => { const g = F.gender(w), f = F.noun(w, 'acc'), nom = f === w; return g === 'f' ? (nom ? w + ' ends in a consonant, so it stays the same.' : w + ' is feminine: ' + (a ? F.adj(a, g, 'acc') + ' ' : '') + f + (a ? ', with -ą on the adjective and ' : ', with ') + (f.endsWith('ę') ? '-ę.' : '-ą.')) : g === 'n' ? w + ' is neuter, so nothing changes.' : g === 'm3' ? w + ' is a masculine thing, so nothing changes.' : /a$/.test(w) ? w + ' names a man but has the noun endings of a feminine: ' + f + '. The adjective is masculine, with -ego.' : w + ' is a ' + (g === 'm1' ? 'man' : 'male animal') + ', so the noun takes -a' + (a ? ' and the adjective -ego' : '') + ': ' + f + '.' + ({ pies: ' The ie drops out: pies, psa.', dziadek: ' The e drops out: dziadek, dziadka.', mąż: ' The ą changes to ę: mąż, męża.' }[w] || ''); };
  TOPICS.acc = {
    title: 'The accusative',
    desc: 'The case of the direct object: what you have, see, like, buy and order.',
    latin: pl('<strong>Latin comparison.</strong> This is the Latin accusative, with the same main job. Feminine *kawa, kawę* is *mensa, mensam*: the nasal vowel *-ę* is what is left of an old *-m*. As in Latin, neuters have the same form in both cases. New to a Latinist is that a masculine noun changes only if it is alive: *widzę dom*, but *widzę brata*.'),
    sections: [
      { h: 'The object, and feminine nouns', html: pl(`<p>The dictionary form is the nominative, the case of the subject. The accusative is the case of the direct object: the person or thing that you have, see, like, eat, buy or know. Because the ending shows the job, the order is free: *Ania kocha Tomka* and *Tomka kocha Ania* both mean that Ania loves Tomek.</p>`) + nt(['', 'Nominative', 'Accusative'], [['noun in *-a*', '*kawa*', '*kawę*'], ['adjective', '*dobra kawa*', '*dobrą kawę*'], ['my, your', '*moja siostra*', '*moją siostrę*'], ['this', '*ta książka*', '*tę książkę*']]) + pl(`<ul>
<li>The noun ends in *-ę*, its adjective in *-ą*.</li>
<li>*Ta* becomes *tę*. In speech you will often hear *tą książkę*, but *tę* is the written form.</li>
<li>Feminine nouns that end in a consonant do not change: *Lubię noc*. *Pani* becomes *panią*.</li></ul>`) },
      { h: 'Masculine and neuter nouns', html: nt(['', 'Nominative', 'Accusative'], [['neuter', '*małe dziecko*', '*małe dziecko*'], ['masculine thing', '*nowy dom*', '*nowy dom*'], ['masculine animal', '*duży pies*', '*dużego psa*'], ['man', '*dobry lekarz*', '*dobrego lekarza*']]) + pl(`<ul>
<li>Neuter nouns and masculine things stay the same.</li>
<li>Men and male animals change: *-a* on the noun, *-ego* on the adjective: *mam brata, mam starszego brata*.</li>
<li>A vowel often drops out before the ending: *pies, psa; dziadek, dziadka; Tomek, Tomka; ojciec, ojca*. *Mąż* has *męża*.</li>
<li>Men's names and words in *-a* take the feminine noun ending, but a masculine adjective: *mojego kolegę, mojego tatę*.</li></ul>`) },
      { h: 'Ordering, waiting, and me, you, him', html: pl(`<ul>
<li>*Poproszę* (please may I have) takes the accusative: *Poproszę kawę i sernik*.</li>
<li>Some prepositions take it: *na* (for, onto) in *czekam na autobus* (I am waiting for the bus) and *na śniadanie* (for breakfast); *przez* (through, for a time) in *przez park*; *w* with days: *w sobotę* (on Saturday).</li></ul>`) + nt(['', 'me', 'you', 'him, it', 'her', 'us', 'them'], [['after a verb', '*mnie*', '*cię*', '*go*', '*ją*', '*nas*', '*ich, je*'], ['after a preposition', '*mnie*', '*ciebie*', '*niego*', '*nią*', '*nas*', '*nich, nie*']]) + pl(`<ul>
<li>*Ich* is "them" for a group with a man in it, *je* for all others.</li>
<li>The short forms do not begin a sentence: *Lubię cię. Znam go. Czekam na niego.*</li>
<li>After *nie* the object goes into another case, the genitive: *Mam brata*, but *Nie mam brata*; *Lubię kawę*, but *Nie lubię kawy*. That comes in Stage 2. For now it is enough to recognise it.</li></ul>`) },
    ],
    groups: { fe: 'Feminine nouns', ma: 'Masculine and neuter nouns', pp: 'Ordering, prepositions, pronouns' },
    lines: [
      ['pp', 'c', 'Poproszę ___.', '(herbata)', 'A tea, please.', 'herbatę', 'herbata|herbatą|herbaty', 'Poproszę takes the accusative.'],
      ['pp', 'c', 'Poproszę ___.', '(sok)', 'A juice, please.', 'sok', 'soka|soku|sokiem', 'Sok is a masculine thing, so it does not change.'],
      ['pp', 'c', 'Poproszę zieloną herbatę i ___.', '(woda)', 'A green tea and a water, please.', 'wodę', 'woda|wodą|wody', 'Both things you order are in the accusative.'],
      ['pp', 'c', 'Czekam na ___.', '(autobus)', 'I am waiting for the bus.', 'autobus', 'autobusa|autobusem|autobusu', 'Czekać na takes the accusative. A bus is a thing, so it does not change.'],
      ['pp', 'c', 'Czekam na ___.', '(siostra)', 'I am waiting for my sister.', 'siostrę', 'siostra|siostrą|siostry', 'Czekać na takes the accusative.'],
      ['pp', 'c', 'Co jesz na ___?', '(kolacja)', 'What do you eat for supper?', 'kolację', 'kolacja|kolacją|kolacji', 'Na with a meal, "for", takes the accusative.'],
      ['pp', 'c', 'To jest Tomek. Znasz ___?', '(on)', 'This is Tomek. Do you know him?', 'go', 'on|niego|ją', 'After a verb "him" is the short go.'],
      ['pp', 'c', 'To jest Ania. Znasz ___?', '(ona)', 'This is Ania. Do you know her?', 'ją', 'ona|nią|go', 'After a verb "her" is ją.'],
      ['pp', 'c', 'Kocham ___.', '(ty)', 'I love you.', 'cię', 'ty|ciebie|go', 'After a verb the unstressed form is cię. Kocham ciebie is possible only with stress: "it is you I love".'],
      ['pp', 'c', 'Czekam na ___.', '(on)', 'I am waiting for him.', 'niego', 'go|on|nią', 'After a preposition him is niego, with n.'],
      ['pp', 'c', 'Czekam na ___.', '(ona)', 'I am waiting for her.', 'nią', 'ją|ona|niego', 'After a preposition her is nią, with n.'],
      ['pp', 'c', 'Czy oni ___ znają?', '(my)', 'Do they know us?', 'nas', 'my|was|nami', 'Nas is "us".'],
      ['pp', 'c', 'Idziemy przez ___.', '(park)', 'We are walking through the park.', 'park', 'parka|parkiem|parku', 'Przez takes the accusative. A park is a thing, so it does not change.'],
      ['pp', 'e', 'W ___ nie pracuję.', '(sobota)', 'I do not work on Saturday.', 'sobotę', 'sobota|sobotą|soboty', 'W with a day of the week takes the accusative.'],
      ['fe', 'c', 'Ania zna ___ mamę.', '(moja)', 'Ania knows my mum.', 'moją', 'moja|moje|moję', 'The word before the noun takes -ą, the noun -ę.'],
      ['fe', 'c', 'Czytasz ___ książkę?', '(ta)', 'Are you reading this book?', 'tę', 'ta|to|ten', 'Ta becomes tę. Tą is common in speech.'],
      ['ma', 'c', 'Znasz ___ brata?', '(mój)', 'Do you know my brother?', 'mojego', 'mój|moją|moje', 'Before a man in the accusative: -ego.'],
      ['ma', 'c', 'Tomek kocha ___.', '(Ania)', 'Tomek loves Ania.', 'Anię', 'Ania|Anią|Ani', 'Names take the endings too.'],
      ['ma', 'c', 'Ania kocha ___.', '(Tomek)', 'Ania loves Tomek.', 'Tomka', 'Tomek|Tomkiem|Tomeka', 'A man takes -a, and the e drops out: Tomek, Tomka.'],
    ],
    more: () => L.map(([v, a, w, en, l], n) => { const x = F.phrase(a, w, 'acc'), g = F.gender(w), o = new Set([F.phrase(a, w, 'nom'), F.phrase(a, w, 'ins'), F.phrase(a, w, 'gen'), a ? F.adj(a, g, 'nom') + ' ' + F.noun(w, 'acc') : F.noun(w, 'loc'), a && g !== 'f' ? F.adj(a, g, 'gen') + ' ' + w : '']); o.delete(x); o.delete(''); return { id: 'ac:' + n, type: 'mk', lvl: l || 'c', grp: G[g], prompt: v + ' ___.  (' + (a ? F.phrase(a, w, 'nom') : w) + ')', gloss: en, answers: [x], wrong: [...o], explain: why(a, w), say: v + ' ' + x + '.' }; }),
    tables: () => [{ id: 'ac', label: 'Nominative and accusative', rows: [['dobry', 'kawa'], ['mój', 'siostra'], ['ten', 'książka'], ['nowy', 'dom'], ['mały', 'dziecko'], ['duży', 'pies'], ['dobry', 'lekarz'], ['mój', 'brat'], ['miły', 'kolega']].map(([a, w]) => ({ label: F.phrase(a, w, 'nom'), cells: [['nom', 'nominative'], ['acc', 'accusative']].map(([c, t]) => ({ id: 't:ac:' + w + ':' + c, label: t, value: F.phrase(a, w, c) })) })) }],
    models: [
      ['Mam {siostrę} i {brata}.', 'I have a sister and a brother.', "Both are direct objects of mam. The feminine siostra changes -a to -ę. Brat is masculine and alive, so it adds -a."],
      ['Poproszę {kawę} i {sernik}.', 'A coffee and a cheesecake, please.', "Both are direct objects. The feminine kawa becomes kawę. Sernik is masculine but not alive, so it does not change."],
      ['Czytam {ciekawą książkę}.', 'I am reading an interesting book.', "Książka is feminine. As a direct object the noun ends in -ę, and its adjective in -ą."],
      ['Mój brat ma {dużego psa}.', 'My brother has a big dog.', "Pies is masculine and alive, so the noun adds -a and its adjective ends in -ego. Pies also loses its vowel: psa."],
      ['Mamy {nowy dom}.', 'We have a new house.', "Dom is masculine but not alive, so neither the noun nor its adjective changes."],
      ['Znasz {Anię}? Bardzo {ją} lubię.', 'Do you know Ania? I like her very much.', "Lubię takes a direct object. \"Her\" as a direct object is ją."],
      ['Czekam {na autobus}.', 'I am waiting for the bus.', 'Czekać na: "to wait for".'],
      ['{Tę kobietę} znam, a {tego mężczyznę} nie.', 'I know this woman, but not this man.', 'The object can come first, because the endings show its job. Mężczyznę has a feminine ending and the masculine tego.'],
    ],
    reading: { title: 'what we like', lines: [
      ['', 'Mam dużą rodzinę: męża, syna i córkę.', 'I have a large family: a husband, a son and a daughter.'],
      ['', 'Mamy też psa i czarnego kota.', 'We also have a dog and a black cat.'],
      ['', 'Mój mąż lubi muzykę, a ja lubię ciekawe książki.', 'My husband likes music, and I like interesting books.'],
      ['', 'Syn je na śniadanie chleb i ser, a córka je jabłko.', 'Our son eats bread and cheese for breakfast, and our daughter eats an apple.'],
      ['', 'W sobotę kupujemy sernik i pijemy dobrą kawę.', 'On Saturday we buy a cheesecake and drink good coffee.'],
      ['', 'Pies też lubi sernik!', 'The dog likes cheesecake too!']],
    questions: [
      ['Which animals do they have?', 'A dog and a black cat', ['A black dog and a cat', 'Two dogs', 'Only a cat'], 'Psa i czarnego kota: the accusative of pies and czarny kot.'],
      ['Who likes music?', 'Her husband', ['She does', 'Her son', 'Her daughter'], 'Mój mąż lubi muzykę.'],
      ['When do they drink good coffee?', 'On Saturday', ['Every morning', 'In the evening', 'At breakfast'], 'W sobotę: w with a day takes the accusative.']] },
    writing: [
      ['I have a brother and a sister.', ['Mam brata i siostrę.', 'Mam siostrę i brata.', 'Ja mam brata i siostrę.'], 'Brat is a man, so brata.'],
      ['A coffee and a water, please.', ['Poproszę kawę i wodę.', 'Kawę i wodę, proszę.', 'Kawę i wodę poproszę.', 'Proszę kawę i wodę.', 'Kawę i wodę, poproszę.'], ''],
      ['I like green tea.', ['Lubię zieloną herbatę.', 'Ja lubię zieloną herbatę.'], ''],
      ['Do you know my husband? (to a friend)', ['Czy znasz mojego męża?', 'Znasz mojego męża?'], 'Mąż, męża: ą changes to ę.'],
      ['We have a small flat.', ['Mamy małe mieszkanie.', 'My mamy małe mieszkanie.'], 'Neuter, so no change.'],
      ['I am waiting for the bus.', ['Czekam na autobus.', 'Ja czekam na autobus.'], ''],
      ['I can see a big black dog.', ['Widzę dużego czarnego psa.', 'Widzę dużego, czarnego psa.', 'Widzę wielkiego czarnego psa.'], 'Both adjectives take -ego.'],
    ],
    understand: [
      ['What does the accusative mark?', 'The direct object', ['The subject', 'The owner', 'The place'], 'Widzę dom: what I see is the object.'],
      ['Which masculine nouns change in the accusative?', 'Those for people and animals', ['All of them', 'Only long ones', 'None of them'], 'Widzę brata, widzę psa, but widzę dom.'],
      ['Which is right?', 'Mam dobrą książkę', ['Mam dobrę książką', 'Mam dobra książka', 'Mam dobrą książką'], 'Adjective in -ą, noun in -ę.'],
      ['Tomka kocha Ania. Who loves whom?', 'Ania loves Tomek', ['Tomek loves Ania', 'It could be either', 'They love each other'], 'Tomka is the accusative, so Tomek is the one who is loved. The order does not decide.'],
      ['Which is "I am waiting for him"?', 'Czekam na niego', ['Czekam na go', 'Czekam go', 'Czekam na on'], 'After a preposition the pronoun begins with n.'],
    ],
  };
})();
