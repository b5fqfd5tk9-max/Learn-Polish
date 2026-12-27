/* Być and the pronouns. */
TOPICS.byc = {
  title: 'Być: I am, you are',
  desc: 'The verb <i lang="pl">być</i> (to be), the pronouns, questions and negatives, and the polite <i lang="pl">pan</i> and <i lang="pl">pani</i>.',
  latin: pl('<strong>Latin comparison.</strong> *Jest* and *są* are cousins of *est* and *sunt*, and as in Latin the ending already shows the person, so the pronoun is usually left out: *jestem* is *sum*. *Czy* works like *-ne* or *num*: it turns a statement into a question without changing the order. And like Latin, Polish has no articles: *dom* is "a house" or "the house".'),
  sections: [
    { h: 'Być, to be', html: nt(['Person', 'Form', 'Meaning'], [['*ja*', '*jestem*', 'I am'], ['*ty*', '*jesteś*', 'you are (one person, informal)'], ['*on, ona, ono*', '*jest*', 'he, she, it is'], ['*my*', '*jesteśmy*', 'we are'], ['*wy*', '*jesteście*', 'you are (several people, informal)'], ['*oni, one*', '*są*', 'they are']]) + pl(`<ul>
<li>The ending shows the person, so *ja, ty, my, wy* are normally left out: *Jestem w domu* (I am at home). Use them for contrast: *Ja jestem z Anglii, a on jest z Polski*.</li>
<li>*Oni* is "they" for any group with a man in it. *One* is "they" for all other groups: women, children, animals, things.</li>
<li>Adjectives after *być* agree with the person: a man says *jestem zmęczony* (I am tired), a woman *jestem zmęczona*.</li></ul>`) },
    { h: 'This is... and questions', html: pl(`<ul>
<li>*To jest* is "this is" or "it is", and *to są* is "these are": *To jest kawa. To są moje dzieci.* *To* never changes here, whatever the gender of the noun.</li>
<li>In speech *jest* is often dropped after *to*: *To mój brat* (This is my brother).</li>
<li>There are no articles: *To jest dom* is "This is a house" or "This is the house".</li>
<li>A yes or no question begins with *czy*, and the order stays the same: *Czy to jest kawa?* (Is this coffee?). In speech the voice alone is enough: *To jest kawa?*</li>
<li>Question words come first: *kto* (who), *co* (what), *gdzie* (where), *skąd* (where from), *kiedy* (when), *jak* (how).</li></ul>`) },
    { h: 'Not: nie', html: pl(`<p>*Nie* means both "no" and "not". For "not" it stands directly before the verb: *Nie jestem głodny* (I am not hungry). *Nie, to nie jest herbata* (No, this is not tea).</p>`) },
    { h: 'Pan and pani: the polite you', html: pl(`<ul>
<li>To an adult you do not know well, use *pan* to a man and *pani* to a woman, with the verb of "he" or "she": *Skąd pan jest?* (Where are you from?), *Czy pani jest zmęczona?*</li>
<li>To a man and a woman, or a mixed group, use *państwo* with the verb of "they": *Czy państwo są z Anglii?*</li>
<li>With a surname the same words mean Mr and Mrs or Ms: *pan Nowak, pani Nowak*. In the middle of a sentence they have a small letter.</li>
<li>*Ty* is for friends, family, children and, more and more, people of your own age.</li></ul>
<p>"From Poland" is *z Polski* and "in Warsaw" is *w Warszawie*. The endings belong to cases that come in Stage 2, so for now learn these as whole phrases: *z Anglii, ze Szkocji, z Londynu, w Londynie, w Polsce, w domu*.</p>`) },
  ],
  groups: { pr: 'The forms', qn: 'Questions and negatives', pa: 'Polite forms' },
  lines: [
    ['pr', 'c', '___ z Anglii.', '(ja, być)', 'I am from England.', 'jestem', 'jesteś|jest|są', 'Ja takes jestem. The pronoun can be left out, because the ending -em shows the person.'],
    ['pr', 'c', '___ z Krakowa?', '(ty, być)', 'Are you from Krakow? (to a friend)', 'jesteś', 'jestem|jest|jesteście', 'Ty takes jesteś.'],
    ['pr', 'c', 'Ania ___ w domu.', '(być)', 'Ania is at home.', 'jest', 'są|jestem|jesteś', 'A single person takes jest.'],
    ['pr', 'c', '___ w kawiarni.', '(my, być)', 'We are in a café.', 'jesteśmy', 'jesteście|są|jestem', 'My takes jesteśmy.'],
    ['pr', 'c', 'Skąd ___?', '(wy, być)', 'Where are you from? (to several friends)', 'jesteście', 'jesteśmy|są|jesteś', 'Wy takes jesteście.'],
    ['pr', 'c', 'Ania i Tomek ___ w Warszawie.', '(być)', 'Ania and Tomek are in Warsaw.', 'są', 'jest|jesteście|jesteśmy', 'Two people take są, "they are".'],
    ['pr', 'c', 'Gdzie ___ mój telefon?', '(być)', 'Where is my phone?', 'jest', 'są|jesteś|jestem', 'One thing takes jest.'],
    ['pr', 'c', 'Gdzie ___ moje klucze?', '(być)', 'Where are my keys?', 'są', 'jest|jesteście|jesteśmy', 'Klucze is plural, so są.'],
    ['pr', 'c', '___ jest z Londynu.', '(a woman)', 'She is from London.', 'ona', 'on|ono|one', 'Ona is "she".'],
    ['pr', 'c', 'Ania i Tomek? ___ są w domu.', '', 'Ania and Tomek? They are at home.', 'oni', 'one|ona|wy', 'There is a man in the group, so oni.'],
    ['pr', 'c', 'Ania i Ewa? ___ są w kawiarni.', '', 'Ania and Ewa? They are in a café.', 'one', 'oni|ona|ono', 'There is no man in the group, so one.'],
    ['pr', 'c', 'Ja jestem z Anglii, a ___ jest z Polski.', '(a man)', 'I am from England, and he is from Poland.', 'on', 'ona|ono|oni', 'On is "he". The pronouns are used here because the two people are contrasted.'],
    ['qn', 'c', '___ to jest kawa?', '', 'Is this coffee?', 'czy', 'co|kto|gdzie', 'Czy begins a question that can be answered with yes or no.'],
    ['qn', 'c', '___ to jest? To jest zupa.', '', 'What is this? This is soup.', 'co', 'kto|czy|gdzie', 'Co asks about things, kto about people.'],
    ['qn', 'c', '___ to jest? To jest Tomek.', '', 'Who is this? This is Tomek.', 'kto', 'co|czy|skąd', 'Kto asks about people, co about things.'],
    ['qn', 'c', 'To ___ jest trudne.', '', 'It is not difficult.', 'nie', 'nic|czy|no', 'Nie stands directly before the verb.'],
    ['qn', 'c', '___ nie jest herbata.', '', 'This is not tea.', 'to', 'ta|ten|ona', 'To jest and to nie jest keep to, whatever the gender of the noun: herbata is feminine.'],
    ['qn', 'c', 'To ___ moje dzieci.', '(być)', 'These are my children.', 'są', 'jest|jesteśmy|jesteście', 'Several people or things take to są.'],
    ['qn', 'c', '___ jest dworzec?', '', 'Where is the station?', 'gdzie', 'skąd|kiedy|co', 'Gdzie is "where". Skąd is "where from".'],
    ['qn', 'c', '___ jesteś? Z Polski?', '', 'Where are you from? Poland?', 'skąd', 'gdzie|kto|jak', 'Skąd is "where from".'],
    ['qn', 'c', 'To ___ sok, a to jest woda.', '(być)', 'This is juice, and this is water.', 'jest', 'są|jestem|jesteś', 'One thing takes to jest.'],
    ['qn', 'e', 'To nie ___ moje klucze.', '(być)', 'These are not my keys.', 'są', 'jest|jesteśmy|jesteście', 'Klucze is plural, so to nie są.'],
    ['pa', 'c', 'Czy ___ jest z Londynu?', '(to a man you do not know)', 'Are you from London?', 'pan', 'pani|ty|państwo', 'Pan is the polite "you" to a man, with the verb of "he".'],
    ['pa', 'c', 'Czy ___ jest głodna?', '(to a woman you do not know)', 'Are you hungry?', 'pani', 'pan|ty|państwo', 'Pani is the polite "you" to a woman. Głodna is feminine too.'],
    ['pa', 'c', 'Skąd pan ___?', '(być)', 'Where are you from?', 'jest', 'jesteś|są|jestem', 'Pan takes the verb of "he": jest, not jesteś.'],
    ['pa', 'c', 'Czy ___ są z Anglii?', '(to a man and a woman)', 'Are you from England?', 'państwo', 'pan|pani|wy', 'Państwo is the polite "you" to a couple or a mixed group, with the verb of "they".'],
    ['pa', 'c', 'Czy państwo ___ z Krakowa?', '(być)', 'Are you from Krakow?', 'są', 'jesteście|jest|jesteśmy', 'Państwo takes the verb of "they": są.'],
    ['pa', 'c', '___ Nowak jest w domu.', '(a woman)', 'Mrs Nowak is at home.', 'pani', 'pan|ona|państwo', 'With a surname pani is Mrs or Ms.'],
    ['pa', 'c', 'To jest ___ Nowak.', '(a man)', 'This is Mr Nowak.', 'pan', 'pani|on|państwo', 'With a surname pan is Mr.'],
    ['pa', 'c', 'Cześć! Gdzie ___?', '(ty, być)', 'Hi! Where are you?', 'jesteś', 'jest|są|jestem', 'Cześć shows that the two are friends, so ty and jesteś.'],
    ['pa', 'c', 'Dzień dobry! Czy pani ___ z Warszawy?', '(być)', 'Good morning! Are you from Warsaw?', 'jest', 'jesteś|są|jestem', 'Pani takes the verb of "she": jest.'],
  ],
  more: () => ['ja', 'ty', 'on / ona', 'my', 'wy', 'oni / one'].map((w, p) => ({ id: 'v:być:' + p, type: 'mk', lvl: 'c', grp: 'pr', prompt: w + ' + być', gloss: ['I am', 'you are (one person)', 'he is, she is', 'we are', 'you are (several people)', 'they are'][p], answers: [Forms.verb('być', p)], wrong: [0, 1, 2, 3, 4, 5].filter(x => x !== p).map(x => Forms.verb('być', x)), explain: 'Jestem, jesteś, jest, jesteśmy, jesteście, są.', say: Forms.verb('być', p) })),
  tables: () => [{ id: 'by', label: 'Być', rows: [{ label: 'być, to be', cells: ['ja', 'ty', 'on, ona, ono', 'my', 'wy', 'oni, one'].map((l, p) => ({ id: 't:by:' + p, label: l, value: Forms.verb('być', p) })) }] }],
  models: [
    ['{Jestem} z Anglii.', 'I am from England.', 'Jestem already says "I", so ja is not needed.'],
    ['Czy {jesteś} głodny?', 'Are you hungry? (to a man)', 'To a woman: Czy jesteś głodna?'],
    ['{To jest} mój brat.', 'This is my brother.', 'To does not change, although brat is masculine.'],
    ['{Nie jestem} <zmęczony|zmęczona>.', 'I am not tired.', 'Nie stands before the verb. A man says zmęczony, a woman zmęczona.'],
    ['Skąd {pani jest}?', 'Where are you from? (formal, to a woman)', 'Pani takes the third person, like Lei in Italian.'],
    ['{Oni są} z Polski, a my jesteśmy z Anglii.', 'They are from Poland, and we are from England.', 'The pronouns mark the contrast.'],
    ['{Czy} to są pana klucze?', 'Are these your keys? (formal, to a man)', 'Pana is "your" to a man: the genitive of pan.'],
    ['{Państwo są} bardzo mili.', 'You are very kind. (to a couple)', 'Mili is the plural of miły for a group with a man in it.'],
  ],
  reading: { title: 'at the hotel', lines: [
    ['Ania', 'Dzień dobry! Czy państwo są z Anglii?', 'Good morning! Are you from England?'],
    ['Tomek', 'Nie, jesteśmy z Polski. A pani?', 'No, we are from Poland. And you?'],
    ['Ania', 'Ja też jestem z Polski, z Krakowa.', 'I am from Poland too, from Krakow.'],
    ['Tomek', 'To jest moja żona, Ewa. Ewa jest z Warszawy.', 'This is my wife, Ewa. Ewa is from Warsaw.'],
    ['Ania', 'Bardzo mi miło. Czy to są państwa dzieci?', 'Very pleased to meet you. Are these your children?'],
    ['Tomek', 'Tak. Są teraz bardzo zmęczone!', 'Yes. They are very tired now!']],
  questions: [
    ['Where is Ania from?', 'Krakow', ['Warsaw', 'England', 'London'], 'Z Polski, z Krakowa.'],
    ['Who is Ewa?', 'Tomek\'s wife', ['Tomek\'s sister', 'Ania\'s daughter', 'The receptionist'], 'To jest moja żona.'],
    ['Why does Ania say państwo and not wy?', 'She does not know the couple, so she is polite', ['She is talking about other people', 'She is speaking to children', 'She is speaking to one man'], 'Państwo is the polite "you" for a man and a woman together.']] },
  writing: [
    ['I am from England.', ['Jestem z Anglii.', 'Ja jestem z Anglii.'], 'Z Anglii is "from England".'],
    ['Is this coffee?', ['Czy to jest kawa?', 'To jest kawa?', 'Czy to kawa?', 'To kawa?'], 'Czy is optional in speech.'],
    ['No, this is not coffee. This is tea.', ['Nie, to nie jest kawa. To jest herbata.', 'Nie, to nie kawa. To herbata.', 'Nie, to nie jest kawa. To herbata.'], 'The first nie is "no", the second "not".'],
    ['Where are you from? (formal, to a woman)', ['Skąd pani jest?', 'Skąd jest pani?'], 'Pani with the verb of "she".'],
    ['We are at home.', ['Jesteśmy w domu.', 'My jesteśmy w domu.'], ''],
    ['Who is this? This is my sister.', ['Kto to jest? To jest moja siostra.', 'Kto to? To moja siostra.', 'Kto to jest? To moja siostra.'], ''],
  ],
  understand: [
    ['Why is ja often left out?', 'The ending of the verb already shows the person', ['It is impolite', 'It is used only in writing', 'Polish has no word for "I"'], 'Jestem can only mean "I am". Ja is added for contrast or emphasis.'],
    ['When is "they" one, and not oni?', 'When there is no man in the group', ['When the people are far away', 'When there are only two', 'When you are being polite'], 'Oni is for men and for mixed groups; one is for women, children, animals and things.'],
    ['Which verb goes with pani when you speak to a woman politely?', 'jest', ['jesteś', 'jesteście', 'jestem'], 'Pan and pani take the third person singular.'],
    ['How do you make "To jest dom" a question?', 'Put czy in front: Czy to jest dom?', ['Put the verb first and drop to', 'Add nie before the verb', 'Change jest to są'], 'The order of the words stays the same.'],
    ['How does Polish say "a" and "the"?', 'It does not: dom is "a house" or "the house"', ['With to and ten', 'With an ending', 'With czy'], 'Polish, like Latin, has no articles. The context decides.'],
  ],
};
