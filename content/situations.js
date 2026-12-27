/* Conversations. Written for this app; not yet checked by a native speaker.
   lines: [speaker, Polish, English, cue, other accepted versions]. Speaker 'Ty' is the learner; cue is the English prompt for that turn.
   phrases: [Polish, English, other accepted versions, note].  questions: [question, right, [wrong], why].  <a|b>: a man's form, then a woman's (js/forms.js, Me).
   The order and number of phrases are used as saved ids, so add new ones at the end of a list. */
const SITUATIONS = [
{ id: 'meet', title: 'Meeting someone', pl: 'Cześć!', pair: 'byc', goal: 'Say who you are and where you are from, and get to know someone your own age.',
  lines: [
    ['Ania', 'Cześć! Jestem Ania. A ty?', 'Hi! I am Ania. And you?'],
    ['Ty', 'Cześć, jestem Robin. Miło mi.', 'Hi, I am Robin. Pleased to meet you.', 'Say hi. You are Robin, and you are pleased to meet her.', ['Cześć, mam na imię Robin. Miło mi', 'Cześć Ania, jestem Robin. Miło mi', 'Cześć, Aniu! Jestem Robin. Miło mi', 'Cześć, Robin. Miło mi', 'Cześć, jestem Robin. Bardzo mi miło']],
    ['Ania', 'Miło mi. Skąd jesteś?', 'Pleased to meet you. Where are you from?'],
    ['Ty', 'Jestem z Londynu. A ty?', 'I am from London. And you?', 'You are from London. Ask her the same.', ['Z Londynu. A ty?', 'Jestem z Londynu, a ty?', 'Ja jestem z Londynu. A ty?']],
    ['Ania', 'Jestem z Krakowa. Dobrze mówisz po polsku!', 'I am from Krakow. You speak Polish well!'],
    ['Ty', 'Dziękuję! Mówię tylko trochę.', 'Thank you! I speak only a little.', 'Thank her, and say that you speak only a little.', ['Dziękuję! Tylko trochę', 'Dziękuję, ale mówię tylko trochę', 'Dziękuję! Mówię tylko trochę po polsku', 'Dziękuję! Tylko trochę mówię']],
    ['Ania', 'Pracujesz czy studiujesz?', 'Do you work, or are you a student?'],
    ['Ty', 'Pracuję. A ty?', 'I work. And you?', 'You work. Ask her the same.', ['Ja pracuję. A ty?', 'Pracuję, a ty?']],
    ['Ania', 'Jestem studentką. Studiuję historię.', 'I am a student. I study history.'],
    ['Ty', 'To ciekawe! Lubisz kawę?', 'That is interesting! Do you like coffee?', 'Say that is interesting. Ask if she likes coffee.', ['To jest ciekawe! Lubisz kawę?', 'To ciekawe! Czy lubisz kawę?', 'To bardzo ciekawe! Lubisz kawę?', 'Ciekawe! Lubisz kawę?']],
    ['Ania', 'Bardzo lubię! Tutaj jest dobra kawiarnia.', 'I like it very much! There is a good café here.'],
    ['Ty', 'Świetnie! Mam czas.', 'Great! I have time.', 'Say great, you have time.', ['Świetnie! Ja mam czas', 'Świetnie, mam teraz czas', 'Super! Mam czas']]
  ],
  phrases: [
    ['Cześć, jestem Robin.', 'Hi, I am Robin.', ['Cześć, mam na imię Robin'], 'Cześć is for people you call ty. It means "hi" and "bye".'],
    ['Miło mi.', 'Pleased to meet you.', ['Bardzo mi miło'], 'Literally "pleasant to me".'],
    ['Skąd jesteś?', 'Where are you from? (to a friend)', ['Skąd ty jesteś?'], 'Skąd is "where from".'],
    ['Jak się masz?', 'How are you? (to a friend)', [], 'Unlike in English, it is a real question, and people often answer it honestly.'],
    ['Dobrze, dziękuję. A ty?', 'Fine, thank you. And you? (to a friend)', ['Dobrze, dzięki. A ty?'], 'Dobrze is an adverb: "well".'],
    ['Mówię trochę po polsku.', 'I speak a little Polish.', ['Trochę mówię po polsku', 'Ja mówię trochę po polsku'], ''],
    ['Nie rozumiem.', 'I do not understand.', ['Ja nie rozumiem'], ''],
    ['Co robisz dzisiaj?', 'What are you doing today? (to a friend)', ['Co dzisiaj robisz?', 'Co dziś robisz?', 'Co robisz dziś?'], '']
  ],
  questions: [
    ['Where is Ania from?', 'Krakow', ['London', 'Warsaw', 'She does not say'], 'Jestem z Krakowa.'],
    ['What does Ania do?', 'She studies history', ['She works in a café', 'She teaches Polish', 'She studies music'], 'Studiuję historię.'],
    ['What does Robin suggest, without saying it?', 'Going for a coffee', ['Going to London', 'Studying together', 'Meeting tomorrow'], 'Robin asks if she likes coffee and then says that there is time.']
  ],
  notice: ['<i lang="pl">A ty?</i> gives a question back. <i lang="pl">A</i> is "and" with a contrast: <i lang="pl">i</i> joins, <i lang="pl">a</i> sets side by side.', '<i lang="pl">Pracujesz czy studiujesz?</i> In the middle of a question <i lang="pl">czy</i> is "or".', '<i lang="pl">Studiuję historię</i>: the object is in the accusative. <i lang="pl">Jestem studentką</i>: what she is stands in the instrumental.', '<i lang="pl">Studiować</i> is only for university. For all other learning use <i lang="pl">uczyć się</i>.'] },

{ id: 'cafe', title: 'In a café', pl: 'W kawiarni', pair: 'acc', goal: 'Order a drink and something to eat, and pay.',
  lines: [
    ['Kelnerka', 'Dzień dobry. Co podać?', 'Good morning. What can I get you?'],
    ['Ty', 'Dzień dobry. Poproszę kawę z mlekiem.', 'Good morning. A coffee with milk, please.', 'Say good morning and order a coffee with milk.', ['Dzień dobry. Kawę z mlekiem, proszę', 'Dzień dobry. Kawę z mlekiem poproszę', 'Dzień dobry. Proszę kawę z mlekiem', 'Dzień dobry, poproszę kawę z mlekiem']],
    ['Kelnerka', 'Dużą czy małą?', 'Large or small?'],
    ['Ty', 'Dużą, proszę.', 'A large one, please.', 'A large one, please.', ['Poproszę dużą', 'Dużą poproszę', 'Dużą', 'Proszę dużą']],
    ['Kelnerka', 'Coś jeszcze?', 'Anything else?'],
    ['Ty', 'Tak, poproszę sernik i wodę.', 'Yes, a cheesecake and a water, please.', 'Yes, order a cheesecake and a water.', ['Tak, sernik i wodę, proszę', 'Tak, sernik i wodę poproszę', 'Tak, poproszę wodę i sernik', 'Tak, proszę sernik i wodę']],
    ['Kelnerka', 'Woda gazowana czy niegazowana?', 'Sparkling or still water?'],
    ['Ty', 'Niegazowana.', 'Still.', 'Still.', ['Niegazowaną', 'Niegazowana, proszę', 'Niegazowaną, proszę', 'Niegazowaną poproszę', 'Poproszę niegazowaną']],
    ['Kelnerka', 'Proszę bardzo.', 'Here you are.'],
    ['Ty', 'Dziękuję. Czy mogę zapłacić kartą?', 'Thank you. Can I pay by card?', 'Thank her, and ask if you can pay by card.', ['Dziękuję. Mogę zapłacić kartą?', 'Dziękuję. Czy mogę płacić kartą?', 'Dziękuję. Mogę płacić kartą?', 'Dziękuję. Czy można płacić kartą?', 'Dziękuję. Czy można zapłacić kartą?']],
    ['Kelnerka', 'Oczywiście. Dwadzieścia osiem złotych.', 'Of course. Twenty-eight zlotys.'],
    ['Ty', 'Proszę. Do widzenia!', 'Here you are. Goodbye!', 'Here you are. Goodbye!', ['Proszę bardzo. Do widzenia', 'Proszę, do widzenia', 'Proszę. Dziękuję, do widzenia']]
  ],
  phrases: [
    ['Poproszę herbatę z cytryną.', 'A tea with lemon, please.', ['Herbatę z cytryną, proszę', 'Herbatę z cytryną poproszę', 'Proszę herbatę z cytryną'], 'What you order is accusative; what comes with it is instrumental.'],
    ['Poproszę rachunek.', 'The bill, please.', ['Rachunek, proszę', 'Rachunek poproszę', 'Proszę rachunek', 'Proszę o rachunek', 'Poproszę o rachunek'], 'Rachunek is a thing, so its accusative looks like the nominative.'],
    ['Czy mogę zapłacić kartą?', 'Can I pay by card?', ['Mogę zapłacić kartą?', 'Czy mogę płacić kartą?', 'Czy można płacić kartą?', 'Czy można zapłacić kartą?'], 'Zapłacić is to pay once, to the end; płacić is the general verb. Such pairs come in Stage 3.'],
    ['Czy ten stolik jest wolny?', 'Is this table free?', ['Ten stolik jest wolny?', 'Czy stolik jest wolny?'], 'Stolik is a small table, the usual word in a café.'],
    ['Co to jest?', 'What is this?', ['Co to?'], ''],
    ['To wszystko, dziękuję.', 'That is all, thank you.', ['Dziękuję, to wszystko', 'To już wszystko, dziękuję'], ''],
    ['Bardzo smaczne!', 'Very tasty!', ['To jest bardzo smaczne', 'To bardzo smaczne'], 'Neuter, because it speaks of the food in general.'],
    ['Przepraszam, gdzie jest toaleta?', 'Excuse me, where is the toilet?', ['Przepraszam, gdzie są toalety?', 'Przepraszam, gdzie jest łazienka?'], '']
  ],
  questions: [
    ['What does the customer eat?', 'Cheesecake', ['A roll', 'An apple cake', 'Nothing'], 'Poproszę sernik i wodę.'],
    ['Which size is the coffee?', 'Large', ['Small', 'Medium', 'It is not said'], 'Dużą, proszę: the feminine accusative of duży, because kawa is feminine.'],
    ['How much is it?', '28 zlotys', ['18 zlotys', '20 zlotys', '80 zlotys'], 'Dwadzieścia osiem: twenty-eight.']
  ],
  notice: ['<i lang="pl">Dużą czy małą?</i> The adjective stands alone, but it keeps the feminine accusative of <i lang="pl">kawę</i>.', '<i lang="pl">Proszę</i> does several jobs: "please", "here you are" and "you are welcome".', '<i lang="pl">Kawę z mlekiem</i>: accusative for the coffee, instrumental for the milk.', 'After <i lang="pl">osiem</i> the noun is in the genitive plural, <i lang="pl">złotych</i>. Numbers come in Stage 2.'] },

{ id: 'formal', title: 'A formal introduction', pl: 'Bardzo mi miło', pair: 'ins', goal: 'Introduce yourself politely, and say what you do and what interests you.',
  lines: [
    ['Pani Nowak', 'Dzień dobry. Nazywam się Maria Nowak. A <pan|pani>?', 'Good morning. My name is Maria Nowak. And yours?'],
    ['Ty', 'Dzień dobry. Nazywam się Robin Smith.', 'Good morning. My name is Robin Smith.', 'Say good morning and give your full name, Robin Smith.', ['Dzień dobry, nazywam się Robin Smith', 'Dzień dobry. Jestem Robin Smith', 'Dzień dobry. Robin Smith']],
    ['Pani Nowak', 'Bardzo mi miło. Skąd <pan|pani> jest?', 'Very pleased to meet you. Where are you from?'],
    ['Ty', 'Jestem z Londynu. A skąd pani jest?', 'I am from London. And where are you from?', 'You are from London. Ask her where she is from. She is not a friend.', ['Jestem z Londynu. A pani?', 'Z Londynu. A pani?', 'Jestem z Londynu, a pani?', 'Z Londynu. A skąd pani jest?']],
    ['Pani Nowak', 'Z Warszawy. Jestem lekarką. A kim <pan|pani> jest z zawodu?', 'From Warsaw. I am a doctor. And what is your job?'],
    ['Ty', 'Jestem <nauczycielem|nauczycielką>.', 'I am a teacher.', 'You are a teacher.', ['Ja jestem <nauczycielem|nauczycielką>', 'Jestem <nauczycielem|nauczycielką> z zawodu']],
    ['Pani Nowak', 'To bardzo ciekawa praca. Jakie języki <pan|pani> zna?', 'That is a very interesting job. Which languages do you know?'],
    ['Ty', 'Mówię po angielsku i trochę po polsku.', 'I speak English and a little Polish.', 'You speak English and a little Polish.', ['Po angielsku i trochę po polsku', 'Znam angielski i trochę polski', 'Mówię po angielsku i trochę mówię po polsku']],
    ['Pani Nowak', 'Świetnie! Czy interesuje się <pan|pani> historią?', 'Excellent! Are you interested in history?'],
    ['Ty', 'Tak, bardzo. Interesuję się też muzyką.', 'Yes, very much. I am also interested in music.', 'Yes, very much. You are also interested in music.', ['Tak, bardzo. Interesuję się również muzyką', 'Tak, bardzo. Też interesuję się muzyką', 'Tak, bardzo. Muzyką też', 'Tak, bardzo. Muzyką też się interesuję']],
    ['Pani Nowak', 'To dobrze, bo mój mąż jest muzykiem!', 'That is good, because my husband is a musician!'],
    ['Ty', 'Bardzo mi miło. Do widzenia!', 'I am very pleased to have met you. Goodbye!', 'Say you are very pleased to have met her. Goodbye!', ['Miło mi. Do widzenia', 'Bardzo mi miło, do widzenia', 'Miło mi, do widzenia']]
  ],
  phrases: [
    ['Nazywam się Robin Smith.', 'My name is Robin Smith.', ['Jestem Robin Smith', 'Ja nazywam się Robin Smith'], 'Nazywać się gives the full name or the surname. For the first name alone: mam na imię.'],
    ['Skąd pani jest?', 'Where are you from? (formal, to a woman)', ['Skąd jest pani?'], ''],
    ['Skąd pan jest?', 'Where are you from? (formal, to a man)', ['Skąd jest pan?'], ''],
    ['Kim pani jest z zawodu?', 'What is your job? (formal, to a woman)', ['Kim jest pani z zawodu?'], 'Kim is the instrumental of kto: literally "as whom are you by profession?".'],
    ['Interesuję się historią.', 'I am interested in history.', ['Ja interesuję się historią'], ''],
    ['Czy mówi pan po angielsku?', 'Do you speak English? (formal, to a man)', ['Czy pan mówi po angielsku?', 'Mówi pan po angielsku?', 'Pan mówi po angielsku?'], 'Pan can stand before or after the verb.'],
    ['Pracuję w szkole.', 'I work in a school.', ['Ja pracuję w szkole'], 'W szkole is the locative, which comes in Stage 2.'],
    ['Do widzenia, miłego dnia!', 'Goodbye, have a nice day!', ['Miłego dnia, do widzenia'], '']
  ],
  questions: [
    ['What is Pani Nowak\'s job?', 'Doctor', ['Teacher', 'Musician', 'Historian'], 'Jestem lekarką.'],
    ['Who is a musician?', 'Her husband', ['Robin', 'Pani Nowak', 'Her brother'], 'Mój mąż jest muzykiem.'],
    ['Why does she not say ty?', 'The two adults have just met, so she is polite', ['She is speaking about someone else', 'She does not know the word', 'She is speaking to a child'], 'Pan and pani, with the verb of "he" and "she", are the polite "you".']
  ],
  notice: ['<i lang="pl">Pan, pani</i> with a third person verb: <i lang="pl">Skąd pani jest?</i>', 'What you are is in the instrumental: <i lang="pl">lekarką, muzykiem, nauczycielem, nauczycielką</i>.', '<i lang="pl">Po polsku, po angielsku</i> go with verbs of speaking, but <i lang="pl">znać</i> takes an object: <i lang="pl">znam angielski</i>.', '<i lang="pl">Z zawodu</i>, "by profession", is <i lang="pl">z</i> with the genitive.'] },

{ id: 'photo', title: 'A family photograph', pl: 'Moja rodzina', pair: 'gender', goal: 'Show a photograph and talk about your family.',
  lines: [
    ['Tomek', 'Co to jest?', 'What is this?'],
    ['Ty', 'To jest zdjęcie. To moja rodzina.', 'This is a photograph. This is my family.', 'It is a photograph. It is your family.', ['To zdjęcie. To jest moja rodzina', 'To zdjęcie. To moja rodzina', 'To jest zdjęcie. To jest moja rodzina']],
    ['Tomek', 'Kto to jest? Twoja siostra?', 'Who is this? Your sister?'],
    ['Ty', 'Tak, to jest moja siostra Emma. Jest lekarką.', 'Yes, this is my sister Emma. She is a doctor.', 'Yes, it is your sister Emma. She is a doctor.', ['Tak, to moja siostra Emma. Jest lekarką', 'Tak, to moja siostra, Emma. Ona jest lekarką', 'Tak, to jest moja siostra Emma. Ona jest lekarką']],
    ['Tomek', 'A ten wysoki mężczyzna?', 'And this tall man?'],
    ['Ty', 'To jest mój brat. Ma dużego psa.', 'This is my brother. He has a big dog.', 'It is your brother. He has a big dog.', ['To mój brat. Ma dużego psa', 'To mój brat. On ma dużego psa', 'To jest mój brat. On ma dużego psa']],
    ['Tomek', 'Ty też masz psa?', 'Do you have a dog too?'],
    ['Ty', 'Nie, ale mam kota.', 'No, but I have a cat.', 'No, but you have a cat.', ['Nie, ale ja mam kota', 'Nie, mam kota']],
    ['Tomek', 'Jak ma na imię?', 'What is its name?'],
    ['Ty', 'Ma na imię Felix. Jest mały i czarny.', 'His name is Felix. He is small and black.', 'His name is Felix. He is small and black.', ['Felix. Jest mały i czarny', 'Na imię ma Felix. Jest mały i czarny', 'Ma na imię Felix. Jest czarny i mały', 'Ma na imię Felix. On jest mały i czarny']],
    ['Tomek', 'Twoja mama jest bardzo ładna!', 'Your mum is very pretty!'],
    ['Ty', 'Dziękuję. Bardzo ją kocham.', 'Thank you. I love her very much.', 'Thank him. You love her very much.', ['Dziękuję! Kocham ją bardzo', 'Dziękuję. Ja bardzo ją kocham']]
  ],
  phrases: [
    ['To jest moja rodzina.', 'This is my family.', ['To moja rodzina'], ''],
    ['Mam brata i siostrę.', 'I have a brother and a sister.', ['Mam siostrę i brata', 'Ja mam brata i siostrę'], 'Both are accusative. A man takes -a, a noun in -a takes -ę.'],
    ['Mój brat ma na imię Tomek.', 'My brother is called Tomek.', ['Mój brat nazywa się Tomek', 'Mojemu bratu na imię Tomek'], 'Ma na imię gives the first name.'],
    ['Moja żona jest z Polski.', 'My wife is from Poland.', [], ''],
    ['Czy masz dzieci?', 'Do you have children? (to a friend)', ['Masz dzieci?'], 'Dzieci is the plural of dziecko.'],
    ['Mamy syna i córkę.', 'We have a son and a daughter.', ['Mamy córkę i syna', 'My mamy syna i córkę'], ''],
    ['Kto to jest?', 'Who is this?', ['Kto to?'], ''],
    ['Mieszkam z rodziną.', 'I live with my family.', ['Mieszkam z moją rodziną', 'Ja mieszkam z rodziną', 'Mieszkam ze swoją rodziną'], 'Z with the instrumental is "with".']
  ],
  questions: [
    ['Who has a dog?', 'The brother', ['Tomek', 'The sister', 'The person with the photograph'], 'Mój brat ma dużego psa.'],
    ['What is Felix?', 'A small black cat', ['A small black dog', 'The brother', 'A large cat'], 'Mam kota. Jest mały i czarny.'],
    ['What does Emma do?', 'She is a doctor', ['She is a teacher', 'She is a student', 'It is not said'], 'Jest lekarką.']
  ],
  notice: ['<i lang="pl">Ten wysoki mężczyzna</i>: masculine words with a noun in <i lang="pl">-a</i>, because it names a man.', '<i lang="pl">Psa, kota</i>: animals change in the accusative, <i lang="pl">dużego psa</i>.', '<i lang="pl">Bardzo ją kocham</i>: the short pronoun <i lang="pl">ją</i> stands before the verb when another word comes first.', '<i lang="pl">Ma na imię Felix</i>: literally "he has for a name Felix".'] }
];
