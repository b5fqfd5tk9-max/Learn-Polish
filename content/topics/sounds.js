/* Sounds and spelling. The formats are explained at the top of js/engine.js. */
TOPICS.sounds = {
  title: 'Sounds and spelling',
  desc: 'How to read any Polish word aloud: the special letters, the pairs of letters, the soft consonants and the stress.',
  latin: pl('<strong>Latin comparison.</strong> As with classical Latin, you say what you see, and almost every letter has one value. *C* is the main trap: it is never "k", but always "ts", as German speakers traditionally say the c of Cicero. Latin stress depends on the length of the next-to-last syllable; Polish stress simply falls there.'),
  sections: [
    { h: 'Letters that surprise', html: pl(`<p>Polish uses the Latin alphabet with nine extra letters: *ą, ć, ę, ł, ń, ó, ś, ź, ż*. The spelling is regular, so once you know the letters you can read any word. These are the ones that differ from English:</p>`) + nt(['Letter', 'Sound', 'Example'], [
      ['*w*', 'v, as in "van"', '*woda* (water)'], ['*ł*', 'w, as in "wet"', '*mały* (small)'], ['*j*', 'y, as in "yes"', '*język* (language)'], ['*c*', 'ts, as in "cats"', '*cukier* (sugar)'],
      ['*y*', 'close to the i in "bit"', '*syn* (son)'], ['*i*', 'ee, as in "see", but shorter', '*kino* (cinema)'], ['*u*, *ó*', 'oo, the same sound for both', '*zupa* (soup), *stół* (table)'],
      ['*ą*', 'a nasal o, as in French "bon"', '*mąż* (husband)'], ['*ę*', 'a nasal e, as in French "vin"', '*język* (language)']]) + pl(`<p>*A, e, o* are short and clear, as in Italian or Latin. *R* is rolled. *G* is always hard, as in "get".</p>`) },
    { h: 'Two letters, one sound', html: nt(['Letters', 'Sound', 'Example'], [
      ['*sz*', 'like "sh", but harder', '*szkoła* (school)'], ['*cz*', 'like "ch" in "church", but harder', '*czas* (time)'], ['*rz*, *ż*', 'like the s in "measure"; both sound the same', '*morze* (sea), *żona* (wife)'],
      ['*ch*, *h*', 'like "h", a little rougher; both sound the same', '*chleb* (bread), *herbata* (tea)'], ['*dz*', 'like "ds" in "beds"', '*bardzo* (very)'], ['*dż*', 'like "j" in "jam"', '*dżem* (jam)']]) + pl(`<p>After *p, t, k* and *ch* the letters *rz* sound like *sz*: *przepraszam* (excuse me), *krzesło* (chair).</p><p>Where two spellings sound the same, the spelling has to be learned with the word. Related words help: *stół* has *ó* because its plural is *stoły*.</p>`) },
    { h: 'Soft consonants', html: pl(`<p>*Ś, ć, ź, dź, ń* are made with the middle of the tongue raised, as if you were about to say "ee". They are softer and higher than *sz, cz, ż, dż*.</p>`) + nt(['Letter', 'Sound', 'Example'], [
      ['*ś*', 'a very soft "sh"', '*śniadanie* (breakfast)'], ['*ć*', 'a very soft "ch"', '*cześć* (hi)'], ['*ź*', 'a very soft "zh"', '*źle* (badly)'], ['*dź*', 'a very soft "j"', '*niedźwiedź* (bear)'], ['*ń*', '"ny", as in "canyon"', '*dzień* (day)']]) + pl(`<p>Before a vowel the mark is not written. An *i* does its work instead: *si, ci, zi, dzi, ni*. Before *a, ą, e, ę, o, u* that *i* is only a sign and is not heard: *siostra* (sister) has two syllables, *dziękuję* (thank you) three. When *i* is the only vowel it is also heard: *zima* (winter).</p>`) },
    { h: 'Stress and the ends of words', html: pl(`<ul>
<li>The stress is on the next-to-last syllable: her-<b>ba</b>-ta, na-u-<b>czy</b>-ciel. When a word grows, the stress moves with it: na-u-czy-<b>cie</b>-lem.</li>
<li>A few words of foreign origin are stressed one syllable earlier: <b>mu</b>-zy-ka (music), A-<b>me</b>-ry-ka (America).</li>
<li>At the end of a word, voiced consonants lose their voice: *b* sounds like *p* (*chleb*), *d* like *t* (*obiad*), *g* like *k* (*pociąg*), *w* like *f* (*Kraków*), *ż* and *rz* like *sz* (*mąż, lekarz*).</li>
<li>*Ę* at the end of a word is usually said as a plain *e*: *proszę, imię*. *Ą* keeps its nasal sound.</li>
<li>Inside a word, before *p, b* or *t, d, c, k, g*, the nasal letters are said as a vowel and an *m* or *n*: *pociąg* is said as if it were written *pocionk*.</li>
</ul>`) },
  ],
  groups: { le: 'Letters', di: 'Pairs of letters', so: 'Soft consonants', st: 'Stress', en: 'Ends of words' },
  spell: true,
  lines: [
    ['le', 'c', '___oda', '', 'water: the first sound is an English v', 'w', 'v|ł|f', 'Polish writes the sound v with w. It has no letter v of its own.'],
    ['le', 'c', 'ma___y', '', 'small: the middle sound is an English w', 'ł', 'l|w|u', 'Ł is the sound of English w. An l without the stroke is an ordinary l.'],
    ['le', 'c', '___abłko', '', 'apple: it begins like English "yes"', 'j', 'y|i|g', 'J is the sound of English y. Polish y is a vowel.'],
    ['le', 'c', '___ukier', '', 'sugar: it begins with "ts"', 'c', 's|k|ts', 'C on its own is always "ts", never "k" or "s".'],
    ['le', 'c', 's___n', '', 'son: the vowel is close to the one in "bit"', 'y', 'i|e|u', 'Y is close to the i in "bit". I is "ee", as in kino.'],
    ['le', 'c', 'st___ł', '', 'table: the vowel is "oo", and the plural is stoły', 'ó', 'u|o|ł', 'Ó sounds exactly like u. Here the plural stoły, with o, shows that the spelling is ó.'],
    ['le', 'c', 'k___chnia', '', 'kitchen: the vowel is "oo", and no related word has o', 'u', 'ó|o|y', 'U and ó sound the same. U is the usual spelling.'],
    ['le', 'c', 'm___ż', '', 'husband: the vowel is a nasal o', 'ą', 'ę|a|o', 'Ą is a nasal o, not a nasal a: it is like French "on".'],
    ['le', 'c', 'j___zyk', '', 'language: the vowel is a nasal e', 'ę', 'ą|e|en', 'Ę is a nasal e. Here it is said almost like "en".'],
    ['le', 'c', 'mas___o', '', 'butter: the sound before the o is an English w', 'ł', 'l|w|u', 'Ł is the sound of English w, also after another consonant.'],
    ['le', 'c', 'her___ata', '', 'tea: an ordinary b', 'b', 'p|w|d', 'B is as in English, except at the end of a word.'],
    ['le', 'c', 'k___no', '', 'cinema: the vowel is "ee"', 'i', 'y|e|ee', 'I is "ee". Y would be the vowel of "bit".'],
    ['le', 'e', 'ogr___d', '', 'garden: the vowel is "oo", and the plural is ogrody', 'ó', 'u|o|ą', 'The plural ogrody has o, so the singular is spelt with ó.'],
    ['le', 'e', 'kolac___a', '', 'supper: it ends with the sound "tsya"', 'j', 'i|y|ij', 'After c, s and z the ending is spelt -ja: kolacja, lekcja, restauracja.'],
    ['di', 'c', '___koła', '', 'school: it begins like a hard "sh"', 'sz', 'sh|ś|cz', 'Sz is a hard "sh". Polish does not use the letters sh for it.'],
    ['di', 'c', '___as', '', 'time: it begins like a hard "ch" in "church"', 'cz', 'ch|ć|sz', 'Cz is a hard "ch" as in "church". The Polish letters ch are the sound h.'],
    ['di', 'c', 'mo___e', '', 'sea: the sound of s in "measure"; the related Latin word is mare, with r', 'rz', 'ż|sz|z', 'Rz and ż sound the same. Rz is common where related words, here Latin mare, have r.'],
    ['di', 'c', '___ona', '', 'wife: it begins with the sound of s in "measure", written with one letter', 'ż', 'rz|z|ź', 'Ż, with a dot, is the same sound as rz.'],
    ['di', 'c', '___leb', '', 'bread: it begins with a rough h, written with two letters', 'ch', 'h|k|cz', 'Ch and h sound the same. Ch is the more common spelling.'],
    ['di', 'c', '___erbata', '', 'tea: the h is written with one letter', 'h', 'ch|k|g', 'H is found mostly in words from other languages: herbata, hotel, historia.'],
    ['di', 'c', 'bar___o', '', 'very: the sound "ds" in "beds"', 'dz', 'ds|c|z', 'Dz is one sound, the voiced partner of c.'],
    ['di', 'c', '___em', '', 'jam: it begins as in English', 'dż', 'j|dz|cz', 'Dż is the sound of English j. It is rare and found mostly in borrowed words.'],
    ['di', 'c', 'k___esło', '', 'chair: after k it sounds like sz, but it is written with two letters that include r', 'rz', 'sz|ż|r', 'After p, t, k and ch, rz sounds like sz.'],
    ['di', 'c', 'p___epraszam', '', 'excuse me: after p it sounds like sz', 'rz', 'sz|ż|r', 'The spelling after p is rz, though the sound is sz.'],
    ['di', 'c', 'pro___ę', '', 'please: the sound is a hard "sh"', 'sz', 'sh|ś|rz', 'Sz is a hard "sh".'],
    ['di', 'e', 'mę___yzna', '', 'man: the sound is a hard "ch"', 'żcz', 'szcz|cz|rzcz', 'Mężczyzna comes from mąż, so ż is kept before cz.'],
    ['di', 'e', 'leka___', '', 'doctor: at the end of the word it sounds like sz', 'rz', 'sz|ż|r', 'Rz loses its voice at the end of a word, but the spelling stays: lekarz, lekarza.'],
    ['so', 'c', 'cze___ć', '', 'hi: a very soft "sh"', 'ś', 'sz|s|si', 'Before a consonant the soft s is written ś.'],
    ['so', 'c', 'cześ___', '', 'hi: a very soft "ch"', 'ć', 'cz|c|ci', 'At the end of a word the soft c is written ć.'],
    ['so', 'c', 'dzie___', '', 'day: it ends like the "ny" in "canyon"', 'ń', 'n|ni|ny', 'At the end of a word the soft n is written ń.'],
    ['so', 'c', '___ostra', '', 'sister: a soft "sh" before a vowel', 'si', 'ś|sz|s', 'Before a vowel the soft s is written si. The i is not heard separately.'],
    ['so', 'c', '___asto', '', 'cake: a soft "ch" before a vowel', 'ci', 'ć|cz|c', 'Before a vowel the soft c is written ci.'],
    ['so', 'c', '___ecko', '', 'child: a soft "j" before a vowel', 'dzi', 'dź|dż|dz', 'Before a vowel the soft dz is written dzi.'],
    ['so', 'c', '___le', '', 'badly: a very soft "zh"', 'ź', 'ż|zi|z', 'Before a consonant the soft z is written ź.'],
    ['so', 'c', '___niadanie', '', 'breakfast: a very soft "sh"', 'ś', 'si|sz|s', 'Before a consonant the soft s is written ś.'],
    ['so', 'c', '___ma', '', 'winter: a soft "zh", then "ee"', 'zi', 'ź|zy|ży', 'The i softens the z and is also the vowel of the syllable.'],
    ['so', 'c', '___ękuję', '', 'thank you: a soft "j" before a vowel', 'dzi', 'dź|dż|dz', 'Before a vowel the soft dz is written dzi: dziękuję has three syllables.'],
    ['so', 'c', 'bab___a', '', 'grandmother: a soft "ch" before a vowel', 'ci', 'ć|cz|c', 'Before a vowel the soft c is written ci.'],
    ['so', 'c', 'ko___', '', 'horse: it ends like the "ny" in "canyon"', 'ń', 'n|ni|ny', 'At the end of a word the soft n is written ń.'],
    ['so', 'e', 'zdję___e', '', 'photograph: a soft "ch" before a vowel', 'ci', 'ć|cz|c', 'Before a vowel the soft c is written ci.'],
    ['so', 'e', 'ko___ciół', '', 'church: a very soft "sh"', 'ś', 'si|sz|s', 'Before a consonant, here ci, the soft s is written ś.'],
  ],
  more: () => [
    ...[['ka-wa', 'coffee', 'ka'], ['her-ba-ta', 'tea', 'ba'], ['na-u-czy-ciel', 'teacher', 'czy'], ['Pol-ska', 'Poland', 'Pol'], ['re-stau-ra-cja', 'restaurant', 'ra'], ['dzię-ku-ję', 'thank you', 'ku'], ['sa-mo-chód', 'car', 'mo'], ['ko-bie-ta', 'woman', 'bie'], ['cze-ko-la-da', 'chocolate', 'la'], ['miesz-ka-nie', 'flat', 'ka'], ['mu-zy-ka', 'music', 'mu', 'e']]
      .flatMap(([w, en, a, l], n) => { const b = { lvl: l || 'c', grp: 'st', gloss: en, answers: [a], say: w.replace(/-/g, ''), explain: l ? 'An exception: words in -yka and -ika are stressed on the third syllable from the end.' : 'The stress is on the next-to-last syllable: ' + w.split('-').map((x, i, A) => i === A.length - 2 ? x.toUpperCase() : x).join('-') + '.' }, o = w.split('-').filter(x => x !== a);
        return [Object.assign({ id: 'st:' + n, type: 'mk', prompt: 'Write the stressed syllable: ' + w, wrong: o }, b), Object.assign({ id: 'sc:' + n, type: 'id', prompt: 'Which syllable is stressed? ' + w, choices: w.split('-') }, b)]; }),
    ...[['chleb', 'bread', 'p', 'b|w|f', 'B at the end of a word sounds like p.'], ['Kraków', 'Krakow', 'f', 'w|v|u', 'W at the end of a word sounds like f.'], ['obiad', 'dinner', 't', 'd|c|cz', 'D at the end of a word sounds like t.'], ['pociąg', 'train', 'k', 'g|ch|n', 'G at the end of a word sounds like k.'], ['mąż', 'husband', 'sz', 'ż|z|s', 'Ż at the end of a word sounds like sz.'], ['samochód', 'car', 't', 'd|c|dz', 'D at the end of a word sounds like t.'], ['lekarz', 'doctor', 'sz', 'rz|z|r', 'Rz at the end of a word sounds like sz.', 'e']]
      .flatMap(([w, en, a, o, x, l], n) => { const b = { lvl: l || 'c', grp: 'en', gloss: en, answers: a === 'sz' ? ['sz'] : [a], say: w, explain: x + ' The spelling stays the same.' };
        return [Object.assign({ id: 'en:' + n, type: 'mk', prompt: 'Which Polish letter or letters does the last sound of ' + w + ' match?', wrong: o.split('|') }, b), Object.assign({ id: 'ec:' + n, type: 'id', prompt: 'Which Polish letter or letters does the last sound of ' + w + ' match?', choices: [a].concat(o.split('|')) }, b)]; }),
    ...[['w', 'v, as in "van"', 'w, as in "wet"|f, as in "fun"|oo, as in "food"', 'le', 'woda'], ['ł', 'w, as in "wet"', 'l, as in "let"|v, as in "van"|t, as in "ten"', 'le', 'mały'], ['c', 'ts, as in "cats"', 'k, as in "cat"|s, as in "city"|ch, as in "church"', 'le', 'cukier'], ['j', 'y, as in "yes"', 'j, as in "jam"|s, as in "measure"|h, as in "hat"', 'le', 'język'], ['ó', 'oo, the same as u', 'o, as in "got"|o, as in "go"|a nasal o', 'le', 'stół'],
      ['sz', 'a hard "sh"', 's, then z|a hard "ch"|z, as in "zoo"', 'di', 'szkoła'], ['cz', 'a hard "ch", as in "church"', 'ts, as in "cats"|a rough h|a hard "sh"', 'di', 'czas'], ['rz', 'the s of "measure"', 'r, then z|a rolled r|a hard "ch"', 'di', 'morze'], ['ch', 'a rough h', 'ch, as in "church"|k, as in "cat"|a hard "sh"', 'di', 'chleb'], ['dż', 'j, as in "jam"', 'ds, as in "beds"|d, then the vowel of "bit"|a hard "ch"', 'di', 'dżem']]
      .map(([l, a, o, g, w], n) => ({ id: 'so:' + n, type: 'id', lvl: 'c', grp: g, lang: 'en-GB', prompt: 'How is ' + l + ' said, as in ' + w + '?', answers: [a], choices: [a].concat(o.split('|')), explain: '', say: w })),
  ],
  models: [
    ['Dzień dobry. Proszę {herbatę}.', 'Good morning. A tea, please.', 'H is a rough h. Dz before i is soft.'],
    ['{Woda} jest zimna.', 'The water is cold.', 'W is an English v.'],
    ['To jest {mała szkoła}.', 'This is a small school.', 'Ł is an English w, and sz a hard "sh".'],
    ['{Cześć}! Jak się masz?', 'Hi! How are you?', 'Four consonants, two hard and two soft: cz, then ś and ć.'],
    ['{Dziękuję} bardzo.', 'Thank you very much.', 'The stress is on ku: dzię-KU-ję.'],
    ['Mój {mąż} lubi {chleb}.', 'My husband likes bread.', 'At the end of a word ż sounds like sz and b like p.'],
    ['{Przepraszam}, gdzie jest dworzec?', 'Excuse me, where is the station?', 'After p, rz sounds like sz.'],
    ['Moja {siostra} mieszka w {Krakowie}.', 'My sister lives in Krakow.', 'Si is a soft s: the i is not heard. In Krakowie the w is heard as v, because it is no longer last.'],
  ],
  reading: { title: 'signs in the street', lines: [
    ['', 'Tu jest {apteka}, a tam jest {sklep}.', 'Here is a chemist\'s, and there is a shop.'],
    ['', 'To jest stary [kościół|church] i mały [rynek|market square].', 'This is an old church and a small market square.'],
    ['', 'Gdzie jest dworzec? Dworzec jest tam.', 'Where is the station? The station is there.'],
    ['', 'Tu jest restauracja, kawiarnia i hotel.', 'Here is a restaurant, a café and a hotel.'],
    ['', 'Szkoła jest duża, a muzeum jest małe.', 'The school is large, and the museum is small.'],
    ['', 'Dziękuję, do widzenia!', 'Thank you, goodbye!']],
  questions: [
    ['Which of these is a chemist\'s?', 'apteka', ['sklep', 'rynek', 'dworzec'], 'Apteka comes, like English "apothecary", from Greek.'],
    ['What is said about the church?', 'It is old', ['It is small', 'It is large', 'It is closed'], 'Stary kościół: an old church.'],
    ['Which building is large?', 'The school', ['The museum', 'The hotel', 'The station'], 'Szkoła jest duża.']] },
  writing: [
    ['Good morning.', ['Dzień dobry.'], 'One greeting serves for the morning and the afternoon.'],
    ['Thank you very much.', ['Dziękuję bardzo.', 'Bardzo dziękuję.'], 'Both orders are used.'],
    ['Excuse me, where is the station?', ['Przepraszam, gdzie jest dworzec?', 'Przepraszam, gdzie jest stacja?'], 'Dworzec is a large railway station. Stacja is also used, for smaller ones.'],
    ['Hi! How are you?', ['Cześć! Jak się masz?', 'Cześć, co słychać?'], 'Jak się masz? is a real question to a friend. Co słychać? is "What is new?".'],
    ['Goodbye.', ['Do widzenia.'], ''],
  ],
  understand: [
    ['Which two Polish spellings sound exactly the same?', 'ó and u', ['ł and l', 'y and i', 'ś and sz'], 'The other pairs that sound the same are rz and ż, and ch and h.'],
    ['Where is the stress in most Polish words?', 'On the next-to-last syllable', ['On the first syllable', 'On the last syllable', 'On the longest syllable'], 'It moves when an ending adds a syllable.'],
    ['Why is siostra not written śostra?', 'Before a vowel, a soft consonant is shown by i, not by the mark', ['The s is hard in this word', 'The mark is used only in capitals', 'The i is stressed'], 'Ś, ć, ź, dź, ń stand before consonants and at the end of words; si, ci, zi, dzi, ni stand before vowels.'],
    ['What happens to the b of chleb?', 'It sounds like p, because it is the last sound of the word', ['It is not said at all', 'It sounds like v', 'It is said twice'], 'In the longer form chleba it is an ordinary b again.'],
    ['Which letter is an English w sound?', 'ł', ['w', 'u', 'v'], 'Polish w is the sound of English v.'],
    ['Which two of these sound exactly the same?', 'rz and ż', ['sz and ś', 'cz and ć', 'c and k'], 'Morze (sea) and może (perhaps) are said in the same way.'],
  ],
};
