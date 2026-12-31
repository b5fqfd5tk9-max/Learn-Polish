/* The present tense. */
(function () {
  const V = { am: ['czytać', 'mieszkać', 'znać', 'mieć', 'grać', 'oglądać', 'czekać', 'kochać', 'pytać:e', 'rozumieć', 'umieć:e'], is: ['mówić', 'robić', 'lubić', 'uczyć się', 'myśleć', 'widzieć', 'musieć', 'płacić', 'spać', 'kończyć:e', 'tańczyć:e'], es: ['pisać', 'pić', 'pracować', 'kupować', 'gotować', 'podróżować:e', 'studiować', 'żyć:e', 'interesować się:e'], ir: ['chcieć', 'móc', 'jeść', 'wiedzieć', 'iść', 'jechać'] };
  const EN = { czytać: 'read', mieszkać: 'live', znać: 'know (a person, a place)', mieć: 'have', grać: 'play', oglądać: 'watch', czekać: 'wait', kochać: 'love', pytać: 'ask', rozumieć: 'understand', umieć: 'know how to', mówić: 'speak', robić: 'do, make', lubić: 'like', 'uczyć się': 'learn', myśleć: 'think', widzieć: 'see', musieć: 'have to', płacić: 'pay', spać: 'sleep', kończyć: 'finish', tańczyć: 'dance', pisać: 'write', pić: 'drink', pracować: 'work', kupować: 'buy', gotować: 'cook', podróżować: 'travel', studiować: 'study', żyć: 'live, be alive', 'interesować się': 'be interested', chcieć: 'want', móc: 'be able, can', jeść: 'eat', wiedzieć: 'know (a fact)', iść: 'go, on foot', jechać: 'go, by vehicle' };
  const WHO = ['ja', 'ty', 'on / ona', 'my', 'wy', 'oni / one'], F = Forms, clean = v => v.replace(':e', '');
  const six = v => [0, 1, 2, 3, 4, 5].map(p => F.verb(v, p));
  TOPICS.present = {
    title: 'The present tense',
    desc: 'The three patterns of the present, from <i lang="pl">czytam</i> and <i lang="pl">mówię</i> to <i lang="pl">piszę</i>, and the most useful irregular verbs.',
    latin: pl('<strong>Latin comparison.</strong> The endings show the person, as in Latin, and several are related: *-m* (*czytam*, like *sum*), *-my* (*czytamy*, like *-mus*), *-cie* (*czytacie*, like *-tis*). And as in Latin, one present does the work of three English ones: *czytam*, like *lego*, is "I read", "I am reading" and "I do read".'),
    sections: [
      { h: 'One present, three patterns', html: pl(`<p>Polish has one present tense: *czytam* is "I read" and "I am reading". The ending shows the person, so the pronoun is usually left out. There are three patterns, named after the first and second persons singular:</p>`) + nt(['', 'czytać', 'mówić', 'pisać'], WHO.map((w, p) => ['*' + w.replace(' / ', ', ') + '*', '*' + six('czytać')[p] + '*', '*' + six('mówić')[p] + '*', '*' + six('pisać')[p] + '*'])) + pl(`<p>Some things are the same in every pattern: "you" ends in *-sz*, "we" in *-my*, "you" (plural) in *-cie*, and "they" in *-ą*. *Pan* and *pani* take the third person singular, the form of "he" and "she", *państwo* that of "they".</p>`) },
      { h: 'Czytam, czytasz', html: pl(`<p>Most verbs in *-ać* take away *-ć* and add *-m, -sz, nothing, -my, -cie, -ją*: *mieszkać, znać, grać, oglądać, czekać, kochać, pytać*. *Mieć* (to have) follows them: *mam, masz, ma, mamy, macie, mają*.</p><p>A few verbs do the same with *e*: *rozumieć* (to understand) has *rozumiem, rozumiesz, rozumie, rozumiemy, rozumiecie, rozumieją*, and so has *umieć* (to know how to).</p>`) },
      { h: 'Mówię, mówisz', html: pl(`<p>Most verbs in *-ić* and *-yć* have *-ę* in the first person singular and *i* or *y* in the other persons: *mówię, mówisz, mówi, mówimy, mówicie, mówią*.</p><ul>
<li>After *cz, sz, ż, rz* the vowel is *y*: *uczę się, uczysz się*.</li>
<li>The consonant can change in "I" and "they": *widzieć* (to see) has *widzę, widzisz, widzą*; *płacić* (to pay) *płacę, płacisz, płacą*; *musieć* (to have to) *muszę, musisz, muszą*; *myśleć* (to think) *myślę, myślisz, myślą*; *spać* (to sleep) *śpię, śpisz, śpią*.</li>
<li>*Się* belongs to the verb and never changes: *uczę się, uczysz się* (I learn, you learn). It does not have to follow the verb directly: *Dużo się uczę*.</li></ul>`) },
      { h: 'Piszę, piszesz', html: pl(`<p>These verbs have *-ę* in the first person singular and *e* in the other persons. The stem often differs from the infinitive, so learn the first two forms together:</p><ul>
<li>*pisać*: *piszę, piszesz, pisze, piszemy, piszecie, piszą*.</li>
<li>*pić* (to drink) and *żyć* (to live) put in a *j*: *piję, pijesz; żyję, żyjesz*.</li>
<li>All verbs in *-ować* change *-owa-* to *-uj-*: *pracować* gives *pracuję, pracujesz, pracuje*. This is the pattern of nearly every new verb in the language.</li></ul>`) },
      { h: 'Irregular verbs', html: nt(['', 'chcieć', 'móc', 'jeść', 'wiedzieć'], WHO.map((w, p) => ['*' + w.replace(' / ', ', ') + '*', ...['chcieć', 'móc', 'jeść', 'wiedzieć'].map(v => '*' + six(v)[p] + '*')])) + nt(['', 'iść', 'jechać'], WHO.map((w, p) => ['*' + w.replace(' / ', ', ') + '*', ...['iść', 'jechać'].map(v => '*' + six(v)[p] + '*')])) + pl(`<ul>
<li>*Chcę, mogę* and *muszę* are followed by an infinitive: *Chcę spać* (I want to sleep), *Czy mogę płacić kartą?*</li>
<li>*Wiedzieć* is to know a fact, *znać* to know a person, a place or a language: *Wiem, gdzie jest hotel. Znam Anię.*</li>
<li>*Iść* is to go on foot, *jechać* to go by vehicle. There is more about them in Stage 2.</li></ul>`) },
    ],
    groups: { am: 'Czytam, czytasz', is: 'Mówię, mówisz', es: 'Piszę, piszesz', ir: 'Irregular verbs' },
    lines: [
      ['am', 'c', '___ książkę.', '(ja, czytać)', 'I am reading a book.', 'czytam', 'czytasz|czyta|czytać', 'Verbs in -ać: -m in the first person singular.'],
      ['am', 'c', 'Gdzie ___?', '(ty, mieszkać)', 'Where do you live?', 'mieszkasz', 'mieszkam|mieszka|mieszkacie', '"You" ends in -sz.'],
      ['am', 'c', 'Ania ___ brata i siostrę.', '(mieć)', 'Ania has a brother and a sister.', 'ma', 'mam|mają|masz', 'Mieć goes like czytać: on, ona ma.'],
      ['am', 'c', 'Nie ___.', '(ja, rozumieć)', 'I do not understand.', 'rozumiem', 'rozumiesz|rozumie|rozumieję', 'Rozumieć keeps e and adds -m.'],
      ['am', 'c', 'Dzieci ___ film.', '(oglądać)', 'The children are watching a film.', 'oglądają', 'ogląda|oglądamy|oglądacie', 'Dzieci is plural: "they" ends in -ją.'],
      ['am', 'c', 'Czy ___ Tomka?', '(wy, znać)', 'Do you know Tomek? (to several friends)', 'znacie', 'znasz|znają|znamy', 'The second person plural ends in -cie.'],
      ['is', 'c', '___ po polsku.', '(ja, mówić)', 'I speak Polish.', 'mówię', 'mówisz|mówi|mówią', 'Verbs in -ić: -ię in the first person singular.'],
      ['is', 'c', 'Co ___ dzisiaj?', '(ty, robić)', 'What are you doing today?', 'robisz', 'robię|robi|robicie', '"You" ends in -isz.'],
      ['is', 'c', 'Tomek ___ kawę.', '(lubić)', 'Tomek likes coffee.', 'lubi', 'lubię|lubisz|lubią', '"He" and "she" end in -i.'],
      ['is', 'c', '___ się razem.', '(my, uczyć się)', 'We learn together.', 'uczymy', 'uczycie|uczą|uczę', 'After cz the vowel is y: uczymy się.'],
      ['is', 'c', '___ dużo pracować.', '(ja, musieć)', 'I have to work a lot.', 'muszę', 'musię|musisz|musi', 'The s changes to sz in "I" and "they": muszę, muszą.'],
      ['is', 'c', 'Dzieci już ___.', '(spać)', 'The children are already asleep.', 'śpią', 'śpi|spają|śpimy', 'Spać is irregular in its stem: śpię, śpisz, śpią.'],
      ['es', 'c', '___ list.', '(ja, pisać)', 'I am writing a letter.', 'piszę', 'pisam|pisze|piszesz', 'The s of pisać changes to sz in every form.'],
      ['es', 'c', 'Gdzie ___?', '(ty, pracować)', 'Where do you work?', 'pracujesz', 'pracowasz|pracuje|pracuję', 'In verbs in -ować, -owa- becomes -uj-.'],
      ['es', 'c', 'Rano ___ kawę.', '(my, pić)', 'We drink coffee in the morning.', 'pijemy', 'pijecie|piją|pimy', 'Pić puts in a j: piję, pijesz, pijemy.'],
      ['es', 'c', 'Mój brat dobrze ___.', '(gotować)', 'My brother cooks well.', 'gotuje', 'gotuję|gotowa|gotują', '-owa- becomes -uj-: on gotuje.'],
      ['es', 'c', 'Oni ___ dom.', '(kupować)', 'They are buying a house.', 'kupują', 'kupuje|kupowają|kupujemy', '"They" ends in -ą: kupują.'],
      ['ir', 'c', '___ spać.', '(ja, chcieć)', 'I want to sleep.', 'chcę', 'chce|chcesz|chcę się', 'Chcę is "I want", chce "he or she wants".'],
      ['ir', 'c', 'Czy ___ czekać?', '(ty, móc)', 'Can you wait?', 'możesz', 'mogę|może|mogisz', 'The g of mogę changes to ż before e: możesz.'],
      ['ir', 'c', 'Co ___ na śniadanie?', '(wy, jeść)', 'What do you eat for breakfast? (to several friends)', 'jecie', 'jesz|jedzą|jemy', 'Jeść: jem, jesz, je, jemy, jecie, jedzą.'],
      ['ir', 'c', 'Nie ___, gdzie jest hotel.', '(ja, wiedzieć)', 'I do not know where the hotel is.', 'wiem', 'wie|znam|wiedzę', 'Wiedzieć is for facts, znać for people and places.'],
      ['ir', 'c', 'Oni już ___.', '(wiedzieć)', 'They already know.', 'wiedzą', 'wie|wiemy|wieją', '"They" is the irregular form: wiedzą.'],
      ['ir', 'c', 'Ania ___ autobusem.', '(jechać)', 'Ania is going by bus.', 'jedzie', 'jadę|jadą|idzie', 'Jechać is to go by vehicle: jadę, jedziesz, jedzie.'],
      ['ir', 'c', 'Dokąd ___?', '(ty, iść)', 'Where are you going? (on foot)', 'idziesz', 'idę|idzie|jedziesz', 'Iść is to go on foot: idę, idziesz.'],
    ],
    more: () => Object.keys(V).flatMap(g => V[g].flatMap(x => { const v = clean(x), f = six(v); return WHO.map((w, p) => ({ id: 'v:' + v + ':' + p, type: 'mk', lvl: x.endsWith(':e') ? 'e' : 'c', grp: g, prompt: w + ' + ' + v, gloss: EN[v], answers: [f[p]], wrong: [...new Set(f.filter(y => y !== f[p]))], explain: f.map((y, i) => y.replace(' się', '')).join(', ') + (v.endsWith(' się') ? ', all with się.' : '.'), say: f[p] })); })),
    tables: () => Object.keys(V).map(g => ({ id: g, label: { am: 'Czytam', is: 'Mówię', es: 'Piszę', ir: 'Irregular' }[g], rows: V[g].map(x => { const v = clean(x); return { label: v + ', to ' + EN[v], cells: WHO.map((w, p) => ({ id: 't:' + v + ':' + p, label: w, value: F.verb(v, p) })) }; }) })),
    models: [
      ['{Czytam} polską książkę.', 'I am reading a Polish book.', 'One present for "I read" and "I am reading".'],
      ['Gdzie {pani mieszka}?', 'Where do you live? (formal, to a woman)', 'Pani takes the third person singular.'],
      ['{Mówię} trochę po polsku.', 'I speak a little Polish.', 'Po polsku is "in Polish". Verbs of speaking take it, not the name of the language.'],
      ['{Uczymy się} razem.', 'We learn together.', 'Się belongs to the verb and never changes.'],
      ['Czy {pracujesz} dzisiaj?', 'Are you working today?', 'Pracować, pracuję: -owa- becomes -uj-.'],
      ['Rano {piję} kawę i {jem} chleb.', 'In the morning I drink coffee and eat bread.', 'Pić puts in a j. Jeść is irregular.'],
      ['Nie {rozumiem}. Czy {może} pan mówić wolno?', 'I do not understand. Can you speak slowly? (to a man)', 'Może is followed by the infinitive.'],
      ['Dzieci {chcą} spać.', 'The children want to sleep.', 'Chcą is "they want".'],
    ],
    reading: { title: 'an ordinary day', lines: [
      ['', 'Mieszkam w Warszawie i pracuję w kawiarni.', 'I live in Warsaw and work in a café.'],
      ['', 'Rano jem śniadanie i piję herbatę.', 'In the morning I eat breakfast and drink tea.'],
      ['', 'Mój mąż pije kawę i czyta gazetę.', 'My husband drinks coffee and reads the newspaper.'],
      ['', 'Wieczorem gotujemy razem.', 'In the evening we cook together.'],
      ['', 'Czasem oglądamy film, a czasem uczę się angielskiego.', 'Sometimes we watch a film, and sometimes I learn English.'],
      ['', 'W nocy dobrze śpimy, bo jesteśmy zmęczeni.', 'At night we sleep well, because we are tired.']],
    questions: [
      ['Who reads the newspaper?', 'Her husband', ['She does', 'They both do', 'Nobody'], 'Mój mąż czyta gazetę.'],
      ['What do they do together in the evening?', 'They cook', ['They work', 'They read', 'They drink tea'], 'Wieczorem gotujemy razem: the ending -my is "we".'],
      ['What is she learning?', 'English', ['Polish', 'To cook', 'To play the guitar'], 'Uczę się angielskiego: uczyć się takes the genitive.']] },
    writing: [
      ['I live in Warsaw.', ['Mieszkam w Warszawie.', 'Ja mieszkam w Warszawie.'], 'Mieszkać is to live somewhere; żyć is to be alive.'],
      ['Do you speak Polish? (to a friend)', ['Czy mówisz po polsku?', 'Mówisz po polsku?'], ''],
      ['I do not understand.', ['Nie rozumiem.', 'Ja nie rozumiem.'], ''],
      ['We are learning together.', ['Uczymy się razem.', 'Razem się uczymy.', 'My uczymy się razem.'], 'Się can stand before the verb if another word comes first.'],
      ['My sister works in a café.', ['Moja siostra pracuje w kawiarni.'], ''],
      ['I want to sleep.', ['Chcę spać.', 'Ja chcę spać.'], ''],
      ['They have to work today.', ['Muszą dzisiaj pracować.', 'Muszą dziś pracować.', 'Oni muszą dzisiaj pracować.', 'Dzisiaj muszą pracować.', 'One muszą dzisiaj pracować.', 'Muszą pracować dzisiaj.'], 'Musieć is followed by the infinitive.'],
    ],
    understand: [
      ['How does Polish tell "I read" from "I am reading"?', 'It does not: czytam is both', ['With jestem', 'With się', 'With a different ending'], 'Never use jestem to build a present: "jestem czytam" is not Polish.'],
      ['Which ending means "we"?', '-my', ['-cie', '-sz', '-ą'], 'Czytamy, mówimy, piszemy.'],
      ['What happens to verbs in -ować?', '-owa- becomes -uj- in the present', ['They take -am', 'They do not change', 'They lose their endings'], 'Pracować, pracuję, pracujesz.'],
      ['"I know Warsaw." Which verb?', 'znać: Znam Warszawę', ['wiedzieć: Wiem Warszawę', 'umieć: Umiem Warszawę', 'mieć: Mam Warszawę'], 'Znać is for people, places and languages; wiedzieć for facts; umieć for skills.'],
      ['Which form goes with państwo?', 'mówią', ['mówicie', 'mówi', 'mówisz'], 'Państwo takes the verb of "they".'],
      ['You are going by train. Which verb is it?', 'jechać', ['iść', 'wiedzieć', 'mówić'], 'Jechać is to go by vehicle, iść to go on foot.'],
    ],
  };
})();
