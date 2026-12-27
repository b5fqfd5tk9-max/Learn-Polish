/* The forms of the words. Written by tools/forms.py from pl.sgjp.sgjp-2026.11.16, never by hand.
   SGJP: Copyright © 2007–2026 Marcin Woliński, Zbigniew Bronk, Włodzimierz Gruszczyński, Witold Kieraś, Zygmunt Saloni, Danuta Skowrońska, Robert Wołosz. Its licence is in tools/SGJP-LICENCE.txt.
   nouns: singular then plural, each nominative genitive dative accusative instrumental locative. verbs: the six persons of the present.
   adjectives: m f n nominative; masculine genitive dative instrumental; feminine genitive accusative instrumental; plural with men, plural without, genitive, dative, instrumental. */
const FORMS = `
rodzina|f|rodzina rodziny rodzinie rodzinę rodziną rodzinie rodziny rodzin rodzinom rodziny rodzinami rodzinach
mama|f|mama mamy mamie mamę mamą mamie mamy mam mamom mamy mamami mamach
tata|m1|tata taty tacie tatę tatą tacie tatowie tatów tatom tatów tatami tatach
matka|f|matka matki matce matkę matką matce matki matek matkom matki matkami matkach
ojciec|m1|ojciec ojca ojcu ojca ojcem ojcu ojcowie ojców ojcom ojców ojcami ojcach
brat|m1|brat brata bratu brata bratem bracie bracia braci braciom braci braćmi braciach
siostra|f|siostra siostry siostrze siostrę siostrą siostrze siostry sióstr siostrom siostry siostrami siostrach
syn|m1|syn syna synowi syna synem synu synowie synów synom synów synami synach
córka|f|córka córki córce córkę córką córce córki córek córkom córki córkami córkach
babcia|f|babcia babci babci babcię babcią babci babcie babci babciom babcie babciami babciach
dziadek|m1|dziadek dziadka dziadkowi dziadka dziadkiem dziadku dziadkowie dziadków dziadkom dziadków dziadkami dziadkach
mąż|m1|mąż męża mężowi męża mężem mężu mężowie mężów mężom mężów mężami mężach
żona|f|żona żony żonie żonę żoną żonie żony żon żonom żony żonami żonach
dziecko|n|dziecko dziecka dziecku dziecko dzieckiem dziecku dzieci dzieci dzieciom dzieci dziećmi dzieciach
kolega|m1|kolega kolegi koledze kolegę kolegą koledze koledzy kolegów kolegom kolegów kolegami kolegach
koleżanka|f|koleżanka koleżanki koleżance koleżankę koleżanką koleżance koleżanki koleżanek koleżankom koleżanki koleżankami koleżankach
przyjaciel|m1|przyjaciel przyjaciela przyjacielowi przyjaciela przyjacielem przyjacielu przyjaciele przyjaciół przyjaciołom przyjaciół przyjaciółmi przyjaciołach
przyjaciółka|f|przyjaciółka przyjaciółki przyjaciółce przyjaciółkę przyjaciółką przyjaciółce przyjaciółki przyjaciółek przyjaciółkom przyjaciółki przyjaciółkami przyjaciółkach
chłopak|m1|chłopak chłopaka chłopakowi chłopaka chłopakiem chłopaku chłopacy chłopaków chłopakom chłopaków chłopakami chłopakach
dziewczyna|f|dziewczyna dziewczyny dziewczynie dziewczynę dziewczyną dziewczynie dziewczyny dziewczyn dziewczynom dziewczyny dziewczynami dziewczynach
kobieta|f|kobieta kobiety kobiecie kobietę kobietą kobiecie kobiety kobiet kobietom kobiety kobietami kobietach
mężczyzna|m1|mężczyzna mężczyzny mężczyźnie mężczyznę mężczyzną mężczyźnie mężczyźni mężczyzn mężczyznom mężczyzn mężczyznami mężczyznach
człowiek|m1|człowiek człowieka człowiekowi człowieka człowiekiem człowieku ludzie ludzi ludziom ludzi ludźmi ludziach
pan|m1|pan pana panu pana panem panu panowie panów panom panów panami panach
pani|f|pani pani pani panią panią pani panie pań paniom panie paniami paniach
imię|n|imię imienia imieniu imię imieniem imieniu imiona imion imionom imiona imionami imionach
nazwisko|n|nazwisko nazwiska nazwisku nazwisko nazwiskiem nazwisku nazwiska nazwisk nazwiskom nazwiska nazwiskami nazwiskach
pies|m2|pies psa psu psa psem psie psy psów psom psy psami psach
kot|m2|kot kota kotu kota kotem kocie koty kotów kotom koty kotami kotach
Polska|f|Polska Polski Polsce Polskę Polską Polsce Polski Polsk Polskom Polski Polskami Polskach
Anglia|f|Anglia Anglii Anglii Anglię Anglią Anglii Anglie Anglii Angliom Anglie Angliami Angliach
Polak|m1|Polak Polaka Polakowi Polaka Polakiem Polaku Polacy Polaków Polakom Polaków Polakami Polakach
Polka|f|Polka Polki Polce Polkę Polką Polce Polki Polek Polkom Polki Polkami Polkach
Anglik|m1|Anglik Anglika Anglikowi Anglika Anglikiem Angliku Anglicy Anglików Anglikom Anglików Anglikami Anglikach
Angielka|f|Angielka Angielki Angielce Angielkę Angielką Angielce Angielki Angielek Angielkom Angielki Angielkami Angielkach
Szkot|m1|Szkot Szkota Szkotowi Szkota Szkotem Szkocie Szkoci Szkotów Szkotom Szkotów Szkotami Szkotach
Szkotka|f|Szkotka Szkotki Szkotce Szkotkę Szkotką Szkotce Szkotki Szkotek Szkotkom Szkotki Szkotkami Szkotkach
Amerykanin|m1|Amerykanin Amerykanina Amerykaninowi Amerykanina Amerykaninem Amerykaninie Amerykanie Amerykanów Amerykanom Amerykanów Amerykanami Amerykanach
Amerykanka|f|Amerykanka Amerykanki Amerykance Amerykankę Amerykanką Amerykance Amerykanki Amerykanek Amerykankom Amerykanki Amerykankami Amerykankach
Niemiec|m1|Niemiec Niemca Niemcowi Niemca Niemcem Niemcu Niemcy Niemców Niemcom Niemców Niemcami Niemcach
Niemka|f|Niemka Niemki Niemce Niemkę Niemką Niemce Niemki Niemek Niemkom Niemki Niemkami Niemkach
Warszawa|f|Warszawa Warszawy Warszawie Warszawę Warszawą Warszawie Warszawy Warszaw Warszawom Warszawy Warszawami Warszawach
Kraków|m3|Kraków Krakowa Krakowowi/Krakowu Kraków Krakowem Krakowie Krakowy Krakowów Krakowom Krakowy Krakowami Krakowach
Londyn|m3|Londyn Londynu Londynowi Londyn Londynem Londynie Londyny Londynów Londynom Londyny Londynami Londynach
kraj|m3|kraj kraju krajowi kraj krajem kraju kraje krajów krajom kraje krajami krajach
miasto|n|miasto miasta miastu miasto miastem mieście miasta miast miastom miasta miastami miastach
język|m3|język języka językowi język językiem języku języki języków językom języki językami językach
polski|a|polski polska polskie polskiego polskiemu polskim polskiej polską polską polscy polskie polskich polskim polskimi
angielski|a|angielski angielska angielskie angielskiego angielskiemu angielskim angielskiej angielską angielską angielscy angielskie angielskich angielskim angielskimi
kawa|f|kawa kawy kawie kawę kawą kawie kawy kaw kawom kawy kawami kawach
herbata|f|herbata herbaty herbacie herbatę herbatą herbacie herbaty herbat herbatom herbaty herbatami herbatach
woda|f|woda wody wodzie wodę wodą wodzie wody wód wodom wody wodami wodach
sok|m3|sok soku sokowi sok sokiem soku soki soków sokom soki sokami sokach
mleko|n|mleko mleka mleku mleko mlekiem mleku mleka mlek mlekom mleka mlekami mlekach
piwo|n|piwo piwa piwu piwo piwem piwie piwa piw piwom piwa piwami piwach
wino|n|wino wina winu wino winem winie wina win winom wina winami winach
chleb|m3|chleb chleba chlebowi chleb chlebem chlebie chleby chlebów chlebom chleby chlebami chlebach
bułka|f|bułka bułki bułce bułkę bułką bułce bułki bułek bułkom bułki bułkami bułkach
masło|n|masło masła masłu masło masłem maśle masła maseł masłom masła masłami masłach
ser|m3|ser sera serowi ser serem serze sery serów serom sery serami serach
szynka|f|szynka szynki szynce szynkę szynką szynce szynki szynek szynkom szynki szynkami szynkach
jajko|n|jajko jajka jajku jajko jajkiem jajku jajka jajek jajkom jajka jajkami jajkach
zupa|f|zupa zupy zupie zupę zupą zupie zupy zup zupom zupy zupami zupach
mięso|n|mięso mięsa mięsu mięso mięsem mięsie mięsa mięs mięsom mięsa mięsami mięsach
ryba|f|ryba ryby rybie rybę rybą rybie ryby ryb rybom ryby rybami rybach
ryż|m3|ryż ryżu ryżowi ryż ryżem ryżu ryże ryżów ryżom ryże ryżami ryżach
sałatka|f|sałatka sałatki sałatce sałatkę sałatką sałatce sałatki sałatek sałatkom sałatki sałatkami sałatkach
jabłko|n|jabłko jabłka jabłku jabłko jabłkiem jabłku jabłka jabłek jabłkom jabłka jabłkami jabłkach
cytryna|f|cytryna cytryny cytrynie cytrynę cytryną cytrynie cytryny cytryn cytrynom cytryny cytrynami cytrynach
ciasto|n|ciasto ciasta ciastu ciasto ciastem cieście ciasta ciast ciastom ciasta ciastami ciastach
sernik|m3|sernik sernika sernikowi sernik sernikiem serniku serniki serników sernikom serniki sernikami sernikach
czekolada|f|czekolada czekolady czekoladzie czekoladę czekoladą czekoladzie czekolady czekolad czekoladom czekolady czekoladami czekoladach
cukier|m3|cukier cukru cukrowi cukier cukrem cukrze cukry cukrów cukrom cukry cukrami cukrach
sól|f|sól soli soli sól solą soli sole soli solom sole solami solach
śniadanie|n|śniadanie śniadania śniadaniu śniadanie śniadaniem śniadaniu śniadania śniadań śniadaniom śniadania śniadaniami śniadaniach
obiad|m3|obiad obiadu obiadowi obiad obiadem obiedzie obiady obiadów obiadom obiady obiadami obiadach
kolacja|f|kolacja kolacji kolacji kolację kolacją kolacji kolacje kolacji kolacjom kolacje kolacjami kolacjach
kawiarnia|f|kawiarnia kawiarni kawiarni kawiarnię kawiarnią kawiarni kawiarnie kawiarni kawiarniom kawiarnie kawiarniami kawiarniach
restauracja|f|restauracja restauracji restauracji restaurację restauracją restauracji restauracje restauracji restauracjom restauracje restauracjami restauracjach
kelner|m1|kelner kelnera kelnerowi kelnera kelnerem kelnerze kelnerzy kelnerów kelnerom kelnerów kelnerami kelnerach
kelnerka|f|kelnerka kelnerki kelnerce kelnerkę kelnerką kelnerce kelnerki kelnerek kelnerkom kelnerki kelnerkami kelnerkach
rachunek|m3|rachunek rachunku rachunkowi rachunek rachunkiem rachunku rachunki rachunków rachunkom rachunki rachunkami rachunkach
szklanka|f|szklanka szklanki szklance szklankę szklanką szklance szklanki szklanek szklankom szklanki szklankami szklankach
filiżanka|f|filiżanka filiżanki filiżance filiżankę filiżanką filiżance filiżanki filiżanek filiżankom filiżanki filiżankami filiżankach
butelka|f|butelka butelki butelce butelkę butelką butelce butelki butelek butelkom butelki butelkami butelkach
dom|m3|dom domu domowi dom domem domu domy domów domom domy domami domach
mieszkanie|n|mieszkanie mieszkania mieszkaniu mieszkanie mieszkaniem mieszkaniu mieszkania mieszkań mieszkaniom mieszkania mieszkaniami mieszkaniach
pokój|m3|pokój pokoju pokojowi pokój pokojem pokoju pokoje pokoi pokojom pokoje pokojami pokojach
kuchnia|f|kuchnia kuchni kuchni kuchnię kuchnią kuchni kuchnie kuchni kuchniom kuchnie kuchniami kuchniach
łazienka|f|łazienka łazienki łazience łazienkę łazienką łazience łazienki łazienek łazienkom łazienki łazienkami łazienkach
okno|n|okno okna oknu okno oknem oknie okna okien oknom okna oknami oknach
drzwi|pl|- - - - - - drzwi drzwi drzwiom drzwi drzwiami drzwiach
stół|m3|stół stołu stołowi stół stołem stole stoły stołów stołom stoły stołami stołach
krzesło|n|krzesło krzesła krzesłu krzesło krzesłem krześle krzesła krzeseł krzesłom krzesła krzesłami krzesłach
łóżko|n|łóżko łóżka łóżku łóżko łóżkiem łóżku łóżka łóżek łóżkom łóżka łóżkami łóżkach
lampa|f|lampa lampy lampie lampę lampą lampie lampy lamp lampom lampy lampami lampach
książka|f|książka książki książce książkę książką książce książki książek książkom książki książkami książkach
gazeta|f|gazeta gazety gazecie gazetę gazetą gazecie gazety gazet gazetom gazety gazetami gazetach
telefon|m3|telefon telefonu telefonowi telefon telefonem telefonie telefony telefonów telefonom telefony telefonami telefonach
komputer|m3|komputer komputera komputerowi komputer komputerem komputerze komputery komputerów komputerom komputery komputerami komputerach
klucz|m3|klucz klucza kluczowi klucz kluczem kluczu klucze kluczy kluczom klucze kluczami kluczach
zegarek|m3|zegarek zegarka zegarkowi zegarek zegarkiem zegarku zegarki zegarków zegarkom zegarki zegarkami zegarkach
torba|f|torba torby torbie torbę torbą torbie torby toreb torbom torby torbami torbach
zdjęcie|n|zdjęcie zdjęcia zdjęciu zdjęcie zdjęciem zdjęciu zdjęcia zdjęć zdjęciom zdjęcia zdjęciami zdjęciach
list|m3|list listu listowi list listem liście listy listów listom listy listami listach
film|m3|film filmu filmowi film filmem filmie filmy filmów filmom filmy filmami filmach
muzyka|f|muzyka muzyki muzyce muzykę muzyką muzyce muzyki muzyk muzykom muzyki muzykami muzykach
ogród|m3|ogród ogrodu ogrodowi ogród ogrodem ogrodzie ogrody ogrodów ogrodom ogrody ogrodami ogrodach
prezent|m3|prezent prezentu prezentowi prezent prezentem prezencie prezenty prezentów prezentom prezenty prezentami prezentach
samochód|m3|samochód samochodu samochodowi samochód samochodem samochodzie samochody samochodów samochodom samochody samochodami samochodach
rower|m3|rower roweru rowerowi rower rowerem rowerze rowery rowerów rowerom rowery rowerami rowerach
praca|f|praca pracy pracy pracę pracą pracy prace prac pracom prace pracami pracach
szkoła|f|szkoła szkoły szkole szkołę szkołą szkole szkoły szkół szkołom szkoły szkołami szkołach
uniwersytet|m3|uniwersytet uniwersytetu uniwersytetowi uniwersytet uniwersytetem uniwersytecie uniwersytety uniwersytetów uniwersytetom uniwersytety uniwersytetami uniwersytetach
lekcja|f|lekcja lekcji lekcji lekcję lekcją lekcji lekcje lekcji lekcjom lekcje lekcjami lekcjach
nauczyciel|m1|nauczyciel nauczyciela nauczycielowi nauczyciela nauczycielem nauczycielu nauczyciele nauczycieli nauczycielom nauczycieli nauczycielami nauczycielach
nauczycielka|f|nauczycielka nauczycielki nauczycielce nauczycielkę nauczycielką nauczycielce nauczycielki nauczycielek nauczycielkom nauczycielki nauczycielkami nauczycielkach
lekarz|m1|lekarz lekarza lekarzowi lekarza lekarzem lekarzu lekarze lekarzy lekarzom lekarzy lekarzami lekarzach
lekarka|f|lekarka lekarki lekarce lekarkę lekarką lekarce lekarki lekarek lekarkom lekarki lekarkami lekarkach
student|m1|student studenta studentowi studenta studentem studencie studenci studentów studentom studentów studentami studentach
studentka|f|studentka studentki studentce studentkę studentką studentce studentki studentek studentkom studentki studentkami studentkach
inżynier|m1|inżynier inżyniera inżynierowi inżyniera inżynierem inżynierze inżynierowie/inżynierzy inżynierów inżynierom inżynierów inżynierami inżynierach
muzyk|m1|muzyk muzyka muzykowi muzyka muzykiem muzyku muzycy muzyków muzykom muzyków muzykami muzykach
kucharz|m1|kucharz kucharza kucharzowi kucharza kucharzem kucharzu kucharze kucharzy kucharzom kucharzy kucharzami kucharzach
słowo|n|słowo słowa słowu słowo słowem słowie słowa słów słowom słowa słowami słowach
zdanie|n|zdanie zdania zdaniu zdanie zdaniem zdaniu zdania zdań zdaniom zdania zdaniami zdaniach
pytanie|n|pytanie pytania pytaniu pytanie pytaniem pytaniu pytania pytań pytaniom pytania pytaniami pytaniach
długopis|m3|długopis długopisu długopisowi długopis długopisem długopisie długopisy długopisów długopisom długopisy długopisami długopisach
ołówek|m3|ołówek ołówka ołówkowi ołówek ołówkiem ołówku ołówki ołówków ołówkom ołówki ołówkami ołówkach
historia|f|historia historii historii historię historią historii historie historii historiom historie historiami historiach
czas|m3|czas czasu czasowi czas czasem czasie czasy czasów czasom czasy czasami czasach
dzień|m3|dzień dnia dniowi/dniu dzień dniem dniu dni dni dniom dni dniami dniach
noc|f|noc nocy nocy noc nocą nocy noce nocy nocom noce nocami nocach
rok|m3|rok roku rokowi rok rokiem roku lata lat latom lata latami latach
ulica|f|ulica ulicy ulicy ulicę ulicą ulicy ulice ulic ulicom ulice ulicami ulicach
sklep|m3|sklep sklepu sklepowi sklep sklepem sklepie sklepy sklepów sklepom sklepy sklepami sklepach
dworzec|m3|dworzec dworca dworcowi dworzec dworcem dworcu dworce dworców dworcom dworce dworcami dworcach
przystanek|m3|przystanek przystanku przystankowi przystanek przystankiem przystanku przystanki przystanków przystankom przystanki przystankami przystankach
lotnisko|n|lotnisko lotniska lotnisku lotnisko lotniskiem lotnisku lotniska lotnisk lotniskom lotniska lotniskami lotniskach
hotel|m3|hotel hotelu hotelowi hotel hotelem hotelu hotele hoteli hotelom hotele hotelami hotelach
park|m3|park parku parkowi park parkiem parku parki parków parkom parki parkami parkach
muzeum|n|muzeum muzeum muzeum muzeum muzeum muzeum muzea muzeów muzeom muzea muzeami muzeach
kościół|m3|kościół kościoła kościołowi kościół kościołem kościele kościoły kościołów kościołom kościoły kościołami kościołach
bank|m3|bank banku bankowi bank bankiem banku banki banków bankom banki bankami bankach
apteka|f|apteka apteki aptece aptekę apteką aptece apteki aptek aptekom apteki aptekami aptekach
poczta|f|poczta poczty poczcie pocztę pocztą poczcie poczty poczt pocztom poczty pocztami pocztach
rynek|m3|rynek rynku rynkowi rynek rynkiem rynku rynki rynków rynkom rynki rynkami rynkach
kino|n|kino kina kinu kino kinem kinie kina kin kinom kina kinami kinach
teatr|m3|teatr teatru teatrowi teatr teatrem teatrze teatry teatrów teatrom teatry teatrami teatrach
morze|n|morze morza morzu morze morzem morzu morza mórz morzom morza morzami morzach
góry|pl|- - - - - - góry gór górom góry górami górach
pociąg|m3|pociąg pociągu pociągowi pociąg pociągiem pociągu pociągi pociągów pociągom pociągi pociągami pociągach
autobus|m3|autobus autobusu autobusowi autobus autobusem autobusie autobusy autobusów autobusom autobusy autobusami autobusach
tramwaj|m3|tramwaj tramwaju tramwajowi tramwaj tramwajem tramwaju tramwaje tramwajów tramwajom tramwaje tramwajami tramwajach
samolot|m3|samolot samolotu samolotowi samolot samolotem samolocie samoloty samolotów samolotom samoloty samolotami samolotach
taksówka|f|taksówka taksówki taksówce taksówkę taksówką taksówce taksówki taksówek taksówkom taksówki taksówkami taksówkach
bilet|m3|bilet biletu biletowi bilet biletem bilecie bilety biletów biletom bilety biletami biletach
paszport|m3|paszport paszportu paszportowi paszport paszportem paszporcie paszporty paszportów paszportom paszporty paszportami paszportach
dobry|a|dobry dobra dobre dobrego dobremu dobrym dobrej dobrą dobrą dobrzy dobre dobrych dobrym dobrymi
zły|a|zły zła złe złego złemu złym złej złą złą źli złe złych złym złymi
duży|a|duży duża duże dużego dużemu dużym dużej dużą dużą duzi duże dużych dużym dużymi
mały|a|mały mała małe małego małemu małym małej małą małą mali małe małych małym małymi
nowy|a|nowy nowa nowe nowego nowemu nowym nowej nową nową nowi nowe nowych nowym nowymi
stary|a|stary stara stare starego staremu starym starej starą starą starzy stare starych starym starymi
młody|a|młody młoda młode młodego młodemu młodym młodej młodą młodą młodzi młode młodych młodym młodymi
ładny|a|ładny ładna ładne ładnego ładnemu ładnym ładnej ładną ładną ładni ładne ładnych ładnym ładnymi
piękny|a|piękny piękna piękne pięknego pięknemu pięknym pięknej piękną piękną piękni piękne pięknych pięknym pięknymi
brzydki|a|brzydki brzydka brzydkie brzydkiego brzydkiemu brzydkim brzydkiej brzydką brzydką brzydcy brzydkie brzydkich brzydkim brzydkimi
długi|a|długi długa długie długiego długiemu długim długiej długą długą dłudzy długie długich długim długimi
krótki|a|krótki krótka krótkie krótkiego krótkiemu krótkim krótkiej krótką krótką krótcy krótkie krótkich krótkim krótkimi
wysoki|a|wysoki wysoka wysokie wysokiego wysokiemu wysokim wysokiej wysoką wysoką wysocy wysokie wysokich wysokim wysokimi
niski|a|niski niska niskie niskiego niskiemu niskim niskiej niską niską niscy niskie niskich niskim niskimi
drogi|a|drogi droga drogie drogiego drogiemu drogim drogiej drogą drogą drodzy drogie drogich drogim drogimi
tani|a|tani tania tanie taniego taniemu tanim taniej tanią tanią tani tanie tanich tanim tanimi
ciepły|a|ciepły ciepła ciepłe ciepłego ciepłemu ciepłym ciepłej ciepłą ciepłą ciepli ciepłe ciepłych ciepłym ciepłymi
zimny|a|zimny zimna zimne zimnego zimnemu zimnym zimnej zimną zimną zimni zimne zimnych zimnym zimnymi
gorący|a|gorący gorąca gorące gorącego gorącemu gorącym gorącej gorącą gorącą gorący gorące gorących gorącym gorącymi
smaczny|a|smaczny smaczna smaczne smacznego smacznemu smacznym smacznej smaczną smaczną smaczni smaczne smacznych smacznym smacznymi
świeży|a|świeży świeża świeże świeżego świeżemu świeżym świeżej świeżą świeżą świeży świeże świeżych świeżym świeżymi
łatwy|a|łatwy łatwa łatwe łatwego łatwemu łatwym łatwej łatwą łatwą łatwi łatwe łatwych łatwym łatwymi
trudny|a|trudny trudna trudne trudnego trudnemu trudnym trudnej trudną trudną trudni trudne trudnych trudnym trudnymi
ciekawy|a|ciekawy ciekawa ciekawe ciekawego ciekawemu ciekawym ciekawej ciekawą ciekawą ciekawi ciekawe ciekawych ciekawym ciekawymi
miły|a|miły miła miłe miłego miłemu miłym miłej miłą miłą mili miłe miłych miłym miłymi
wolny|a|wolny wolna wolne wolnego wolnemu wolnym wolnej wolną wolną wolni wolne wolnych wolnym wolnymi
zajęty|a|zajęty zajęta zajęte zajętego zajętemu zajętym zajętej zajętą zajętą zajęci zajęte zajętych zajętym zajętymi
zmęczony|a|zmęczony zmęczona zmęczone zmęczonego zmęczonemu zmęczonym zmęczonej zmęczoną zmęczoną zmęczeni zmęczone zmęczonych zmęczonym zmęczonymi
głodny|a|głodny głodna głodne głodnego głodnemu głodnym głodnej głodną głodną głodni głodne głodnych głodnym głodnymi
chory|a|chory chora chore chorego choremu chorym chorej chorą chorą chorzy chore chorych chorym chorymi
zdrowy|a|zdrowy zdrowa zdrowe zdrowego zdrowemu zdrowym zdrowej zdrową zdrową zdrowi zdrowe zdrowych zdrowym zdrowymi
ulubiony|a|ulubiony ulubiona ulubione ulubionego ulubionemu ulubionym ulubionej ulubioną ulubioną ulubieni ulubione ulubionych ulubionym ulubionymi
inny|a|inny inna inne innego innemu innym innej inną inną inni inne innych innym innymi
biały|a|biały biała białe białego białemu białym białej białą białą biali białe białych białym białymi
czarny|a|czarny czarna czarne czarnego czarnemu czarnym czarnej czarną czarną czarni czarne czarnych czarnym czarnymi
czerwony|a|czerwony czerwona czerwone czerwonego czerwonemu czerwonym czerwonej czerwoną czerwoną czerwoni czerwone czerwonych czerwonym czerwonymi
niebieski|a|niebieski niebieska niebieskie niebieskiego niebieskiemu niebieskim niebieskiej niebieską niebieską niebiescy niebieskie niebieskich niebieskim niebieskimi
zielony|a|zielony zielona zielone zielonego zielonemu zielonym zielonej zieloną zieloną zieloni zielone zielonych zielonym zielonymi
żółty|a|żółty żółta żółte żółtego żółtemu żółtym żółtej żółtą żółtą żółci żółte żółtych żółtym żółtymi
być|v|jestem jesteś jest jesteśmy jesteście są
mieć|v|mam masz ma mamy macie mają
znać|v|znam znasz zna znamy znacie znają
wiedzieć|v|wiem wiesz wie wiemy wiecie wiedzą
rozumieć|v|rozumiem rozumiesz rozumie rozumiemy rozumiecie rozumieją
czytać|v|czytam czytasz czyta czytamy czytacie czytają
pisać|v|piszę piszesz pisze piszemy piszecie piszą
mówić|v|mówię mówisz mówi mówimy mówicie mówią
uczyć się|v|uczę uczysz uczy uczymy uczycie uczą
pracować|v|pracuję pracujesz pracuje pracujemy pracujecie pracują
mieszkać|v|mieszkam mieszkasz mieszka mieszkamy mieszkacie mieszkają
lubić|v|lubię lubisz lubi lubimy lubicie lubią
kochać|v|kocham kochasz kocha kochamy kochacie kochają
chcieć|v|chcę chcesz chce chcemy chcecie chcą
móc|v|mogę możesz może możemy możecie mogą
musieć|v|muszę musisz musi musimy musicie muszą
jeść|v|jem jesz je jemy jecie jedzą
pić|v|piję pijesz pije pijemy pijecie piją
kupować|v|kupuję kupujesz kupuje kupujemy kupujecie kupują
gotować|v|gotuję gotujesz gotuje gotujemy gotujecie gotują
spać|v|śpię śpisz śpi śpimy śpicie śpią
oglądać|v|oglądam oglądasz ogląda oglądamy oglądacie oglądają
widzieć|v|widzę widzisz widzi widzimy widzicie widzą
robić|v|robię robisz robi robimy robicie robią
grać|v|gram grasz gra gramy gracie grają
czekać|v|czekam czekasz czeka czekamy czekacie czekają
pytać|v|pytam pytasz pyta pytamy pytacie pytają
myśleć|v|myślę myślisz myśli myślimy myślicie myślą
płacić|v|płacę płacisz płaci płacimy płacicie płacą
podróżować|v|podróżuję podróżujesz podróżuje podróżujemy podróżujecie podróżują
studiować|v|studiuję studiujesz studiuje studiujemy studiujecie studiują
rozmawiać|v|rozmawiam rozmawiasz rozmawia rozmawiamy rozmawiacie rozmawiają
nazywać się|v|nazywam nazywasz nazywa nazywamy nazywacie nazywają
interesować się|v|interesuję interesujesz interesuje interesujemy interesujecie interesują
iść|v|idę idziesz idzie idziemy idziecie idą
jechać|v|jadę jedziesz jedzie jedziemy jedziecie jadą
Ania|f|Ania Ani Ani Anię Anią Ani Anie Ani Aniom Anie Aniami Aniach
Ewa|f|Ewa Ewy Ewie Ewę Ewą Ewie Ewy Ew Ewom Ewy Ewami Ewach
Maria|f|Maria Marii Marii Marię Marią Marii Marie Marii Mariom Marie Mariami Mariach
Tomek|m1|Tomek Tomka Tomkowi Tomka Tomkiem Tomku Tomkowie Tomków Tomkom Tomków Tomkami Tomkach
Marek|m1|Marek Marka Markowi Marka Markiem Marku Markowie Marków Markom Marków Markami Markach
Paweł|m1|Paweł Pawła Pawłowi Pawła Pawłem Pawle Pawłowie Pawłów Pawłom Pawłów Pawłami Pawłach
wieczór|m3|wieczór wieczora/wieczoru wieczorowi wieczór wieczorem wieczorze wieczory wieczorów wieczorom wieczory wieczorami wieczorach
sobota|f|sobota soboty sobocie sobotę sobotą sobocie soboty sobót sobotom soboty sobotami sobotach
gitara|f|gitara gitary gitarze gitarę gitarą gitarze gitary gitar gitarom gitary gitarami gitarach
karta|f|karta karty karcie kartę kartą karcie karty kart kartom karty kartami kartach
gazowany|a|gazowany gazowana gazowane gazowanego gazowanemu gazowanym gazowanej gazowaną gazowaną gazowani gazowane gazowanych gazowanym gazowanymi
niegazowany|a|niegazowany niegazowana niegazowane niegazowanego niegazowanemu niegazowanym niegazowanej niegazowaną niegazowaną niegazowani niegazowane niegazowanych niegazowanym niegazowanymi
zadowolony|a|zadowolony zadowolona zadowolone zadowolonego zadowolonemu zadowolonym zadowolonej zadowoloną zadowoloną zadowoleni zadowolone zadowolonych zadowolonym zadowolonymi
świetny|a|świetny świetna świetne świetnego świetnemu świetnym świetnej świetną świetną świetni świetne świetnych świetnym świetnymi
rozmowa|f|rozmowa rozmowy rozmowie rozmowę rozmową rozmowie rozmowy rozmów rozmowom rozmowy rozmowami rozmowach
zawód|m3|zawód zawodu zawodowi zawód zawodem zawodzie zawody zawodów zawodom zawody zawodami zawodach
zima|f|zima zimy zimie zimę zimą zimie zimy zim zimom zimy zimami zimach
koń|m2|koń konia koniowi konia koniem koniu konie koni koniom konie końmi koniach
stolica|f|stolica stolicy stolicy stolicę stolicą stolicy stolice stolic stolicom stolice stolicami stolicach
rzeka|f|rzeka rzeki rzece rzekę rzeką rzece rzeki rzek rzekom rzeki rzekami rzekach
plan|m3|plan planu planowi plan planem planie plany planów planom plany planami planach
spacer|m3|spacer spaceru spacerowi spacer spacerem spacerze spacery spacerów spacerom spacery spacerami spacerach
sąsiad|m1|sąsiad sąsiada sąsiadowi sąsiada sąsiadem sąsiedzie sąsiedzi sąsiadów sąsiadom sąsiadów sąsiadami sąsiadach
sąsiadka|f|sąsiadka sąsiadki sąsiadce sąsiadkę sąsiadką sąsiadce sąsiadki sąsiadek sąsiadkom sąsiadki sąsiadkami sąsiadkach
przerwa|f|przerwa przerwy przerwie przerwę przerwą przerwie przerwy przerw przerwom przerwy przerwami przerwach
południe|n|południe południa południowi/południu południe południem południu południa południ południom południa południami południach
drzewo|n|drzewo drzewa drzewu drzewo drzewem drzewie drzewa drzew drzewom drzewa drzewami drzewach
dżem|m3|dżem dżemu dżemowi dżem dżemem dżemie dżemy dżemów dżemom dżemy dżemami dżemach
umieć|v|umiem umiesz umie umiemy umiecie umieją
prosić|v|proszę prosisz prosi prosimy prosicie proszą
żyć|v|żyję żyjesz żyje żyjemy żyjecie żyją
kończyć|v|kończę kończysz kończy kończymy kończycie kończą
tańczyć|v|tańczę tańczysz tańczy tańczymy tańczycie tańczą
stać|v|stoję stoisz stoi stoimy stoicie stoją
padać|v|padam padasz pada padamy padacie padają
rzecz|f|rzecz rzeczy rzeczy rzecz rzeczą rzeczy rzeczy rzeczy rzeczom rzeczy rzeczami rzeczach
miłość|f|miłość miłości miłości miłość miłością miłości miłości miłości miłościom miłości miłościami miłościach
pogoda|f|pogoda pogody pogodzie pogodę pogodą pogodzie pogody pogód pogodom pogody pogodami pogodach
kolor|m3|kolor koloru kolorowi kolor kolorem kolorze kolory kolorów kolorom kolory kolorami kolorach
stolik|m3|stolik stolika stolikowi stolik stolikiem stoliku stoliki stolików stolikom stoliki stolikami stolikach
toaleta|f|toaleta toalety toalecie toaletę toaletą toalecie toalety toalet toaletom toalety toaletami toaletach
klient|m1|klient klienta klientowi klienta klientem kliencie klienci klientów klientom klientów klientami klientach
Wisła|f|Wisła Wisły Wiśle Wisłę Wisłą Wiśle Wisły Wiseł Wisłom Wisły Wisłami Wisłach
Burek|m2|Burek Burka Burkowi Burka Burkiem Burku Burki Burków Burkom Burki Burkami Burkach
stacja|f|stacja stacji stacji stację stacją stacji stacje stacji/stacyj stacjom stacje stacjami stacjach
auto|n|auto auta autu auto autem aucie auta aut autom auta autami autach
wielki|a|wielki wielka wielkie wielkiego wielkiemu wielkim wielkiej wielką wielką wielcy wielkie wielkich wielkim wielkimi
swój|a|swój swa/swoja swe/swoje swego/swojego swemu/swojemu swoim/swym swej/swojej swoją/swą swoją/swą swoi swe/swoje swoich/swych swoim/swym swoimi/swymi
dawać|v|daję dajesz daje dajemy dajecie dają
pomagać|v|pomagam pomagasz pomaga pomagamy pomagacie pomagają
kupić|v|kupię kupisz kupi kupimy kupicie kupią
ten|a|ten ta to tego temu tym tej tę tą ci te tych tym tymi
mój|a|mój moja moje mojego mojemu moim mojej moją moją moi moje moich moim moimi
twój|a|twój twoja twoje twojego twojemu twoim twojej twoją twoją twoi twoje twoich twoim twoimi
nasz|a|nasz nasza nasze naszego naszemu naszym naszej naszą naszą nasi nasze naszych naszym naszymi
wasz|a|wasz wasza wasze waszego waszemu waszym waszej waszą waszą wasi wasze waszych waszym waszymi
jaki|a|jaki jaka jakie jakiego jakiemu jakim jakiej jaką jaką jacy jakie jakich jakim jakimi
który|a|który która które którego któremu którym której którą którą którzy które których którym którymi
`;
