/* The chapters: one for each grammar topic, in the same order, each with a theme and its own lists of words. A chapter teaches its words before its
   grammar asks for them (js/app.js). Every word of content/vocab.js is in one chapter (the content test checks). A word new to the app needs a place here.
   topic: { t: the theme, l: [[title of the list, the words, as in the word list, separated by |]] } */
const CHAPTERS = {
  sounds: { t: "Greetings, and first words in town", l: [
    ["Hello and goodbye", "cześć|dzień dobry|dobry wieczór|do widzenia|dobranoc"],
    ["Being polite", "tak|nie|proszę|dziękuję|przepraszam|miło mi|świetnie|może|oczywiście"],
    ["First small words", "i|a|jak|gdzie|tutaj|tam|bardzo|dobrze|źle"],
    ["In town", "ulica|sklep|szkoła|kawiarnia|restauracja|hotel|apteka|muzeum|kościół|dworzec|rynek"]] },
  byc: { t: "People, family and where you are from", l: [
    ["Family", "rodzina|mama|tata|brat|siostra|mąż|żona|syn|córka|dziecko|babcia|dziadek|matka|ojciec"],
    ["People", "pan|pani|kobieta|mężczyzna|człowiek"],
    ["Names", "imię|nazwisko"],
    ["Countries, cities and languages", "Polska|Anglia|kraj|miasto|Warszawa|Kraków|Londyn|język|polski|angielski"],
    ["How someone or something is", "być|zmęczony|głodny|chory|zdrowy|miły|trudny|łatwy"],
    ["First things to order and to find", "kawa|herbata|woda|sok|zupa|telefon|klucz"],
    ["Question words", "kto|co|skąd|kiedy|dlaczego|ile"],
    ["Small words", "też|teraz|z|w|ale"]] },
  gender: { t: "Home, things and what they are like", l: [
    ["Rooms and furniture", "dom|mieszkanie|pokój|kuchnia|łazienka|okno|drzwi|stół|krzesło|łóżko|lampa|ogród"],
    ["Things around you", "książka|gazeta|komputer|torba|zdjęcie|list|zegarek|prezent"],
    ["Friends and animals", "kolega|koleżanka|chłopak|dziewczyna|przyjaciel|przyjaciółka|pies|kot"],
    ["Describing things", "dobry|zły|nowy|stary|młody|duży|mały|ładny|piękny|brzydki|długi|krótki|wysoki|niski"],
    ["Colours", "biały|czarny|czerwony|niebieski|zielony|żółty"],
    ["Hot, cold and fresh", "smaczny|świeży|ciepły|zimny|gorący"],
    ["What you think of it", "ciekawy|drogi|tani|ulubiony|inny"]] },
  present: { t: "Everyday life", l: [
    ["What you do each day", "pracować|mieszkać|czytać|pisać|robić|gotować|spać|czekać|grać|oglądać"],
    ["Speaking and learning", "mówić|uczyć się|rozumieć|pytać|wiedzieć|znać|myśleć|studiować|nazywać się"],
    ["Likes and wants", "mieć|lubić|kochać|chcieć|móc|musieć"],
    ["Eating, shopping and seeing", "jeść|pić|kupować|płacić|widzieć"],
    ["Going somewhere", "iść|jechać|autobus|pociąg"],
    ["Work and study", "praca|lekcja|student|studentka|lekarz|lekarka|historia|słowo|zdanie|pytanie"],
    ["Meals and leisure", "śniadanie|obiad|kolacja|chleb|muzyka|film"],
    ["When and how often", "dzisiaj|jutro|rano|wieczorem|zawsze|często|czasem|nigdy|już|jeszcze|dzień|noc|czas"],
    ["How much, and with whom", "trochę|dużo|tylko|razem"],
    ["Joining words", "albo|bo|że|na"]] },
  acc: { t: "Food, drink and the café", l: [
    ["Breakfast", "bułka|masło|ser|szynka|jajko|mleko|cukier|sól"],
    ["Lunch and supper", "mięso|ryba|ryż|sałatka"],
    ["Fruit and sweet things", "jabłko|cytryna|ciasto|sernik|czekolada"],
    ["Drinks", "piwo|wino|szklanka|filiżanka|butelka"],
    ["At a table", "wolny|zajęty|kelner|kelnerka|rachunek"],
    ["In town", "park|bilet|przystanek"]] },
  ins: { t: "Jobs, nationalities and travel", l: [
    ["Jobs", "nauczyciel|nauczycielka|inżynier|muzyk|kucharz"],
    ["School and study", "uniwersytet|długopis|ołówek"],
    ["Nationalities", "Polak|Polka|Anglik|Angielka|Szkot|Szkotka|Amerykanin|Amerykanka|Niemiec|Niemka"],
    ["Getting there", "samochód|rower|tramwaj|samolot|taksówka|lotnisko|paszport"],
    ["Places", "bank|poczta|kino|teatr|morze|góry"],
    ["What people do", "podróżować|interesować się|rozmawiać"],
    ["Time", "rok"]] }
};
