/* One short sentence for each word of content/vocab.js, shown when the word is first met. A line: word | Polish | English.
   {x} is the word in the sentence, in the form it needs there. Every word used must be in the word list or content/lexicon.js.
   Written for this app; not yet checked by a native speaker. */
const EXAMPLES = (function () {
const LIST = `
tak|{Tak}, mam czas.|Yes, I have time.
nie|{Nie}, dziękuję.|No, thank you.
cześć|{Cześć}, Aniu!|Hi, Ania!
dzień dobry|{Dzień dobry}, poproszę kawę.|Good morning, a coffee, please.
dobry wieczór|{Dobry wieczór}, czy ten stolik jest wolny?|Good evening, is this table free?
do widzenia|Dziękuję, {do widzenia}!|Thank you, goodbye!
dobranoc|{Dobranoc}! Idę już spać.|Good night! I am going to sleep now.
proszę|Kawę z mlekiem, {proszę}.|A coffee with milk, please.
dziękuję|{Dziękuję}, to wszystko.|Thank you, that is all.
przepraszam|{Przepraszam}, gdzie jest bank?|Excuse me, where is the bank?
kto|{Kto} to jest?|Who is this?
co|{Co} robisz?|What are you doing?
gdzie|{Gdzie} jest mój telefon?|Where is my phone?
skąd|{Skąd} jesteś?|Where are you from?
kiedy|{Kiedy} masz czas?|When do you have time?
jak|{Jak} się masz?|How are you?
ile|{Ile} masz lat?|How old are you? (How many years do you have?)
dlaczego|{Dlaczego} nie śpisz?|Why are you not asleep?
oczywiście|{Oczywiście}, mam czas.|Of course, I have time.
miło mi|{Miło mi}, jestem Ania.|Pleased to meet you, I am Ania.
może|{Może} jutro?|Perhaps tomorrow?
świetnie|{Świetnie}, mam czas!|Great, I have time!
rodzina|To jest moja {rodzina}.|This is my family.
mama|Moja {mama} jest lekarką.|My mum is a doctor.
tata|Mój {tata} dobrze gotuje.|My dad cooks well.
matka|{Matka} kocha syna.|The mother loves her son.
ojciec|Mój {ojciec} jest wysoki.|My father is tall.
brat|Mój {brat} ma psa.|My brother has a dog.
siostra|Moja {siostra} mieszka w Londynie.|My sister lives in London.
syn|Mój {syn} jest mały.|My son is little.
córka|Moja {córka} lubi muzykę.|My daughter likes music.
babcia|{Babcia} pije herbatę.|Grandmother is drinking tea.
dziadek|{Dziadek} czyta gazetę.|Grandfather is reading the newspaper.
mąż|Mój {mąż} jest Polakiem.|My husband is a Pole.
żona|Moja {żona} jest Polką.|My wife is a Pole.
dziecko|{Dziecko} śpi.|The child is asleep.
kolega|To jest mój {kolega} Tomek.|This is my friend Tomek.
koleżanka|Moja {koleżanka} pracuje w szkole.|My friend works in a school.
przyjaciel|Marek to mój {przyjaciel}.|Marek is my close friend.
przyjaciółka|Ewa to moja {przyjaciółka}.|Ewa is my close friend.
chłopak|Ten {chłopak} jest bardzo miły.|This boy is very kind.
dziewczyna|Ta {dziewczyna} mówi po angielsku.|This girl speaks English.
kobieta|Ta {kobieta} jest lekarką.|This woman is a doctor.
mężczyzna|Kim jest ten {mężczyzna}?|Who is this man?
człowiek|To dobry {człowiek}.|He is a good person.
pan|Czy {pan} mówi po angielsku?|Do you speak English? (to a man)
pani|Czy {pani} ma czas?|Do you have time? (to a woman)
imię|Masz ładne {imię}.|You have a pretty name.
nazwisko|To moje {nazwisko}.|This is my surname.
pies|Nasz {pies} jest stary.|Our dog is old.
kot|Mój {kot} jest czarny.|My cat is black.
Polska|{Polska} jest piękna.|Poland is beautiful.
Anglia|{Anglia} to ciekawy kraj.|England is an interesting country.
Polak|Mój kolega to {Polak}.|My friend is a Pole.
Polka|Ania to {Polka}.|Ania is a Pole.
Anglik|Robin to {Anglik}.|Robin is an Englishman.
Angielka|Emma to {Angielka}.|Emma is an Englishwoman.
Szkot|Mój sąsiad to {Szkot}.|My neighbour is a Scotsman.
Szkotka|Moja sąsiadka to {Szkotka}.|My neighbour is a Scotswoman.
Amerykanin|Ten student to {Amerykanin}.|This student is an American.
Amerykanka|Ta studentka to {Amerykanka}.|This student is an American.
Niemiec|Ten inżynier to {Niemiec}.|This engineer is a German.
Niemka|Moja koleżanka to {Niemka}.|My friend is a German.
Warszawa|{Warszawa} to duże miasto.|Warsaw is a large city.
Kraków|{Kraków} jest bardzo ładny.|Krakow is very pretty.
Londyn|Znam {Londyn} bardzo dobrze.|I know London very well.
kraj|Polska to ładny {kraj}.|Poland is a pretty country.
miasto|To {miasto} jest bardzo stare.|This town is very old.
język|Polski to trudny {język}.|Polish is a difficult language.
polski|Lubię {polski} chleb.|I like Polish bread.
angielski|To jest {angielski} film.|This is an English film.
kawa|Ta {kawa} jest dobra.|This coffee is good.
herbata|{Herbata} jest gorąca.|The tea is hot.
woda|{Woda} jest zimna.|The water is cold.
sok|Ten {sok} jest smaczny.|This juice is tasty.
mleko|{Mleko} jest w kuchni.|The milk is in the kitchen.
piwo|To {piwo} jest zimne.|This beer is cold.
wino|Lubię czerwone {wino}.|I like red wine.
chleb|Ten {chleb} jest świeży.|This bread is fresh.
bułka|Ta {bułka} jest świeża.|This bread roll is fresh.
masło|Gdzie jest {masło}?|Where is the butter?
ser|Lubię polski {ser}.|I like Polish cheese.
szynka|Ta {szynka} jest smaczna.|This ham is tasty.
jajko|Jem {jajko} na śniadanie.|I eat an egg for breakfast.
zupa|{Zupa} jest bardzo gorąca.|The soup is very hot.
mięso|Mój pies lubi {mięso}.|My dog likes meat.
ryba|Ta {ryba} jest świeża.|This fish is fresh.
ryż|Gotuję {ryż}.|I am cooking rice.
sałatka|Ta {sałatka} jest zdrowa.|This salad is healthy.
jabłko|To {jabłko} jest zielone.|This apple is green.
cytryna|Ta {cytryna} jest żółta.|This lemon is yellow.
ciasto|Babcia robi dobre {ciasto}.|Grandmother makes good cake.
sernik|Ten {sernik} jest bardzo smaczny.|This cheesecake is very tasty.
czekolada|Gorąca {czekolada} jest bardzo smaczna.|Hot chocolate is very tasty.
cukier|Czy to jest {cukier}?|Is this sugar?
sól|Gdzie jest {sól}?|Where is the salt?
śniadanie|Jem teraz {śniadanie}.|I am eating breakfast now.
obiad|Mama gotuje {obiad}.|Mum is cooking dinner.
kolacja|{Kolacja} jest wieczorem.|Supper is in the evening.
kawiarnia|Tutaj jest dobra {kawiarnia}.|There is a good café here.
restauracja|Ta {restauracja} jest droga.|This restaurant is expensive.
kelner|{Kelner} jest zajęty.|The waiter is busy.
kelnerka|Ta {kelnerka} jest bardzo miła.|This waitress is very kind.
rachunek|Poproszę {rachunek}.|The bill, please.
szklanka|Ta {szklanka} jest duża.|This glass is large.
filiżanka|Ta {filiżanka} jest mała.|This cup is small.
butelka|Ta {butelka} jest zielona.|This bottle is green.
dom|Mamy nowy {dom}.|We have a new house.
mieszkanie|Twoje {mieszkanie} jest ładne.|Your flat is pretty.
pokój|Mój {pokój} jest mały.|My room is small.
kuchnia|Nasza {kuchnia} jest nowa.|Our kitchen is new.
łazienka|Gdzie jest {łazienka}?|Where is the bathroom?
okno|To {okno} jest duże.|This window is large.
drzwi|Gdzie są {drzwi}?|Where is the door?
stół|Mamy duży {stół}.|We have a large table.
krzesło|To {krzesło} jest wolne.|This chair is free.
łóżko|Moje {łóżko} jest małe.|My bed is small.
lampa|Ta {lampa} jest stara.|This lamp is old.
książka|Ta {książka} jest ciekawa.|This book is interesting.
gazeta|Gdzie jest moja {gazeta}?|Where is my newspaper?
telefon|Mam nowy {telefon}.|I have a new phone.
komputer|Mój {komputer} jest wolny.|My computer is slow.
klucz|Gdzie jest mój {klucz}?|Where is my key?
zegarek|To jest ładny {zegarek}.|This is a pretty watch.
torba|Twoja {torba} jest tutaj.|Your bag is here.
zdjęcie|To jest stare {zdjęcie}.|This is an old photograph.
list|Piszę długi {list}.|I am writing a long letter.
film|Oglądam ciekawy {film}.|I am watching an interesting film.
muzyka|Ta {muzyka} jest piękna.|This music is beautiful.
ogród|Babcia ma piękny {ogród}.|Grandmother has a beautiful garden.
prezent|Kupuję {prezent}.|I am buying a present.
samochód|Mój {samochód} jest czerwony.|My car is red.
rower|Masz nowy {rower}?|Do you have a new bicycle?
praca|Moja {praca} jest ciekawa.|My work is interesting.
szkoła|To jest moja {szkoła}.|This is my school.
uniwersytet|Ten {uniwersytet} jest bardzo stary.|This university is very old.
lekcja|Ta {lekcja} jest łatwa.|This lesson is easy.
nauczyciel|Mój {nauczyciel} mówi wolno.|My teacher speaks slowly.
nauczycielka|Nasza {nauczycielka} jest miła.|Our teacher is kind.
lekarz|Ten {lekarz} jest młody.|This doctor is young.
lekarka|{Lekarka} ma teraz przerwę.|The doctor is having a break now.
student|Ten {student} dużo czyta.|This student reads a lot.
studentka|{Studentka} czeka na autobus.|The student is waiting for the bus.
inżynier|Ten {inżynier} dużo pracuje.|This engineer works a lot.
muzyk|Ten {muzyk} świetnie gra.|This musician plays very well.
kucharz|Nasz {kucharz} dobrze gotuje.|Our cook cooks well.
słowo|To {słowo} jest trudne.|This word is difficult.
zdanie|To {zdanie} jest długie.|This sentence is long.
pytanie|Mam {pytanie}.|I have a question.
długopis|Masz {długopis}?|Do you have a pen?
ołówek|Ten {ołówek} jest krótki.|This pencil is short.
historia|To jest długa {historia}.|This is a long story.
czas|Masz {czas}?|Do you have time?
dzień|Dzisiaj jest ciepły {dzień}.|Today is a warm day.
noc|{Noc} jest zimna.|The night is cold.
rok|To dobry {rok}.|This is a good year.
ulica|Ta {ulica} jest długa.|This street is long.
sklep|Ten {sklep} jest drogi.|This shop is expensive.
dworzec|Przepraszam, gdzie jest {dworzec}?|Excuse me, where is the station?
przystanek|Gdzie jest {przystanek}?|Where is the stop?
lotnisko|To {lotnisko} jest nowe.|This airport is new.
hotel|Nasz {hotel} jest tani.|Our hotel is cheap.
park|Lubię ten {park}.|I like this park.
muzeum|To {muzeum} jest ciekawe.|This museum is interesting.
kościół|To jest stary {kościół}.|This is an old church.
bank|{Bank} jest tam.|The bank is there.
apteka|Czy tutaj jest {apteka}?|Is there a chemist's here?
poczta|{Poczta} jest za bankiem.|The post office is behind the bank.
rynek|{Rynek} jest bardzo ładny.|The market square is very pretty.
kino|Lubię to {kino}.|I like this cinema.
teatr|Ten {teatr} jest piękny.|This theatre is beautiful.
morze|{Morze} jest zimne.|The sea is cold.
góry|Kocham {góry}.|I love the mountains.
pociąg|Czekam na {pociąg}.|I am waiting for the train.
autobus|Twój {autobus} już jedzie.|Your bus is coming now.
tramwaj|Ten {tramwaj} jedzie na lotnisko.|This tram goes to the airport.
samolot|Widzę {samolot}.|I can see a plane.
taksówka|{Taksówka} już czeka.|The taxi is already waiting.
bilet|Kupuję {bilet}.|I am buying a ticket.
paszport|To jest mój {paszport}.|This is my passport.
dobry|To jest {dobry} film.|This is a good film.
zły|To jest {zły} plan.|This is a bad plan.
duży|Mamy {duży} pokój.|We have a large room.
mały|Mam {mały} samochód.|I have a small car.
nowy|To mój {nowy} rower.|This is my new bicycle.
stary|Nasz dom jest {stary}.|Our house is old.
młody|Nasz lekarz jest {młody}.|Our doctor is young.
ładny|To {ładny} kolor.|This is a pretty colour.
piękny|Kraków jest {piękny}.|Krakow is beautiful.
brzydki|Ten dom jest {brzydki}.|This house is ugly.
długi|Ten film jest bardzo {długi}.|This film is very long.
krótki|Ten list jest {krótki}.|This letter is short.
wysoki|Mój syn jest {wysoki}.|My son is tall.
niski|Ten stół jest {niski}.|This table is low.
drogi|Ten hotel jest {drogi}.|This hotel is expensive.
tani|Ten bilet jest {tani}.|This ticket is cheap.
ciepły|Ten pokój jest {ciepły}.|This room is warm.
zimny|Ten sok jest {zimny}.|This juice is cold.
gorący|Obiad jest {gorący}.|The dinner is hot.
smaczny|Ten ser jest {smaczny}.|This cheese is tasty.
świeży|Kupuję {świeży} chleb.|I am buying fresh bread.
łatwy|Ten język nie jest {łatwy}.|This language is not easy.
trudny|Polski jest {trudny}.|Polish is difficult.
ciekawy|To bardzo {ciekawy} film.|This is a very interesting film.
miły|Twój brat jest {miły}.|Your brother is kind.
wolny|Czy ten stolik jest {wolny}?|Is this table free?
zajęty|Tata jest {zajęty}.|Dad is busy.
zmęczony|Mój mąż jest {zmęczony}.|My husband is tired.
głodny|Nasz pies jest {głodny}.|Our dog is hungry.
chory|Mój syn jest {chory}.|My son is ill.
zdrowy|Dziadek jest {zdrowy}.|Grandfather is healthy.
ulubiony|To mój {ulubiony} kolor.|This is my favourite colour.
inny|Znam {inny} hotel.|I know a different hotel.
biały|Lubię {biały} ser.|I like white cheese.
czarny|Ten samochód jest {czarny}.|This car is black.
czerwony|Ten autobus jest {czerwony}.|This bus is red.
niebieski|Mój długopis jest {niebieski}.|My pen is blue.
zielony|Nasz ogród jest {zielony}.|Our garden is green.
żółty|Ten ser jest {żółty}.|This cheese is yellow.
być|{Jestem} w domu.|I am at home.
mieć|{Mam} brata i siostrę.|I have a brother and a sister.
znać|{Znasz} Anię?|Do you know Ania?
wiedzieć|Nie {wiem}, gdzie jest Tomek.|I do not know where Tomek is.
rozumieć|Nie {rozumiem}.|I do not understand.
czytać|{Czytam} książkę.|I am reading a book.
pisać|Ania {pisze} list.|Ania is writing a letter.
mówić|{Mówię} trochę po polsku.|I speak a little Polish.
uczyć się|{Uczę się} polskiego.|I am learning Polish.
pracować|Dzisiaj {pracuję} w domu.|I am working at home today.
mieszkać|{Mieszkam} w Krakowie.|I live in Krakow.
lubić|{Lubię} kawę.|I like coffee.
kochać|{Kocham} Polskę.|I love Poland.
chcieć|{Chcę} spać.|I want to sleep.
móc|{Mogę} zapłacić kartą?|Can I pay by card?
musieć|{Muszę} już iść.|I have to go now.
jeść|{Jem} śniadanie.|I am eating breakfast.
pić|Ania {pije} sok.|Ania is drinking juice.
kupować|{Kupuję} chleb i masło.|I am buying bread and butter.
gotować|Tata {gotuje} zupę.|Dad is cooking soup.
spać|Kot {śpi}.|The cat is asleep.
oglądać|{Oglądamy} film.|We are watching a film.
widzieć|{Widzisz} ten dom?|Can you see this house?
robić|Co {robisz} jutro?|What are you doing tomorrow?
grać|Dobrze {grasz}!|You play well!
czekać|{Czekam} na tramwaj.|I am waiting for the tram.
pytać|Dlaczego {pytasz}?|Why do you ask?
myśleć|Co {myślisz}?|What do you think?
płacić|Ja {płacę}!|I am paying!
podróżować|Lubię {podróżować}.|I like to travel.
studiować|Ewa {studiuje} historię.|Ewa studies history.
rozmawiać|Ania {rozmawia} z mamą.|Ania is talking to Mum.
nazywać się|{Nazywam się} Robin Smith.|I am called Robin Smith.
interesować się|{Interesuję się} muzyką.|I am interested in music.
iść|{Idę} do parku.|I am walking to the park.
jechać|{Jadę} autobusem.|I am going by bus.
i|Mam psa {i} kota.|I have a dog and a cat.
a|Ja pracuję, {a} ty śpisz.|I am working, and you are asleep.
ale|Mieszkanie jest małe, {ale} ładne.|The flat is small but pretty.
albo|Rano piję kawę {albo} herbatę.|In the morning I drink coffee or tea.
bo|Czekam, {bo} mam czas.|I am waiting, because I have time.
że|Wiem, {że} masz czas.|I know that you have time.
z|Poproszę kawę {z} mlekiem.|A coffee with milk, please.
na|Czekam {na} autobus.|I am waiting for the bus.
w|Mieszkam {w} Warszawie.|I live in Warsaw.
też|Ja {też} lubię kawę.|I like coffee too.
tylko|Mam {tylko} kota.|I have only a cat.
bardzo|{Bardzo} lubię muzykę.|I like music very much.
dobrze|{Dobrze} mówisz po polsku.|You speak Polish well.
źle|On {źle} gotuje.|He cooks badly.
już|Tata {już} śpi.|Dad is already asleep.
jeszcze|Dziecko {jeszcze} śpi.|The child is still asleep.
teraz|{Teraz} czytam.|I am reading now.
dzisiaj|{Dzisiaj} jest sobota.|Today is Saturday.
jutro|{Jutro} mam lekcję.|I have a lesson tomorrow.
zawsze|Rano {zawsze} piję kawę.|In the morning I always drink coffee.
często|{Często} gotuję w domu.|I often cook at home.
czasem|{Czasem} pracuję w nocy.|Sometimes I work at night.
nigdy|{Nigdy} nie piję kawy.|I never drink coffee.
tutaj|Mieszkam {tutaj}.|I live here.
tam|{Tam} jest dworzec.|The station is there.
razem|Mieszkamy {razem}.|We live together.
trochę|Rozumiem {trochę}.|I understand a little.
dużo|Ania {dużo} pracuje.|Ania works a lot.
rano|{Rano} piję herbatę.|In the morning I drink tea.
wieczorem|{Wieczorem} czytam książkę.|In the evening I read a book.
`;
  const by = {}; LIST.trim().split('\n').forEach(l => { const [w, pl, en] = l.split('|'); by[w] = { pl, en }; });
  return by;
})();
