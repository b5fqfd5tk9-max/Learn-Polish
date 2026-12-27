/* Words that the explanations need (js/explain.js) but that are not in the word list, with the small words and set phrases.
   words: as in content/vocab.js; their forms are in content/forms.js too. small: form | English | what it is (| case that it takes).
   phrases: several words that belong together. */
const LEXICON = (function () {
const words = `
Ania|Ania (a woman's name)|f
Ewa|Ewa (a woman's name)|f
Maria|Maria (a woman's name)|f
Tomek|Tomek (a man's name)|m1
Marek|Marek (a man's name)|m1
Paweł|Paweł (a man's name)|m1
wieczór|evening|m3
sobota|Saturday|f
gitara|guitar|f
karta|card|f
gazowany|sparkling|a
niegazowany|still (of water)|a
zadowolony|pleased, happy|a
świetny|great, excellent|a
rozmowa|conversation|f
zawód|profession|m3
zima|winter|f
koń|horse|m2
stolica|capital city|f
rzeka|river|f
plan|plan|m3
spacer|walk|m3
sąsiad|neighbour (a man)|m1
sąsiadka|neighbour (a woman)|f
przerwa|break|f
południe|noon, south|n
drzewo|tree|n
dżem|jam|m3
umieć|to know how to|v
prosić|to ask (for)|v
żyć|to live (be alive)|v
kończyć|to finish|v
tańczyć|to dance|v
stać|to stand|v
padać|to fall; to rain|v
rzecz|thing|f
miłość|love|f
pogoda|weather|f
kolor|colour|m3
stolik|table (in a café)|m3
toaleta|toilet|f
klient|customer|m1
Wisła|Vistula|f
Burek|Burek (a dog's name)|m2
stacja|station|f
auto|car|n
wielki|big, great|a
swój|one's own (my, your, his, her)|a
dawać|to give|v
pomagać|to help|v
kupić|to buy (once)|v
`;
const small = `
ja|I|[pronoun], subject
ty|you (one person, informal)|[pronoun], subject
on|he|[pronoun], subject
ona|she|[pronoun], subject
ono|it|[pronoun], subject
my|we|[pronoun], subject
wy|you (several people, informal)|[pronoun], subject
oni|they (a group with a man in it)|[pronoun], subject
one|they (no man in the group)|[pronoun], subject
państwo|you (formal, to a man and a woman, or a group)|[noun], used as a [pronoun]
mnie|me|[accusative] of {ja}
mi|to me|[dative] of {ja}
cię|you|[accusative] of {ty}
ciebie|you|[accusative] of {ty}, stressed or after a preposition
go|him, it|[accusative] of {on}
niego|him, it|[accusative] of {on}, after a preposition
ją|her, it|[accusative] of {ona}
nią|her, it|[accusative] or [instrumental] of {ona}, after a preposition
je|them; it|[accusative] of {one} or {ono}
ich|them; their|[accusative] of {oni}, or the [possessive]
nas|us|[accusative] of {my}
was|you (several people)|[accusative] of {wy}
mną|me|[instrumental] of {ja}
tobą|you|[instrumental] of {ty}
nim|him, it|[instrumental] of {on}
nami|us|[instrumental] of {my}
wami|you (several people)|[instrumental] of {wy}
nimi|them|[instrumental] of {oni} or {one}
kim|who|[instrumental] of {kto}
kogo|whom|[accusative] of {kto}
czym|what|[instrumental] of {co}
się|oneself|[reflexive] word: belongs to the verb
jego|his; its|[possessive], never changes
jej|her|[possessive], never changes
czy|makes a yes or no question; or|question word
to|this is, it is; it|introduces a person or thing
z|with; from|[preposition]|ins gen
ze|with; from|[preposition], {z} before a group of consonants|ins gen
na|on; for, to|[preposition]|acc loc
w|in; on (a day)|[preposition]|loc acc
we|in; on|[preposition], {w} before a group of consonants|loc acc
do|to|[preposition] with the [genitive]|gen
po|after; in (a language)|[preposition]|loc
przez|through, across; for (a time)|[preposition] with the [accusative]|acc
przed|in front of; before|[preposition] with the [instrumental]|ins
za|behind; for|[preposition]|ins acc
nad|above, over; by (water)|[preposition] with the [instrumental]|ins
pod|under|[preposition] with the [instrumental]|ins
między|between|[preposition] with the [instrumental]|ins
o|about; for|[preposition]|acc loc
więc|so, therefore|[conjunction]
potem|then, afterwards|[adverb]
coś|something|[pronoun]
zapłacić|to pay (once, to the end)|[infinitive], the [perfective] partner of {płacić}
polsku|Polish|only in {po polsku}
wszystko|everything, all|[pronoun]
można|it is possible, one may|with an [infinitive]
również|also|[adverb]
dziś|today|[adverb]
dzięki|thanks|informal
dwadzieścia|twenty|number
osiem|eight|number
złotych|zlotys|[genitive] plural of {złoty}, after a number
lat|years|[genitive] plural of {rok}, after a number
Robin|a name|
Smith|a name|
Emma|a name|
Felix|a name|
Nowak|a surname|
gdzie|where|question word
kto|who|question word, [nominative]
co|what|question word, [nominative] or [accusative]
kiedy|when|question word
skąd|where from|question word
dokąd|where to|question word
jak|how; what ... like|question word
ile|how much, how many|question word
dlaczego|why|question word
i|and|[conjunction]
a|and, but (in contrast)|[conjunction]
ale|but|[conjunction]
albo|or|[conjunction]
bo|because|[conjunction]
że|that|[conjunction]
nie|no; not|
tak|yes|
tu|here|[adverb]
wolno|slowly|[adverb]
super|great|informal
Aniu|Ania (calling her)|[vocative] of {Ania}
państwa|your (formal, to several people)|[genitive] of {państwo}: does not change with the noun
proszę|please; here you are|from {prosić}, to ask
poproszę|please may I have|from {poprosić}, to ask, with the [accusative]
`;
const phrases = `
dzień dobry|good morning, good afternoon|a set greeting
dobry wieczór|good evening|a set greeting
do widzenia|goodbye|{do} and the [genitive]: until seeing
miło mi|pleased to meet you|{mi} is the [dative]: pleasant to me
bardzo mi miło|very pleased to meet you|{mi} is the [dative]: very pleasant to me
miłego dnia|have a nice day|[genitive]: a wish
po polsku|in Polish|a set phrase
po angielsku|in English|a set phrase
w szkole|in a school|{w} and the [locative]
po południu|in the afternoon|{po} and the [locative]: after noon
w południe|at noon|{w} and the [accusative]
z zawodu|by profession|{z} and the [genitive]
ma na imię|is called (first name)|literally: has for a name
mam na imię|I am called (first name)|literally: I have for a name
masz na imię|you are called (first name)|literally: you have for a name
proszę bardzo|here you are; you are welcome|a set phrase
co podać|what can I get you?|a set question from a waiter
coś jeszcze|anything else?|a set question
co słychać|how are things?|a set question to a friend
na przykład|for example|a set phrase
do parku|to the park|{do} and the [genitive]
z domu|from home|{z} and the [genitive]
z polski|from Poland|{z} and the [genitive]
z anglii|from England|{z} and the [genitive]
ze szkocji|from Scotland|{z} and the [genitive]
z londynu|from London|{z} and the [genitive]
z krakowa|from Krakow|{z} and the [genitive]
z warszawy|from Warsaw|{z} and the [genitive]
w domu|at home|{w} and the [locative]
w warszawie|in Warsaw|{w} and the [locative]
w krakowie|in Krakow|{w} and the [locative]
w londynie|in London|{w} and the [locative]
w kawiarni|in a café|{w} and the [locative]
w kuchni|in the kitchen|{w} and the [locative]
w polsce|in Poland|{w} and the [locative]
w nocy|at night|{w} and the [locative]
w sobotę|on Saturday|{w} and the [accusative]
na uniwersytet|to the university|{na} and the [accusative]
`;
  const rows = t => t.trim().split('\n').map(l => l.split('|'));
  return { words: rows(words).map(r => ({ pl: r[0], en: r[1], code: r[2] })), small: rows(small), phrases: rows(phrases) };
})();
