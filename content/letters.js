/* Quick questions on the letters (js/quick.js). One line for each letter or group:
   letters | sound | three other sounds, separated by ; | why | example | its English | three other letters for the question the other way round, or - for none.
   Sounds alike in Polish (ż and rz, ó and u, ch and h, ś and si) are never set against each other, and neither is a sound that a letter has only in some places
   (w is "f" at the end of a word). Nothing in the wording of the right sound may give it away. The key is the letter: never change one. */
const LETTERS = `
w|v, as in van|w, as in water;b, as in bat;oo, as in food|Polish w is the sound of an English v. The sound of an English w is written ł.|woda|water|ł;b;m
ł|w, as in water|l, as in lamp;t, as in top;v, as in van|The stroke through the l turns it into an English w.|mały|small|w;l;j
j|y, as in yes|j, as in jam;zh, as in measure;h, as in hat|Polish j is the y of "yes", never the j of "jam".|język|language|y;g;h
c|ts, as in cats|k, as in kite;s, as in sit;ch, as in chat|On its own, c is "ts", also at the beginning of a word. It is never "k".|cukier|sugar|s;cz;k
g|g, as in get|j, as in jam;zh, as in measure;y, as in yes|G is the hard g of "get", also before e and i. It is never the j of "jam".|gazeta|newspaper|-
y|i, as in bit|ee, as in feet;y, as in yes;eye, as in time|Y is a vowel, close to the short i of "bit".|syn|son|i;e;j
i|ee, as in feet|i, as in bit;eye, as in time;e, as in bed|The letter i is "ee". The short sound of "bit" is written y.|kino|cinema|y;e;j
ó|oo, as in food|o, as in hot;oh, as in go;aw, as in saw|Ó sounds exactly like u. The mark does not make a longer o.|stół|table|o;ą;y
ą|o through the nose|a through the nose;e through the nose;a, as in father|It is written with an a, but the vowel is an o, as in the French "bon".|mąż|husband|ę;a;o
ę|e through the nose|o through the nose;a through the nose;ee, as in feet|It is an e through the nose. At the end of a word it is usually a plain e.|mięso|meat|ą;e;y
ń|ny, as in canyon|n, as in net;ng, as in sing;m, as in map|The mark makes the n soft, as if a short y followed it.|koń|horse|n;m;j
ż|zh, as in measure|z, as in zoo;j, as in jam;ch, as in chat|The dot makes it the sound in the middle of "measure", a little harder than in English. Rz sounds the same.|żona|wife|z;sz;dż
rz|zh, as in measure|r, as in red;r and then z;z, as in zoo|The two letters are one sound, the same as ż.|morze|sea|r;sz;dz
sz|sh, as in ship|s, as in sit;z, as in zoo;ch, as in chat|The two letters are one sound, a little harder than the English "sh".|szkoła|school|s;cz;c
cz|ch, as in chat|sh, as in ship;ts, as in cats;k, as in kite|The two letters are one sound, a little harder than the English "ch".|czas|time|c;sz;k
dż|j, as in jam|d, as in dog;z, as in zoo;zh, as in measure|D and ż together are the j of "jam".|dżem|jam|dz;ż;d
dz|ds, as in beds|j, as in jam;d, as in dog;z, as in zoo|D and z are said together, as at the end of "beds".|bardzo|very|dż;z;d
ch|h, as in hat|ch, as in chat;k, as in kite;sh, as in ship|Ch is an h, a little rougher than in English. The sound of "chat" is written cz.|chleb|bread|cz;k;sz
ś|sh, but softer|sh, but harder;s, as in sit;ch, but softer|The tongue is raised as if to say "ee". The harder "sh" is written sz.|śniadanie|breakfast|sz;s;ć
ć|ch, but softer|ch, but harder;ts, as in cats;k, as in kite|The tongue is raised as if to say "ee". The harder "ch" is written cz.|być|to be|cz;c;ś
ź|zh, but softer|zh, but harder;z, as in zoo;j, but softer|The tongue is raised as if to say "ee". The harder sound is written ż, with a dot.|źle|badly|ż;z;dz
dź|j, but softer|j, but harder;ds, as in beds;zh, but softer|The tongue is raised as if to say "ee". The harder sound is written dż, with a dot.|niedźwiedź|bear|dż;dz;ć
si + vowel|sh, but softer|s, as in sit;z, as in zoo;ch, but softer|Before a vowel, si is another way to write ś. The i only shows that the s is soft.|siostra|sister|-
ci + vowel|ch, but softer|k, as in kite;ts, as in cats;s, as in sit|Before a vowel, ci is another way to write ć. The i only shows that the c is soft.|ciasto|cake|-
zi + vowel|zh, but softer|z, as in zoo;ts, as in cats;j, but softer|Before a vowel, zi is another way to write ź. The i only shows that the z is soft.|zielony|green|-
dzi + vowel|j, but softer|d, as in dog;ds, as in beds;z, as in zoo|Before a vowel, dzi is another way to write dź. The i only shows that the sound is soft.|dziecko|child|-
`.trim().split('\n').map(l => { const [k, sound, other, why, pl, en, back] = l.split('|'); return { k, sound, other: other.split(';'), why, pl, en, back: back === '-' ? null : back.split(';') }; });
