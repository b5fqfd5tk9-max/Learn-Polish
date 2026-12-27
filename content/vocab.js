/* The words to learn. A line: Polish | English (alternatives with ;) | kind | e for the less common.
   Kinds: m1 masculine person, m2 masculine animal, m3 masculine thing, f feminine, n neuter, pl plural only, v verb, a adjective, d adverb, x other.
   Saved progress uses the Polish word and its kind. The forms of every word are in content/forms.js, written by tools/forms.py. */
const VOCAB = (function () {
const LIST = `
## First words
tak|yes|x
nie|no;not|x
cześć|hi;bye (informal)|x
dzień dobry|good morning;good afternoon;hello (formal)|x
dobry wieczór|good evening|x
do widzenia|goodbye|x
dobranoc|good night|x
proszę|please;here you are;you are welcome|x
dziękuję|thank you|x
przepraszam|excuse me;sorry|x
kto|who|x
co|what|x
gdzie|where|x
skąd|where from|x
kiedy|when|x
jak|how|x
ile|how much;how many|x
dlaczego|why|x
oczywiście|of course|x
miło mi|pleased to meet you|x
może|maybe;perhaps|x|e
świetnie|great;excellent|x|e

## People and family
rodzina|family|f
mama|mum|f
tata|dad|m1
matka|mother|f|e
ojciec|father|m1|e
brat|brother|m1
siostra|sister|f
syn|son|m1
córka|daughter|f
babcia|grandmother|f
dziadek|grandfather|m1
mąż|husband|m1
żona|wife|f
dziecko|child|n
kolega|friend;colleague (a man)|m1
koleżanka|friend;colleague (a woman)|f
przyjaciel|close friend (a man)|m1|e
przyjaciółka|close friend (a woman)|f|e
chłopak|boy;boyfriend|m1
dziewczyna|girl;girlfriend|f
kobieta|woman|f
mężczyzna|man|m1
człowiek|person;human being|m1|e
pan|gentleman;sir;Mr;you (formal, to a man)|m1
pani|lady;madam;Mrs;you (formal, to a woman)|f
imię|first name|n
nazwisko|surname|n|e
pies|dog|m2
kot|cat|m2

## Countries and languages
Polska|Poland|f
Anglia|England|f
Polak|Pole (a man)|m1
Polka|Pole (a woman)|f
Anglik|Englishman|m1
Angielka|Englishwoman|f
Szkot|Scotsman|m1|e
Szkotka|Scotswoman|f|e
Amerykanin|American (a man)|m1|e
Amerykanka|American (a woman)|f|e
Niemiec|German (a man)|m1|e
Niemka|German (a woman)|f|e
Warszawa|Warsaw|f
Kraków|Krakow|m3
Londyn|London|m3
kraj|country|m3
miasto|town;city|n
język|language;tongue|m3
polski|Polish|a
angielski|English|a

## Food and drink
kawa|coffee|f
herbata|tea|f
woda|water|f
sok|juice|m3
mleko|milk|n
piwo|beer|n
wino|wine|n
chleb|bread|m3
bułka|bread roll|f
masło|butter|n
ser|cheese|m3
szynka|ham|f
jajko|egg|n
zupa|soup|f
mięso|meat|n
ryba|fish|f
ryż|rice|m3|e
sałatka|salad|f
jabłko|apple|n
cytryna|lemon|f
ciasto|cake|n
sernik|cheesecake|m3
czekolada|chocolate|f
cukier|sugar|m3
sól|salt|f|e
śniadanie|breakfast|n
obiad|dinner (the main meal, in the afternoon)|m3
kolacja|supper;evening meal|f
kawiarnia|café|f
restauracja|restaurant|f
kelner|waiter|m1
kelnerka|waitress|f
rachunek|bill|m3
szklanka|glass (for water or tea)|f
filiżanka|cup|f|e
butelka|bottle|f|e

## Home and things
dom|house;home|m3
mieszkanie|flat|n
pokój|room|m3
kuchnia|kitchen|f
łazienka|bathroom|f
okno|window|n
drzwi|door|pl
stół|table|m3
krzesło|chair|n
łóżko|bed|n
lampa|lamp|f|e
książka|book|f
gazeta|newspaper|f
telefon|telephone;phone|m3
komputer|computer|m3
klucz|key|m3
zegarek|watch|m3|e
torba|bag|f
zdjęcie|photograph;photo|n
list|letter (that you send)|m3
film|film|m3
muzyka|music|f
ogród|garden|m3|e
prezent|present;gift|m3|e
samochód|car|m3
rower|bicycle;bike|m3

## Work and study
praca|work;job|f
szkoła|school|f
uniwersytet|university|m3|e
lekcja|lesson|f
nauczyciel|teacher (a man)|m1
nauczycielka|teacher (a woman)|f
lekarz|doctor (a man)|m1
lekarka|doctor (a woman)|f
student|student (a man)|m1
studentka|student (a woman)|f
inżynier|engineer|m1|e
muzyk|musician|m1|e
kucharz|cook (a man)|m1|e
słowo|word|n
zdanie|sentence;opinion|n|e
pytanie|question|n
długopis|pen|m3
ołówek|pencil|m3|e
historia|history;story|f|e
czas|time|m3
dzień|day|m3
noc|night|f
rok|year|m3|e

## Town and travel
ulica|street|f
sklep|shop|m3
dworzec|railway station|m3
przystanek|stop (for a bus or tram)|m3
lotnisko|airport|n|e
hotel|hotel|m3
park|park|m3
muzeum|museum|n
kościół|church|m3
bank|bank|m3
apteka|chemist's;pharmacy|f
poczta|post office;post|f|e
rynek|market square|m3
kino|cinema|n
teatr|theatre|m3|e
morze|sea|n
góry|mountains|pl
pociąg|train|m3
autobus|bus|m3
tramwaj|tram|m3
samolot|aeroplane;plane|m3
taksówka|taxi|f
bilet|ticket|m3
paszport|passport|m3|e

## Describing words
dobry|good|a
zły|bad;angry|a
duży|big;large|a
mały|small;little|a
nowy|new|a
stary|old|a
młody|young|a
ładny|pretty;nice-looking|a
piękny|beautiful|a|e
brzydki|ugly|a|e
długi|long|a
krótki|short (not long)|a|e
wysoki|tall;high|a
niski|short (not tall);low|a|e
drogi|expensive;dear|a
tani|cheap|a
ciepły|warm|a
zimny|cold|a
gorący|hot|a|e
smaczny|tasty|a
świeży|fresh|a|e
łatwy|easy|a
trudny|difficult;hard|a
ciekawy|interesting|a
miły|kind;pleasant|a
wolny|free;slow|a
zajęty|busy;taken|a|e
zmęczony|tired|a
głodny|hungry|a
chory|ill;sick|a
zdrowy|healthy|a|e
ulubiony|favourite|a|e
inny|other;different|a|e
biały|white|a
czarny|black|a
czerwony|red|a
niebieski|blue|a
zielony|green|a
żółty|yellow|a|e

## Verbs
być|to be|v
mieć|to have|v
znać|to know (a person, a place, a language)|v
wiedzieć|to know (a fact)|v
rozumieć|to understand|v
czytać|to read|v
pisać|to write|v
mówić|to speak;to say|v
uczyć się|to learn;to study|v
pracować|to work|v
mieszkać|to live (somewhere)|v
lubić|to like|v
kochać|to love|v
chcieć|to want|v
móc|to be able to;can|v
musieć|to have to;must|v
jeść|to eat|v
pić|to drink|v
kupować|to buy|v
gotować|to cook|v
spać|to sleep|v
oglądać|to watch;to look at|v
widzieć|to see|v
robić|to do;to make|v
grać|to play|v
czekać|to wait|v
pytać|to ask (a question)|v
myśleć|to think|v
płacić|to pay|v
podróżować|to travel|v|e
studiować|to study (at university)|v|e
rozmawiać|to talk;to have a conversation|v|e
nazywać się|to be called|v
interesować się|to be interested in|v|e
iść|to go (on foot)|v
jechać|to go (by car, bus or train)|v

## Small words
i|and|x
a|and;but (in contrast)|x
ale|but|x
albo|or|x
bo|because|x|e
że|that (after a verb)|x|e
z|with;from|x
na|on;for|x
w|in|x
też|also;too|d
tylko|only|d
bardzo|very;very much|d
dobrze|well|d
źle|badly|d
już|already|d
jeszcze|still;yet|d
teraz|now|d
dzisiaj|today|d
jutro|tomorrow|d
zawsze|always|d
często|often|d
czasem|sometimes|d
nigdy|never|d|e
tutaj|here|d
tam|there|d
razem|together|d
trochę|a little;a bit|d
dużo|a lot;much|d
rano|in the morning|d
wieczorem|in the evening|d
`;
  const THEMES = [], ENTRIES = []; let theme = -1;
  LIST.trim().split('\n').forEach(l => { l = l.trim(); if (!l) return; if (l.startsWith('## ')) { THEMES.push(l.slice(3)); theme++; return; } const [pl, en, code, e] = l.split('|'); ENTRIES.push({ i: ENTRIES.length, pl, en: en.split(';'), code, lvl: e ? 'e' : 'c', theme }); });
  const G = { m1: 'masculine', m2: 'masculine', m3: 'masculine', f: 'feminine', n: 'neuter', pl: 'plural only' };
  const POS = e => G[e.code] ? 'noun' : e.code;
  const display = e => e.pl, tag = e => G[e.code] || { v: 'verb', a: 'adjective', d: '', x: '' }[e.code];
  /* Wrong choices are the same kind of word, from the same theme if there are enough. A second right meaning is never offered as wrong. */
  function others(e, f) {
    const clash = x => x.pl === e.pl || x.en.some(m => e.en.includes(m)) || f(x) === f(e), base = x => x.en[0].replace(/ \(.*/, '');
    const pool = ENTRIES.filter(x => POS(x) === POS(e) && !clash(x) && base(x) !== base(e)), near = pool.filter(x => x.theme === e.theme);
    return QE.sample(near.length >= 3 ? near : pool, 3).map(f);
  }
  function makeItem(id) {
    const [dir, n] = id.split(':'), e = ENTRIES[+n];
    if (dir === 'ie') return { id, kind: 'meaning', prompt: e.pl, answers: [e.en.join(', ')], choices: [e.en.join(', ')].concat(others(e, x => x.en.join(', '))), explain: tag(e) ? e.pl + ': ' + tag(e) + '.' : '', say: e.pl };
    return { id, kind: 'word', prompt: e.en.join(', '), gloss: tag(e) === 'verb' ? 'a verb' : tag(e) === 'adjective' ? 'an adjective, masculine form' : '', answers: [e.pl], opts: () => [e.pl].concat(others(e, x => x.pl)), explain: tag(e) ? e.pl + ': ' + tag(e) + '.' : '', say: e.pl };
  }
  return { ENTRIES, THEMES, display, tag, sayText: e => e.pl, makeItem };
})();
