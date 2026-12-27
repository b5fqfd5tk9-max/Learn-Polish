/* Comprehension questions for the conversations (content/situations.js). The longer texts carry their own in content/stories.js.
   ear: questions on what is heard. close: questions with the text open. Rows are numbered in saved progress: add new ones at the END.
   at = the line, or [first, last], that holds the answer.
     ['tf', at, statement, 'T' | 'F' | 'N', note]            true, false, not mentioned
     ['mc', at, question, right, [wrong x 3], note, topic]   choices in English      ['mi', ...] choices in Polish
     ['gap', at, word, note]                                 the word missing from that line
     ['it', at, question, model, [key, ...], note]           a short answer in Polish: every key (a pattern, without the Polish marks) must be in it
     ['gr', at, task, [answers], note, topic]                a form or a rewriting, which must match */
const COMP = {
  meet: {
    ear: [
      ['tf', 3, 'Robin is from Krakow.', 'F', 'Jestem z Londynu. Ania is the one from Krakow.'],
      ['gap', 5, 'trochę', 'Tylko trochę: "only a little".'],
      ['tf', 7, 'Robin works.', 'T', 'Pracuję.'],
      ['tf', [0, 11], 'Ania has been to London.', 'N', 'Nothing is said about it.'],
      ['gap', 10, 'dobra', 'Dobra kawiarnia: feminine, like kawa.']],
    close: [
      ['it', [2, 4], 'Skąd jest Ania?', 'Z Krakowa.', ['krakowa'], 'Skąd asks "where from", so the answer has z.'],
      ['mc', 8, 'Why is it studentką and not studentka?', 'A noun after jestem goes into the instrumental', ['It is the object of the verb', 'Ania is speaking to a woman', 'It is plural'], 'Jestem studentką.', 'ins'],
      ['mc', 8, 'Which case is historię?', 'Accusative, the object of studiuję', ['Nominative', 'Instrumental', 'It never changes'], 'Historia, historię.', 'acc'],
      ['gr', 2, 'Say it politely to a woman: "Skąd jesteś?"', ['Skąd pani jest?', 'Skąd jest pani?'], 'Pani takes the third person.', 'byc'],
      ['gr', 7, 'Put it in the my form: "Pracuję."', ['Pracujemy.', 'My pracujemy.'], 'Pracuję, pracujemy.', 'present']] },
  cafe: {
    ear: [
      ['gap', 1, 'mlekiem', 'Z mlekiem: "with milk".'],
      ['tf', 5, 'The customer orders water.', 'T', 'Poproszę sernik i wodę.'],
      ['tf', 7, 'The water is sparkling.', 'F', 'Niegazowana: still.'],
      ['mc', 9, 'How does the customer want to pay?', 'By card', ['In cash', 'By phone', 'Later'], 'Czy mogę zapłacić kartą?'],
      ['tf', [0, 11], 'The café is full.', 'N', 'Nothing is said about it.']],
    close: [
      ['it', 5, 'Co je klient?', 'Sernik.', ['sernik'], 'Klient: the customer. Sernik is the object, but as a thing it does not change.'],
      ['mc', 1, 'Which cases are in "kawę z mlekiem"?', 'Accusative, then instrumental', ['Nominative, then accusative', 'Instrumental twice', 'Accusative twice'], 'Kawę is the object of poproszę. Z, "with", takes the instrumental.', 'ins'],
      ['mc', 2, 'Why is it dużą and małą?', 'They agree with kawę, which is understood', ['They agree with the customer', 'They are adverbs', 'They are plural'], 'Feminine accusative adjectives end in -ą.', 'acc'],
      ['gr', 1, 'Order a tea in place of the coffee: "Poproszę kawę z mlekiem."', ['Poproszę herbatę z mlekiem.'], 'Herbata, herbatę.', 'acc'],
      ['gr', 1, 'Order lemon in place of the milk: "Poproszę herbatę z mlekiem."', ['Poproszę herbatę z cytryną.'], 'Cytryna, cytryną.', 'ins']] },
  formal: {
    ear: [
      ['tf', 4, 'Pani Nowak is from Krakow.', 'F', 'Z Warszawy.'],
      ['gap', 6, 'ciekawa', 'Bardzo ciekawa praca: "a very interesting job".'],
      ['mc', 7, 'Which language does Robin speak a little?', 'Polish', ['English', 'French', 'Italian'], 'Trochę po polsku.'],
      ['tf', [0, 11], 'Pani Nowak has two children.', 'N', 'She mentions only her husband.'],
      ['gap', 10, 'mąż', 'Mój mąż: at the end of the word ż sounds like sz.']],
    close: [
      ['it', 10, 'Kim jest mąż pani Nowak?', 'Jest muzykiem.', ['muzykiem'], 'Kim asks for an instrumental, and the answer has one.'],
      ['mc', 4, 'What does "kim" ask for?', 'A job or role, in the instrumental', ['A place', 'A time', 'A name in the nominative'], 'Kim is the instrumental of kto.', 'ins'],
      ['mc', 9, 'Why is it muzyką?', 'Interesować się takes the instrumental', ['It is the subject', 'It is the direct object', 'It follows a preposition'], 'Muzyka, muzyką.', 'ins'],
      ['gr', 3, 'Ask a friend: "Skąd pani jest?"', ['Skąd jesteś?', 'Skąd ty jesteś?'], 'Ty takes jesteś.', 'byc'],
      ['gr', 10, 'Say it of a sister: "Mój mąż jest lekarzem."', ['Moja siostra jest lekarką.'], 'Moja, and lekarka in the instrumental.', 'ins']] },
  photo: {
    ear: [
      ['tf', 3, 'Emma is a doctor.', 'T', 'Jest lekarką.'],
      ['gap', 4, 'wysoki', 'Ten wysoki mężczyzna: "this tall man".'],
      ['tf', 7, 'The speaker has a dog and a cat.', 'F', 'Nie, ale mam kota.'],
      ['mc', 9, 'What colour is Felix?', 'Black', ['White', 'Red', 'It is not said'], 'Mały i czarny.'],
      ['tf', [0, 11], 'Tomek has a sister.', 'N', 'He says nothing about his own family.']],
    close: [
      ['it', 5, 'Co ma brat?', 'Brat ma dużego psa.', ['psa'], 'Pies is alive, so its accusative is psa.'],
      ['mc', 4, 'Why is it ten wysoki, although mężczyzna ends in -a?', 'The noun names a man', ['The noun is neuter', 'The noun is plural', 'Ten never changes'], 'Meaning decides the gender.', 'gender'],
      ['mc', 11, 'What does ją stand for?', 'The mother', ['The sister', 'The cat', 'The photograph'], 'Ją is "her", the accusative of ona.', 'acc'],
      ['gr', 7, 'Put in a dog: "Mam kota."', ['Mam psa.', 'Ja mam psa.'], 'Pies, psa.', 'acc'],
      ['gr', 10, 'Say it of a father: "Twoja mama jest bardzo miła."', ['Twój tata jest bardzo miły.', 'Twój ojciec jest bardzo miły.'], 'Tata is masculine: twój, miły.', 'gender']] }
};
