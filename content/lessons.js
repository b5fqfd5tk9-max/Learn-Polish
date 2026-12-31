/* The lesson of each grammar step, in small pages: one idea on a page, then a question or two on it before the next (js/app.js, `teach`). The whole rule, for
   looking up, stays in the topic files. After an answer, "Step by step" opens the same pages.
   # step   == title of a page   a paragraph on each line, *word* is Polish   | a | b | a row of a table, the first row its heading
   ? question | right | wrong | wrong (| wrong) | why.   Every step needs one (the content test checks). */
const LESSONS = readLessons(`
# sounds.a
== Letters that look familiar but are not
Most Polish letters always have the same sound, so once you know them you can read any word aloud.
| Letter | Sound | Example |
| *w* | English v | *woda*, water |
| *ł* | English w | *mały*, small |
| *j* | y in "yes" | *jabłko*, apple |
| *c* | ts in "cats" | *cukier*, sugar |
? How does *woda* begin? | With an English v | With an English w | With an f | Polish *w* is always the sound of an English v. The sound of an English w is written *ł*.
? Which letter is the sound of w in "water"? | ł | w | l | *Ł* is an l with a stroke, and it sounds like an English w: *mały*.
== The vowels
*Y* is close to the i in "bit": *syn*, son. *I* is "ee": *kino*, cinema.
*Ó* and *u* have exactly the same sound, "oo": *stół*, table, and *kuchnia*, kitchen. Only the spelling differs.
? Which two letters sound the same? | ó and u | o and ó | y and i | *Ó* and *u* are both "oo". You learn with each word which one is written.
== Two vowels with a tail
*Ą* is an o through the nose: *mąż*, husband. It is not an a.
*Ę* is an e through the nose: *język*, language.
? How does *ą* sound? | Like a nasal o | Like a nasal a | Like a long a | The letter is an a with a tail, but the sound is an o: *mąż*.
# sounds.b
== Hard sounds written with two letters
Two letters together can stand for one sound. These are hard sounds: the tongue is drawn back.
| Letters | Sound | Example |
| *sz* | a hard "sh" | *szkoła*, school |
| *cz* | a hard "ch" | *czas*, time |
| *ch* | a rough h | *chleb*, bread |
| *dz* | ds in "beds" | *bardzo*, very |
? How does *czas* begin? | With a hard "ch" | With a hard "sh" | With "ts" | *Cz* is one sound, a hard "ch". *C* alone would be "ts".
? What does *ch* sound like in *chleb*? | A rough h | English "ch" | k | *Ch* is a rough h. The sound of English "ch" is *cz*.
== Rz and ż are the same sound
Both are the sound of s in "measure": *morze*, sea, and *żona*, wife.
After p, t, k and ch, *rz* is said like *sz*: *przepraszam*, excuse me.
? How is *rz* said in *przepraszam*? | Like sz | Like English r and z | Like s in "measure" | *P* is said without the voice, and it takes the voice away from *rz* as well.
# sounds.c
== The soft sounds: a mark or an i
*Ś, ć, ź, ń* are soft: the middle of the tongue touches the roof of the mouth, as if you were about to say "ee".
Before a consonant, or at the end of a word, softness is shown with a mark: *cześć*, hi; *dzień*, day.
Before a vowel it is shown with an *i* and no mark: *siostra*, sister; *ciasto*, cake; *dziecko*, child.
? Which sound begins *siostra*? | The same as ś | The same as sz | The same as s | Before a vowel the soft sound *ś* is written *si*.
? Why does *cześć* have marks and no i? | The soft sounds are not before a vowel | It is a short word | The word is formal | *Ś* stands before a consonant and *ć* at the end, so the marks are used.
== Soft or hard?
Soft *ś* and hard *sz* are different sounds, and so are *ć* and *cz*. English has only one "sh" and one "ch", between the two.
Say *ś* with a smile and the tongue forward. Say *sz* with rounded lips and the tongue back.
? Which of these is the soft one? | ć | cz | sz | A mark always means soft. Two letters with a *z* are hard.
# sounds.d
== Stress: the last syllable but one
Stress falls on the last syllable but one: ka-WIAR-nia, café; her-BA-ta, tea.
If an ending makes the word longer, the stress moves: ka-WIAR-nia, but ka-wiar-NIA-mi.
A few words from Greek and Latin, such as *muzyka*, music, are stressed one syllable earlier: MU-zy-ka.
? Where is the stress in *herbata*? | her-BA-ta | HER-ba-ta | her-ba-TA | It is on the last syllable but one, as in nearly every Polish word.
== What happens at the end of a word
At the end of a word a voiced consonant loses its voice: b sounds like p, d like t, g like k, *w* like f, and *z* like s.
*Chleb*, bread, is said "hlep". The spelling does not change, because the b comes back when an ending follows: *chleba*.
? How does *chleb* end when you say it? | With p | With b | With no consonant | At the end of a word b loses its voice and sounds like p.
# byc.a
== To be in the singular: I am, you are, he is
The verb *być* means "to be". Each person has its own form.
*Ja* is the first person singular, *ty* the second person singular, and *on* and *ona* the third person singular.
| Person | Form | Meaning |
| *ja* | *jestem* | I am |
| *ty* | *jesteś* | you are (singular) |
| *on, ona* | *jest* | he is, she is |
? Which is "I am"? | jestem | jesteś | jest | The ending *-em* belongs to the first person singular, *ja*.
? A friend asks *Jesteś z Anglii?* Who is it about? | You | Me | Someone else | *Jesteś* is the second person singular, used to a friend: "Are you from England?"
== To be in the plural: we are, you are, they are
*My* is the first person plural, *wy* the second person plural, and *oni* and *one* the third person plural.
| Person | Form | Meaning |
| *my* | *jesteśmy* | we are |
| *wy* | *jesteście* | you are (plural) |
| *oni, one* | *są* | they are |
*Oni* is any group with a man in it. *One* is every other group: women, children, animals, things.
? Ania and Ewa are at home. Which word is "they"? | one | oni | ona | Both are women. With no man in the group, "they" is *one*.
== Why the subject pronoun is left out
The ending already shows the person. *Jestem* can only mean "I am", so *ja* is not needed: *Jestem w domu*, I am at home.
The pronoun is added for contrast: *Ja jestem z Anglii, a on jest z Polski*, I am from England, and he is from Poland.
? How do you normally say "I am at home"? | Jestem w domu | Ja jestem w domu | Ja w domu | *Jestem* already says "I". *Ja jestem* would stress it, as in "I am, not she".
# byc.b
== This is: to jest
*To jest* means "this is" or "it is": *To jest kawa*, This is coffee.
In the plural it is *to są*: *To są moje klucze*, These are my keys.
*To* never changes. Only the verb does: *jest* in the singular, *są* in the plural.
? "These are my children" is *To ... moje dzieci*. | są | jest | jestem | *Dzieci*, children, is plural, so the verb is *są*.
== Questions with czy
Take a statement: *To jest kawa*. Put *czy* in front: *Czy to jest kawa?*, Is this coffee?
The other words stay in the same order. *Czy* has no meaning of its own: it says "a yes or no question is coming".
Question words such as *gdzie*, where, and *kto*, who, come first, without *czy*: *Gdzie jest dworzec?*, Where is the station?
? Which sentence asks whether this is tea? | Czy to jest herbata? | Co to jest herbata? | Gdzie jest herbata? | *Czy* asks for yes or no. *Co* is "what" and *gdzie* is "where".
== Not: nie
*Nie* means both "no" and "not". For "not" it stands directly before the verb.
*To jest kawa*, This is coffee. *To nie jest kawa*, This is not coffee.
? Where does *nie* go in "I am not tired"? | Nie jestem zmęczony | Jestem zmęczony nie | Jestem nie zmęczony | *Nie* stands before the verb that it makes negative, here *jestem*.
# byc.c
== The formal you: pan and pani
To a friend you say *ty*. To an adult you do not know, say *pan* to a man and *pani* to a woman.
*Skąd jesteś?* and *Skąd pan jest?* both mean "Where are you from?". The first is to a friend, the second to a man you do not know.
? You ask a woman you do not know if she is tired. Which word do you use? | pani | pan | ty | *Pani* is the formal "you" to a woman.
== Pan and pani take the third person
*Pan* really means "gentleman" and *pani* "lady", so the verb is in the third person singular: *jest*, and never *jesteś*.
Think of "Is the lady tired?": *Czy pani jest zmęczona?*
To a man and a woman together say *państwo*, with the verb in the third person plural: *Czy państwo są z Anglii?*
? *Czy pan ... z Londynu?* | jest | jesteś | są | *Pan* takes the third person singular: *jest*.
? *Czy państwo ... z Anglii?* | są | jest | jesteście | *Państwo* is plural, so the verb is in the third person plural: *są*.
# gender.a
== Look at the last letter
Every Polish noun is masculine, feminine or neuter. The last letter of the dictionary form nearly always shows which.
| Ends in | Gender | Example |
| a consonant | masculine | *dom*, house |
| *-a* | feminine | *kawa*, coffee |
| *-o, -e, -ę* | neuter | *okno*, window |
? What gender is *szkoła*, school? | Feminine | Masculine | Neuter | It ends in *-a*.
? What gender is *stół*, table? | Masculine | Feminine | Neuter | It ends in a consonant, *ł*.
== The demonstrative "this": ten, ta, to
The word for "this" changes with the gender: *ten dom* (masculine), *ta kawa* (feminine), *to okno* (neuter).
Learning a noun with *ten*, *ta* or *to* is a good way to remember its gender.
? Which is right for *piwo*, beer? | to piwo | ta piwo | ten piwo | *Piwo* ends in *-o*, so it is neuter and takes *to*.
== The exceptions worth knowing
Words for men are masculine whatever their ending: *tata*, dad, and *mężczyzna*, man, end in *-a* but take *ten*.
Some feminine nouns end in a consonant, usually a soft one, and have to be learnt: *noc*, night; *sól*, salt.
? Which is right for *mężczyzna*, man? | ten mężczyzna | ta mężczyzna | to mężczyzna | A word for a man is masculine, in spite of the *-a*.
# gender.b
== The adjective agrees with its noun
An adjective takes the gender of its noun. The dictionary gives the masculine form.
| Gender | Ending | Example |
| masculine | *-y* | *dobry chleb*, good bread |
| feminine | *-a* | *dobra kawa*, good coffee |
| neuter | *-e* | *dobre piwo*, good beer |
? "new school": *nowy* + *szkoła* | nowa szkoła | nowy szkoła | nowe szkoła | *Szkoła* is feminine, so the adjective ends in *-a*.
? "new window": *nowy* + *okno* | nowe okno | nowa okno | nowy okno | *Okno* is neuter, so the adjective ends in *-e*.
== After k and g
After *k* and *g* an *i* is written: masculine *-i*, neuter *-ie*. The feminine is still *-a*.
*wysoki dom*, a tall house; *wysoka kobieta*, a tall woman; *wysokie drzewo*, a tall tree.
? "long day": *dzień* is masculine. | długi dzień | długy dzień | długa dzień | Polish does not write *y* after *g*, so the ending is *-i*.
# gender.c
== Possessives: my, your, our
These words are called possessives. They agree with the thing that is owned, not with the owner.
| | masculine | feminine | neuter |
| my | *mój* | *moja* | *moje* |
| your (singular) | *twój* | *twoja* | *twoje* |
| our | *nasz* | *nasza* | *nasze* |
| your (plural) | *wasz* | *wasza* | *wasze* |
A man says *moja siostra*, my sister, because *siostra* is feminine. That he is a man does not matter.
? A man speaks about his wife, *żona*. Which is right? | moja żona | mój żona | moje żona | *Żona* is feminine, so "my" is *moja*, whoever is speaking.
== His and her never change
*Jego* is "his", *jej* is "her" and *ich* is "their". They have one form for every noun: *jego dom, jego siostra, jego dziecko*.
? "her brother" | jej brat | jego brat | jeja brat | *Jej* is "her", and it is the same with every noun.
== Which?
*Który*, which, and *jaki*, what kind of, change like adjectives: *który dom*, *która kawa*, *które okno*.
? "Which book?" *Książka* is feminine. | Która książka? | Który książka? | Które książka? | *Która* agrees with a feminine noun.
# present.a
== One present for two English ones
*Czytam* means both "I read" and "I am reading". Polish has only one present tense.
? How do you say "I am reading"? | Czytam | Jestem czytam | Jestem czytać | *Czytam* is enough. *Jestem* is never added to it.
== First group, singular: -m and -sz
Take off the *-ć* of *czytać*, to read, and add the ending of the person.
| Person | Form | Ending |
| *ja* | *czytam* | *-m* |
| *ty* | *czytasz* | *-sz* |
| *on, ona* | *czyta* | none |
Many verbs in *-ać* work like this: *mieszkać*, to live; *kochać*, to love; *znać*, to know.
? "you have" (singular, informal): *mieć* goes *mam, ...* | masz | ma | mam | The ending of the second person singular (*ty*) is *-sz*.
? Who reads: *czyta*? | He or she | I | You | With no ending after the *a* it is the third person singular, "he" or "she".
== First group, plural: we, you, they
| Person | Form | Ending |
| *my* | *czytamy* | *-my* |
| *wy* | *czytacie* | *-cie* |
| *oni, one* | *czytają* | *-ją* |
? "They read" | czytają | czytamy | czytacie | The third person plural ends in *-ą*, in every Polish verb.
# present.b
== Second group, singular: -ę and -isz
Verbs in *-ić* and *-yć*, and some in *-eć*, end in *-ę* in the first person singular. *Mówić* is "to speak".
| Person | Form | Ending |
| *ja* | *mówię* | *-ę* |
| *ty* | *mówisz* | *-isz* |
| *on, ona* | *mówi* | *-i* |
? "You speak" (singular, informal) | mówisz | mówi | mówię | The ending of the second person singular (*ty*) is *-isz*.
== Second group, plural: we, you, they
| Person | Form | Ending |
| *my* | *mówimy* | *-imy* |
| *wy* | *mówicie* | *-icie* |
| *oni, one* | *mówią* | *-ą* |
After a hard sound such as *cz* or *sz* the *i* becomes *y*: *uczę się, uczysz się*, I learn, you learn.
? "They speak" | mówią | mówię | mówimy | *-ą* is the third person plural and *-ę* is the first person singular. Only the tail letter is different, so look twice.
? "You learn": *ja uczę się, ty ...* | uczysz się | uczisz się | uczę się | After the hard sound *cz* Polish writes *y*, not *i*.
# present.c
== Third group: -ę and -esz
In this group the first person singular ends in *-ę*, as with *mówię*, but the other endings have an *e*. *Pisać* is "to write".
| Person | Form | Ending |
| Singular | | |
| *ja* | *piszę* | *-ę* |
| *ty* | *piszesz* | *-esz* |
| *on, ona* | *pisze* | *-e* |
| Plural | | |
| *my* | *piszemy* | *-emy* |
| *wy* | *piszecie* | *-ecie* |
| *oni, one* | *piszą* | *-ą* |
? "She writes" | pisze | piszę | piszesz | *Pisze*, with a plain *e*, is the third person singular. *Piszę* is the first person singular.
== The stem can change
The infinitive has *s*, but the present has *sz*: *pisać*, *piszę*. That is why each of these verbs is learnt with its first person singular.
Verbs in *-ować* change *-owa-* to *-uj-*: *pracować*, to work, gives *pracuję, pracujesz*.
? "I work": *pracować* | pracuję | pracowam | pracowuję | *-ować* becomes *-uję*: *pracuję*.
? "He buys": *kupować* | kupuje | kupowa | kupuję | *Kupuj-* and *-e*, the ending of the third person singular.
# present.d
== Want and can
*Chcieć* is "to want" and *móc* is "to be able to", "can".
| Person | want | can |
| *ja* | *chcę* | *mogę* |
| *ty* | *chcesz* | *możesz* |
| *on, ona* | *chce* | *może* |
| *oni, one* | *chcą* | *mogą* |
*Móc* has *g* in the first person singular and the third person plural, and *ż* in the other persons.
? "Can you help?" begins *Czy ... pomóc?* (singular, informal) | możesz | mogesz | mogę | Before *-esz* the *g* changes to *ż*.
== Eat and go
*Jeść* is "to eat": *jem, jesz, je*, and the third person plural is *jedzą*.
*Iść* is "to go on foot": *idę, idziesz, idzie*, and the third person plural is *idą*.
*Jechać* is "to go by car, bus or train": *jadę, jedziesz, jedzie*, and *jadą*.
? "I am going to Krakow by train." Which verb? | jadę | idę | jem | In a vehicle it is *jechać*. *Idę* would mean walking there.
? "They eat" | jedzą | jem | jesz | The third person plural adds *-dz-*: *jedzą*.
== Want or can, and a second verb
As in English, the second verb is an infinitive: *Chcę pić*, I want to drink. *Mogę płacić kartą?*, Can I pay by card?
? "I want to sleep" | Chcę spać | Chcę śpię | Chcę śpi | After *chcę* the second verb stays in the infinitive: *spać*.
# acc.a
== Subject and object
In "Ania drinks coffee", Ania does something: she is the subject. The coffee is what she drinks: it is the direct object.
English shows this by order. Polish shows it with an ending. *Kawa* becomes *kawę*: *Ania pije kawę*.
These forms are called cases. The subject is in the nominative, *kawa*. The direct object is in the accusative, *kawę*.
? In "I can see a school", what is the direct object? | a school | I | see | The school is what I can see.
? Which is the accusative? | kawę | kawa | kawo | *Kawa* is the dictionary form, the nominative. In the accusative it ends in *-ę*.
== The accusative of a feminine noun: -a becomes -ę
*To jest kawa*, This is coffee. The coffee is only named: *kawa*.
*Piję kawę*, I drink coffee. The coffee is what I drink, so it is the direct object, in the accusative: *-a* becomes *-ę*.
? "I have a sister": *siostra* | Mam siostrę | Mam siostra | Mam siostrą | A sister is what I have: the direct object, so the accusative, *siostrę*.
== Its adjective: -a becomes -ą
*dobra kawa* becomes *dobrą kawę*. The adjective takes *-ą* and the noun *-ę*, so the two endings differ.
*Moja*, my, works in the same way: *moją siostrę*. *Ta*, this, is the exception: *tę kawę*.
? "I am reading a new book": *nowa książka* | Czytam nową książkę | Czytam nowę książkę | Czytam nową książką | Adjective *-ą*, noun *-ę*.
# acc.b
== Neuter nouns, and masculine things: no change
*To jest okno*, This is a window. *Widzę okno*, I can see a window. In a neuter noun the accusative is the same as the nominative.
A masculine noun for a thing (an inanimate noun) does not change either: *To jest dom*. *Widzę dom*.
? "I have a new house": *nowy dom* | Mam nowy dom | Mam nowego domu | Mam nowego dom | A house is a thing, so nothing changes.
== Masculine animate nouns, people and animals: -a and -ego
*To jest brat*, This is a brother. *Mam brata*, I have a brother. A masculine noun for a person or an animal is called animate. In the accusative it takes *-a*.
Its adjective takes *-ego*: *dobry lekarz* becomes *dobrego lekarza*.
So ask two questions about a masculine object. Is it alive? Then *-ego* and *-a*. Is it a thing? Then no change.
? "I know a good doctor": *dobry lekarz* | Znam dobrego lekarza | Znam dobry lekarz | Znam dobrą lekarza | A doctor is a person: *-ego* on the adjective, *-a* on the noun.
? Which one changes as an object? | kot (cat) | stół (table) | telefon (phone) | A cat is alive: *widzę kota*. Things keep the same form.
== A vowel that drops out
Some nouns lose a vowel before the ending: *pies*, dog, becomes *psa*; *dziadek*, grandfather, becomes *dziadka*.
? "I have a dog" | Mam psa | Mam pies | Mam piesa | The *ie* of *pies* drops out before the ending *-a*.
# acc.c
== Ordering: poproszę
*Poproszę* means "please may I have". What you ask for is the direct object, so it is in the accusative.
*herbata* becomes *Poproszę herbatę*. *Sok* is a thing, so it stays: *Poproszę sok*.
? "A water, please": *woda* | Poproszę wodę | Poproszę woda | Poproszę wodą | What you order is the direct object, in the accusative: *-a* becomes *-ę*.
== Waiting for: czekać na
English says "wait for". Polish says *czekać na*, and *na* here takes the accusative.
*Czekam na siostrę*, I am waiting for my sister. *Czekam na autobus*, I am waiting for the bus: a bus is a thing, so it stays the same.
? "I am waiting for Ania" | Czekam na Anię | Czekam Anię | Czekam na Ania | The verb needs *na*, and after it the name is in the accusative: *Anię*.
== Object pronouns in the accusative: me, you, him, her
| Singular | after a verb | after *na* |
| me | *mnie* | *mnie* |
| you | *cię* | *ciebie* |
| him | *go* | *niego* |
| her | *ją* | *nią* |
*Znam go*, I know him. *Czekam na niego*, I am waiting for him. After a preposition "him" and "her" begin with *n*.
? "I know her" | Znam ją | Znam nią | Znam ona | After a verb "her" is *ją*. *Nią* is used only after a preposition.
? "I am waiting for him" | Czekam na niego | Czekam na go | Czekam na on | *Na* is a preposition, so the form begins with *n*: *niego*.
# ins.a
== A new ending: the instrumental
Polish has a case for "by means of" and "with". It is called the instrumental. These are its endings.
| | Nominative | Instrumental |
| masculine, neuter | *student* | *studentem* |
| feminine | *studentka* | *studentką* |
After *k* and *g* the ending is *-iem*: *Polak*, *Polakiem*.
? The instrumental of *lekarka*, a woman doctor | lekarką | lekarkę | lekarkem | A feminine noun takes *-ą*. *Lekarkę* is the accusative, for a direct object.
== I am a teacher
After *być*, what someone is goes in the instrumental: *Jestem studentem*, I am a student (a man). *Jestem studentką*, I am a student (a woman).
It is as if you said "I serve as a student".
? "Ewa is a teacher": *nauczycielka* | Ewa jest nauczycielką | Ewa jest nauczycielka | Ewa jest nauczycielkę | What someone is, after *jest*, is in the instrumental: *-ą*.
== But not after to jest, or with an adjective alone
*To jest Ewa. To jest nauczycielka.* After *to jest* the noun stays in the nominative.
An adjective alone also stays: *Jestem zmęczony*, I am tired.
? "This is a doctor" (a man) | To jest lekarz | To jest lekarzem | To lekarzem | After *to jest* there is no change.
# ins.b
== With: z
*Z* followed by the instrumental means "with", in company or together: *kawa z mlekiem*, coffee with milk.
*mleko* becomes *mlekiem*, because *k* is followed by *-iem*. *Cytryna*, lemon, becomes *cytryną*: *herbata z cytryną*.
? "with my sister": *siostra* | z siostrą | z siostrę | z siostra | The preposition *z*, meaning "with", takes the instrumental: *-ą*.
== Pronouns in the instrumental: with me, with you
| with me | *ze mną* |
| with you | *z tobą* |
| with him | *z nim* |
| with her | *z nią* |
*Ze* is *z* with an e added, to make *ze mną* easy to say.
? "with him" | z nim | z niego | z go | After *z* meaning "with", "him" is *nim*.
# ins.c
== By bus, with a pen: no preposition
For the means that you use, Polish needs only the ending, with no word for "by" or "with".
*Jadę autobusem*, I am going by bus. *Piszę długopisem*, I am writing with a pen.
Compare company: *Jadę z siostrą*, I am going with my sister. A person goes with you, so *z* is needed.
? "I am going by train": *pociąg* | Jadę pociągiem | Jadę z pociągiem | Jadę pociąg | The train is the means, so there is no *z*. After *g* the ending is *-iem*.
? "I am going with Tomek" | Jadę z Tomkiem | Jadę Tomkiem | Jadę z Tomek | Tomek is company, not the means, so *z* is needed.
== Where something is
*Przed* (in front of), *za* (behind), *nad* (above), *pod* (under) and *między* (between) take the instrumental when they say where something is.
*Samochód jest przed domem*, The car is in front of the house.
? "under the table": *stół* | pod stołem | pod stół | pod stołu | It says where something is, so the instrumental: *stołem*.
`);
