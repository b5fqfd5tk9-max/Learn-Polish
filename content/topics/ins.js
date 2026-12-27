/* The instrumental. */
(function () {
  const F = Forms;
  const BE = [['Jestem', '', 'student', 'I am a student. (a man)'], ['Jestem', '', 'studentka', 'I am a student. (a woman)'], ['Mój brat jest', '', 'lekarz', 'My brother is a doctor.'], ['Moja siostra jest', '', 'lekarka', 'My sister is a doctor.'], ['On jest', '', 'Polak', 'He is Polish.'], ['Ona jest', '', 'Polka', 'She is Polish.'], ['Jestem', '', 'Anglik', 'I am English. (a man)'], ['Jestem', '', 'Angielka', 'I am English. (a woman)'], ['Ania jest', 'dobry', 'nauczycielka', 'Ania is a good teacher.'], ['Tomek jest', 'dobry', 'nauczyciel', 'Tomek is a good teacher.'], ['Pan Nowak jest', '', 'kelner', 'Mr Nowak is a waiter.'], ['Tomek jest', 'mój', 'kolega', 'Tomek is my friend.'], ['Warszawa jest', 'duży', 'miasto', 'Warsaw is a large city.'], ['Kraków jest', 'stary', 'miasto', 'Krakow is an old city.'], ['Mój dziadek jest', '', 'inżynier', 'My grandfather is an engineer.', 'e'], ['Paweł jest', 'dobry', 'kucharz', 'Paweł is a good cook.', 'e'], ['Ona jest', 'młody', 'kobieta', 'She is a young woman.', 'e'], ['Marek jest', '', 'muzyk', 'Marek is a musician.', 'e']];
  const WITH = [['Piję kawę z', '', 'mleko', 'I drink coffee with milk.'], ['Poproszę herbatę z', '', 'cytryna', 'A tea with lemon, please.'], ['Mieszkam z', '', 'mama', 'I live with my mum.'], ['Mieszkam z', '', 'brat', 'I live with my brother.'], ['Jem chleb z', '', 'masło', 'I am eating bread with butter.'], ['Jem bułkę z', '', 'ser', 'I am eating a roll with cheese.'], ['Rozmawiam z', 'mój', 'siostra', 'I am talking to my sister.'], ['Idę do parku z', 'duży', 'pies', 'I am going to the park with a big dog.'], ['Pracuję z', 'miły', 'kobieta', 'I work with a pleasant woman.'], ['Oglądam film z', '', 'syn', 'I am watching a film with my son.'], ['Piję kawę z', '', 'cukier', 'I drink coffee with sugar.'], ['Mieszka z', '', 'ojciec', 'He lives with his father.', 'e'], ['Rozmawiam z', '', 'Tomek', 'I am talking to Tomek.'], ['Rozmawiam z', '', 'Ania', 'I am talking to Ania.']];
  const end = (a, w) => { const f = F.noun(w, 'ins'), g = F.gender(w); return (g === 'f' || /a$/.test(w) ? w + ' ends in -a' + (g === 'm1' ? ', though it names a man' : '') + ', so ' + f + '.' : /[kg]o?$/.test(w) ? 'After k or g the ending is -iem: ' + f + '.' : w + ' is ' + F.three(g) + ', so -em: ' + f + '.') + (a ? ' The adjective has ' + (g === 'f' ? '-ą' : '-ym or -im') + ': ' + F.adj(a, g, 'ins') + '.' : '') + ({ pies: ' The ie drops out.', cukier: ' The ie drops out: cukier, cukrem.', ojciec: ' Ojciec loses its ie: ojcem.', Tomek: ' The e drops out.' }[w] || ''); };
  const make = (id, grp, L) => L.map(([v, a, w, en, l], n) => { const g = F.gender(w), x = F.phrase(a, w, 'ins'), o = new Set([F.phrase(a, w, 'nom'), F.phrase(a, w, 'acc'), F.phrase(a, w, 'gen'), a ? F.adj(a, g, 'ins') + ' ' + F.noun(w, 'nom') : F.noun(w, 'loc')]); o.delete(x); return { id: id + ':' + n, type: 'mk', lvl: l || 'c', grp, prompt: v + ' ___.  (' + F.phrase(a, w, 'nom') + ')', gloss: en, answers: [x], wrong: [...o], explain: end(a, w), say: v + ' ' + x + '.' }; });
  TOPICS.ins = {
    title: 'The instrumental',
    desc: 'The case that says what you are, whom you are with and how you travel: <i lang="pl">jestem studentem, z siostrą, autobusem</i>.',
    latin: pl('<strong>Latin comparison.</strong> Much of this is the Latin ablative: of means (*piszę długopisem*, like *stilo scribo*) and of company (*z siostrą*, like *cum sorore*). As in Latin, the bare case is enough for the means, and "with a person" needs the preposition. The surprise is "to be": where Latin says *medicus sum* in the nominative, Polish says *jestem lekarzem* in the instrumental.'),
    sections: [
      { h: 'The endings', html: nt(['', 'Nominative', 'Instrumental'], [['masculine', '*dobry student*', '*dobrym studentem*'], ['after *k* or *g*', '*wysoki Polak*', '*wysokim Polakiem*'], ['neuter', '*zimne mleko*', '*zimnym mlekiem*'], ['feminine', '*dobra lekarka*', '*dobrą lekarką*']]) + pl(`<ul>
<li>Masculine and neuter: *-em* on the noun (*-iem* after *k* and *g*), *-ym* or *-im* on the adjective.</li>
<li>Feminine: *-ą* on both.</li>
<li>Men's words in *-a* take the feminine noun ending and a masculine adjective: *moim kolegą*.</li>
<li>The vowel that drops out in the accusative drops out here too: *pies, psem; Tomek, Tomkiem; ojciec, ojcem*. *Mąż* has *mężem*, *dziecko* has *dzieckiem*.</li></ul>`) },
      { h: 'Saying what you are', html: pl(`<ul>
<li>A noun after *być* goes into the instrumental: *Jestem studentem. Ona jest lekarką. Warszawa jest dużym miastem.*</li>
<li>An adjective on its own stays in the nominative: *Jestem zmęczony. Ona jest wysoka.*</li>
<li>After *to jest* the noun stays in the nominative as well: *To jest mój brat*, but *On jest moim bratem*.</li>
<li>Nationalities are nouns with a man's and a woman's form, and they have a capital letter: *Jestem Anglikiem* (a man), *Jestem Angielką* (a woman). So are most jobs: *nauczyciel, nauczycielka*.</li>
<li>To ask someone's job, use the instrumental of *kto*: *Kim pani jest z zawodu?*</li></ul>`) },
      { h: 'With: z', html: pl(`<p>*Z* with the instrumental is "with": *z siostrą, kawa z mlekiem*. Before some groups of consonants it is *ze*: *ze mną*. (*Z* with the genitive, as in *z Polski*, is "from".)</p>`) + nt(['with me', 'with you', 'with him', 'with her', 'with us', 'with you (plural)', 'with them'].slice(0, 4), [['*ze mną*', '*z tobą*', '*z nim*', '*z nią*']]) + nt(['with us', 'with you (several)', 'with them'], [['*z nami*', '*z wami*', '*z nimi*']]) + pl(`<p>*Rozmawiać z* is "to talk to": *Rozmawiam z Anią*.</p>`) },
      { h: 'By bus, with a pen, in front of', html: pl(`<ul>
<li>The means takes the bare instrumental, without a preposition: *Jadę autobusem* (I am going by bus), *Piszę długopisem* (I write with a pen), *Płacę kartą* (I am paying by card).</li>
<li>Place: *przed domem* (in front of the house), *za szkołą* (behind the school), *nad morzem* (by the sea; *nad* is also "above"), *pod stołem* (under the table), *między bankiem a hotelem* (between the bank and the hotel).</li>
<li>*Interesować się* (to be interested in) takes it too: *Interesuję się muzyką*.</li>
<li>Parts of the day are old instrumentals: *wieczorem* (in the evening), *nocą* (by night).</li></ul>`) },
    ],
    groups: { by: 'What you are', z: 'With', me: 'Means and place' },
    lines: [
      ['by', 'c', 'Jestem ___.', '(zmęczony, a man speaking)', 'I am tired.', 'zmęczony', 'zmęczonym|zmęczona|zmęczone', 'An adjective on its own stays in the nominative.'],
      ['by', 'c', 'To jest mój ___.', '(brat)', 'This is my brother.', 'brat', 'bratem|brata|bracie', 'After to jest the noun stays in the nominative.'],
      ['by', 'c', 'On jest moim ___.', '(brat)', 'He is my brother.', 'bratem', 'brat|brata|bracie', 'After on jest the noun goes into the instrumental.'],
      ['z', 'c', 'Czy mieszkasz z ___?', '(oni)', 'Do you live with them?', 'nimi', 'oni|ich|nami', 'With them: z nimi.'],
      ['z', 'c', 'Chcesz iść ze ___?', '(ja)', 'Do you want to go with me?', 'mną', 'ja|mnie|nią', 'With me: ze mną.'],
      ['z', 'c', 'Chcę rozmawiać z ___.', '(ty)', 'I want to talk to you.', 'tobą', 'ty|cię|wami', 'With you: z tobą.'],
      ['z', 'c', 'To jest Ania. Pracuję z ___.', '(ona)', 'This is Ania. I work with her.', 'nią', 'ona|ją|nim', 'With her: z nią.'],
      ['z', 'c', 'To jest Tomek. Pracuję z ___.', '(on)', 'This is Tomek. I work with him.', 'nim', 'on|go|nią', 'With him: z nim.'],
      ['z', 'c', 'Dzieci mieszkają z ___.', '(my)', 'The children live with us.', 'nami', 'my|nas|wami', 'With us: z nami.'],
      ['me', 'c', 'Jadę ___.', '(autobus)', 'I am going by bus.', 'autobusem', 'autobus|autobusa|autobusie', 'The means of transport stands in the instrumental without a preposition.'],
      ['me', 'c', 'Ania jedzie ___.', '(pociąg)', 'Ania is going by train.', 'pociągiem', 'pociąg|pociągem|pociągu', 'After g the ending is -iem.'],
      ['me', 'c', 'Jedziemy ___.', '(taksówka)', 'We are going by taxi.', 'taksówką', 'taksówka|taksówkę|taksówki', 'Feminine: -ą.'],
      ['me', 'c', 'Piszę ___.', '(długopis)', 'I write with a pen.', 'długopisem', 'długopis|długopisa|długopisie', 'The instrument needs no preposition.'],
      ['me', 'c', 'Płacę ___.', '(karta)', 'I am paying by card.', 'kartą', 'karta|kartę|karty', 'The means of payment: the bare instrumental.'],
      ['me', 'c', 'Samochód jest przed ___.', '(dom)', 'The car is in front of the house.', 'domem', 'dom|domu|doma', 'Przed takes the instrumental.'],
      ['me', 'c', 'Kot śpi pod ___.', '(stół)', 'The cat is asleep under the table.', 'stołem', 'stół|stółem|stole', 'Pod takes the instrumental. The ó changes to o: stół, stołem.'],
      ['me', 'c', 'Park jest za ___.', '(szkoła)', 'The park is behind the school.', 'szkołą', 'szkoła|szkołę|szkoły', 'Za, "behind", takes the instrumental.'],
      ['me', 'c', 'Mieszkamy nad ___.', '(morze)', 'We live by the sea.', 'morzem', 'morze|morza|morzu', 'Nad, "by" water or "above", takes the instrumental.'],
      ['me', 'c', 'Interesuję się ___.', '(muzyka)', 'I am interested in music.', 'muzyką', 'muzyka|muzykę|muzyki', 'Interesować się takes the instrumental.'],
      ['me', 'e', 'Apteka jest między bankiem a ___.', '(hotel)', 'The chemist\'s is between the bank and the hotel.', 'hotelem', 'hotel|hotelu|hotela', 'Both nouns after między are in the instrumental.'],
      ['me', 'e', 'Tomek interesuje się ___.', '(historia)', 'Tomek is interested in history.', 'historią', 'historia|historię|historii', 'Feminine: -ą.'],
    ],
    more: () => [...make('be', 'by', BE), ...make('wi', 'z', WITH)],
    tables: () => [{ id: 'in', label: 'Three cases', rows: [['dobry', 'student'], ['wysoki', 'Polak'], ['mój', 'brat'], ['duży', 'pies'], ['nowy', 'samochód'], ['zimny', 'mleko'], ['duży', 'miasto'], ['dobry', 'lekarka'], ['mój', 'siostra']].map(([a, w]) => ({ label: F.phrase(a, w, 'nom'), cells: [['nom', 'nominative'], ['acc', 'accusative'], ['ins', 'instrumental']].map(([c, t]) => ({ id: 't:in:' + w + ':' + c, label: t, value: F.phrase(a, w, c) })) })) }],
    models: [
      ['Jestem {<studentem|studentką>}.', 'I am a student.', 'A man says studentem, a woman studentką.'],
      ['Moja żona jest {lekarką}.', 'My wife is a doctor.', 'A noun after jest: the instrumental.'],
      ['Poproszę kawę {z mlekiem}.', 'A coffee with milk, please.', 'After k the ending is -iem.'],
      ['Mieszkam {z siostrą}.', 'I live with my sister.', 'Z with the instrumental is "with".'],
      ['Jadę do pracy {rowerem}.', 'I go to work by bicycle.', 'The means of transport needs no preposition.'],
      ['Czy chcesz iść {ze mną}?', 'Do you want to go with me?', 'Ze, not z, before mną.'],
      ['Hotel jest {za dworcem}.', 'The hotel is behind the station.', 'Dworzec, dworcem: the e drops out and rz becomes r.'],
      ['Interesuję się {polską muzyką}.', 'I am interested in Polish music.', 'Interesować się takes the instrumental.'],
    ],
    reading: { title: 'three friends', lines: [
      ['', 'Marek jest muzykiem. Mieszka nad morzem z żoną i synem.', 'Marek is a musician. He lives by the sea with his wife and son.'],
      ['', 'Ewa jest lekarką. Jest bardzo dobrą lekarką!', 'Ewa is a doctor. She is a very good doctor!'],
      ['', 'Ewa jedzie do pracy tramwajem i czyta gazetę.', 'Ewa goes to work by tram and reads the newspaper.'],
      ['', 'Paweł jest kucharzem. Jego restauracja jest za kościołem.', 'Paweł is a cook. His restaurant is behind the church.'],
      ['', 'Paweł interesuje się historią i dużo czyta.', 'Paweł is interested in history and reads a lot.'],
      ['', 'W sobotę Marek i Ewa jedzą z nim obiad.', 'On Saturday Marek and Ewa have dinner with him.']],
    questions: [
      ['Where does Marek live?', 'By the sea', ['Behind the church', 'With Ewa', 'In the mountains'], 'Nad morzem: nad with the instrumental.'],
      ['How does Ewa get to work?', 'By tram', ['By bus', 'On foot', 'By car'], 'Tramwajem: the bare instrumental.'],
      ['What is Paweł\'s job?', 'He is a cook', ['He is a musician', 'He is a doctor', 'He is a historian'], 'Paweł jest kucharzem.']] },
    writing: [
      ['My brother is a doctor.', ['Mój brat jest lekarzem.'], ''],
      ['A tea with lemon, please.', ['Poproszę herbatę z cytryną.', 'Herbatę z cytryną, proszę.', 'Herbatę z cytryną poproszę.', 'Proszę herbatę z cytryną.', 'Herbatę z cytryną, poproszę.'], 'Herbatę is accusative, cytryną instrumental.'],
      ['I live with my sister.', ['Mieszkam z siostrą.', 'Mieszkam z moją siostrą.', 'Ja mieszkam z siostrą.', 'Mieszkam ze swoją siostrą.'], '"My" is usually left out when it is clear.'],
      ['We are going by train.', ['Jedziemy pociągiem.', 'My jedziemy pociągiem.'], ''],
      ['I am interested in history.', ['Interesuję się historią.', 'Ja interesuję się historią.'], ''],
      ['The car is in front of the house.', ['Samochód jest przed domem.', 'Samochód stoi przed domem.', 'Auto jest przed domem.'], 'Stoi, "stands", is often used for cars.'],
      ['Do you want to go with me? (on foot, to a friend)', ['Czy chcesz iść ze mną?', 'Chcesz iść ze mną?', 'Chcesz ze mną iść?', 'Czy chcesz ze mną iść?'], ''],
    ],
    understand: [
      ['Which is right for a woman?', 'Jestem studentką', ['Jestem studentka', 'Jestem studentkę', 'Jestem studentem'], 'After być a noun goes into the instrumental.'],
      ['Why is it "Jestem zmęczony" and not "zmęczonym"?', 'An adjective on its own stays in the nominative', ['Zmęczony is a noun', 'Zmęczony never changes', 'It is an exception'], 'Compare Latin fessus sum.'],
      ['How do you say "by bus"?', 'autobusem', ['z autobusem', 'na autobus', 'przez autobus'], 'The means needs no preposition. Z autobusem would be "together with a bus".'],
      ['Z Polski and z siostrą: what is the difference?', 'Z with the genitive is "from", with the instrumental "with"', ['There is none', 'The first is an error', 'Z is "with" both times'], 'The case that follows decides the meaning.'],
      ['Which ending does Polak take?', '-iem: Polakiem', ['-em: Polakem', '-ą: Polaką', '-a: Polaka'], 'After k and g, -em is written -iem.'],
    ],
  };
})();
