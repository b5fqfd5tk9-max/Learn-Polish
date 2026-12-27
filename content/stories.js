/* Longer texts, from easier to harder. lines: [speaker or '', Polish, English]; v: the voice when there is no speaker (s a woman, g a man).
   Questions as in content/comprehension.js; add new ones at the END of a list. */
const STORIES = [
  { id: 'dzien', title: 'Ania\'s day', pl: 'Dzień Ani', level: 'Easier', v: 's', goal: 'One day in the life of a student in Krakow. The present tense.',
    lines: [
      ['', 'Ania mieszka w Krakowie. Ma dwadzieścia lat i jest studentką.', 'Ania lives in Krakow. She is twenty and is a student.'],
      ['', 'Rano pije kawę z mlekiem i je bułkę z serem.', 'In the morning she drinks coffee with milk and eats a roll with cheese.'],
      ['', 'Potem jedzie tramwajem na uniwersytet.', 'Then she goes to the university by tram.'],
      ['', 'Ania studiuje historię. Lubi stare miasta i stare książki.', 'Ania studies history. She likes old towns and old books.'],
      ['', 'W południe ma przerwę. Je zupę i rozmawia z koleżanką.', 'At noon she has a break. She eats soup and talks to a friend.'],
      ['', 'Po południu pracuje w kawiarni. Jest kelnerką.', 'In the afternoon she works in a café. She is a waitress.'],
      ['', 'Wieczorem Ania i Ewa gotują razem kolację.', 'In the evening Ania and Ewa cook supper together.'],
      ['', 'Czasem oglądają film, ale dzisiaj Ania musi czytać.', 'Sometimes they watch a film, but today Ania has to read.'],
      ['', 'Jest zmęczona, ale zadowolona. Jutro jest sobota!', 'She is tired but happy. Tomorrow is Saturday!']],
    ear: [
      ['mc', 1, 'What does Ania have in her roll?', 'Cheese', ['Ham', 'Butter', 'Egg'], 'Bułkę z serem.'],
      ['gap', 2, 'tramwajem', 'Jedzie tramwajem: "she goes by tram".'],
      ['tf', 3, 'Ania studies music.', 'F', 'Ania studiuje historię.'],
      ['mc', 5, 'Where does she work?', 'In a café', ['At the university', 'In a museum', 'In a shop'], 'Pracuje w kawiarni.'],
      ['tf', [0, 8], 'Ewa is a student too.', 'N', 'We hear only that they cook together.'],
      ['tf', 7, 'Today they watch a film.', 'F', 'Dzisiaj Ania musi czytać.']],
    close: [
      ['it', 1, 'Co pije Ania rano?', 'Kawę z mlekiem.', ['kaw[ea]'], 'Pije takes the accusative: kawę.'],
      ['it', 5, 'Kim jest Ania w kawiarni?', 'Jest kelnerką.', ['kelnerka'], 'Kim asks for an instrumental.'],
      ['mc', 6, 'Why is it gotują and not gotuje?', 'Two people are the subject', ['It is a question', 'Ania is speaking', 'It is polite'], 'Oni, one gotują.', 'present'],
      ['mc', 4, 'Which case is koleżanką?', 'Instrumental, after z', ['Accusative', 'Nominative', 'It never changes'], 'Rozmawiać z: "to talk to".', 'ins'],
      ['gr', 2, 'Say it of yourself: "Jedzie tramwajem."', ['Jadę tramwajem.', 'Ja jadę tramwajem.'], 'Jechać: jadę, jedziesz, jedzie.', 'present'],
      ['gr', 4, 'Replace zupę with a pronoun: "Je zupę."', ['Je ją.', 'Ona ją je.', 'Ona je ją.'], 'Zupa is feminine, so ją.', 'acc']],
    notice: ['<i lang="pl">Ma dwadzieścia lat</i>: Polish "has" years.', '<i lang="pl">Je</i> is "eats", from <i lang="pl">jeść</i>. As a pronoun the same word is "them".', '<i lang="pl">Bułkę z serem, kawę z mlekiem</i>: accusative for the thing, instrumental for what is with it.', '<i lang="pl">Rano, w południe, po południu, wieczorem</i>: the four parts of the day.'] },
  { id: 'list', title: 'A letter from Krakow', pl: 'List z Krakowa', level: 'Harder', v: 'g', goal: 'Marek writes to a friend about his new home. All three cases together.',
    lines: [
      ['', 'Cześć! Jestem w Krakowie i mam nową pracę.', 'Hi! I am in Krakow and I have a new job.'],
      ['', 'Pracuję z miłą lekarką i dobrym lekarzem.', 'I work with a pleasant doctor (a woman) and a good doctor (a man).'],
      ['', 'Mam też małe mieszkanie. Kuchnia jest stara, ale pokój jest duży i ciepły.', 'I also have a small flat. The kitchen is old, but the room is large and warm.'],
      ['', 'Przed domem jest park, a za parkiem jest rzeka.', 'In front of the house there is a park, and behind the park there is a river.'],
      ['', 'Mój sąsiad ma na imię Paweł. Jest kucharzem i ma dużego psa.', 'My neighbour is called Paweł. He is a cook and has a big dog.'],
      ['', 'Pies ma na imię Burek. Bardzo go lubię!', 'The dog is called Burek. I like him very much!'],
      ['', 'W sobotę jemy razem obiad. Paweł robi świetną zupę.', 'On Saturday we have dinner together. Paweł makes excellent soup.'],
      ['', 'Potem idziemy z psem do parku i rozmawiamy.', 'Then we go to the park with the dog and talk.'],
      ['', 'Interesuję się historią, więc często oglądam stare kościoły.', 'I am interested in history, so I often look at old churches.'],
      ['', 'A ty? Masz czas w sobotę? Kraków czeka!', 'And you? Do you have time on Saturday? Krakow is waiting!']],
    ear: [
      ['mc', 0, 'What is new in Marek\'s life?', 'His job', ['His dog', 'His car', 'His wife'], 'Mam nową pracę.'],
      ['tf', 2, 'The kitchen is new.', 'F', 'Kuchnia jest stara.'],
      ['gap', 3, 'rzeka', 'Rzeka: "a river". Kraków stands on the Vistula, Wisła.'],
      ['mc', 4, 'Who has a big dog?', 'The neighbour', ['Marek', 'The doctor', 'Marek\'s friend'], 'Mój sąsiad ma dużego psa.'],
      ['tf', 8, 'Marek often looks at old churches.', 'T', 'Często oglądam stare kościoły.'],
      ['tf', [0, 9], 'Paweł is married.', 'N', 'Nothing is said about it.']],
    close: [
      ['it', 4, 'Kim jest Paweł z zawodu?', 'Jest kucharzem.', ['kucharzem'], 'What someone is stands in the instrumental.'],
      ['it', 3, 'Co jest przed domem?', 'Park.', ['park'], 'Przed takes the instrumental: przed domem. The park is the subject, so it is nominative.'],
      ['mc', 5, 'What does go stand for?', 'The dog', ['The neighbour', 'The house', 'Saturday'], 'Go is "him, it", the accusative of on.', 'acc'],
      ['mc', 1, 'Why do both adjectives change in "z miłą lekarką i dobrym lekarzem"?', 'Both nouns follow z and are in the instrumental', ['Both are objects', 'Both are feminine', 'They follow a number'], 'Feminine -ą, masculine -ym.', 'ins'],
      ['gr', 0, 'Say it of Marek: "Mam nową pracę."', ['Marek ma nową pracę.', 'Ma nową pracę.', 'On ma nową pracę.'], 'Mam, masz, ma.', 'present'],
      ['gr', 4, 'Put in a cat: "Ma dużego psa."', ['Ma dużego kota.', 'On ma dużego kota.'], 'Kot, kota.', 'acc']],
    notice: ['<i lang="pl">Przed domem, za parkiem</i>: place with the instrumental.', '<i lang="pl">Dużego psa</i>, but <i lang="pl">świetną zupę</i> and <i lang="pl">małe mieszkanie</i>: three objects, three patterns of the accusative.', '<i lang="pl">Obiad</i> is the main meal, eaten in the early or middle afternoon.', '<i lang="pl">Burek</i> is a traditional name for a dog, like Rover.'] }
];
