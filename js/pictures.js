/* The pictures: paintings in the public domain and photographs given to the public domain (CC0), from Wikimedia Commons. The files are in img/.
   cap: the caption shown on it; by, page: the credit in Settings; note: what Today says about it; at: the part to keep in view when it is cropped. */
const PICTURES = {
  warsaw: { note: "Bellotto, a nephew of Canaletto, was court painter to the Polish king. His views of Warsaw helped to rebuild the city after the Second World War.", cap: 'Warsaw, by Bernardo Bellotto', by: 'View of Warsaw from the Royal Castle, by Bernardo Bellotto', page: 'File:Bellotto_View_of_Warsaw_from_the_Royal_Castle.jpg', at: '50% 40%' },
  krakow: { note: "The Planty park rings the old town of Krak\u00f3w, where the city walls once stood. Wyspia\u0144ski, who painted it at dawn, was also a famous playwright.", cap: 'Krak\u00f3w, by Wyspia\u0144ski', by: 'The Planty park at dawn, Krak\u00f3w, by Stanis\u0142aw Wyspia\u0144ski, 1894', page: 'File:Wyspianski,_Planty_o_swicie,_1894.jpg', at: '60% 50%' },
  tatra: { note: "The largest lake in the Tatra mountains lies below these peaks. Its name means \u201ceye of the sea\u201d: a legend says that it is joined to the sea underground.", cap: 'Morskie Oko, in the Tatra mountains', by: 'Morskie Oko in 2020, photograph by Jakub Kraj\u0148\u00e1k', page: 'File:Morskie_Oko_in_2020.jpg', at: '50% 45%', photo: true },
  gdansk: { note: "The great crane by the water dates from the 1440s. Men walking inside its wooden wheels lifted the loads. It burned in 1945 and was rebuilt.", cap: 'Gda\u0144sk, the old harbour', by: 'Old Town houses and port crane along the Mot\u0142awa, Gda\u0144sk, photograph by Gerda Arendt, brightened', page: 'File:Old_Town_houses_and_port_crane_along_Mot\u0142awa,_Gda\u0144sk,_evening.jpg', at: '55% 45%', photo: true },
  copernicus: { cap: 'Copernicus, by Jan Matejko', by: 'Astronomer Copernicus, or Conversation with God, by Jan Matejko, brightened', page: 'File:Jan_Matejko-Astronomer_Copernicus-Conversation_with_God.jpg', at: '45% 30%' },
  summer: { cap: 'Indian summer, by Che\u0142mo\u0144ski', by: 'Indian summer (Babie lato), by J\u00f3zef Che\u0142mo\u0144ski', page: 'File:J\u00f3zef_Che\u0142mo\u0144ski_-_Indian_summer_-_Google_Art_Project.jpg', at: '65% 45%' },
  malbork: { cap: 'Malbork Castle', by: 'Malbork Castle, photograph by Qasinka', page: 'File:2022_Malbork_1.jpg', at: '40% 45%', photo: true },
  wroclaw: { cap: 'Wroc\u0142aw, the town hall', by: 'Wroc\u0142aw town hall, photograph by Merangs', page: 'File:Wroclaw_Ratusz.jpg', at: '60% 45%', photo: true },
  wawel: { cap: 'Krak\u00f3w, Wawel and the Vistula', by: 'Wawel and the Vistula, Krak\u00f3w, photograph by Galileo01', page: 'File:Wawel_Wis\u0142a_from_Above.jpg', at: '35% 45%', photo: true },
  torun: { cap: 'Toru\u0144, the old town hall', by: 'The old town hall in Toru\u0144, photograph by Artinpl', page: 'File:Old_Town_Hall_in_Toru\u0144_01.jpg', at: '70% 30%', photo: true },
  fair: { cap: 'A fair in Krak\u00f3w, by Lipi\u0144ski', by: 'Fair on the main market square in Krak\u00f3w, by Hipolit Lipi\u0144ski', page: 'File:Hipolit_Lipi\u0144ski_-_Fair_on_the_Main_Market_Square_in_Krakow_-_MNK_II-a-185_-_National_Museum_in_Krak\u00f3w.jpg', at: '40% 50%' },
  station: { cap: 'Zakopane, the station', by: 'The railway station in Zakopane, photograph by Cybularny', page: 'File:2024_PKP_Zakopane_po_przebudowie,_8.jpg', at: '25% 45%', photo: true },
  pierogi: { cap: 'Pierogi', by: 'Pierogi, photograph by Rakoon', page: 'File:20240218_140626_Pierogi.jpg', at: '50% 50%', photo: true },
  garden: { cap: 'Strange Garden, by Mehoffer', by: 'Strange Garden, by J\u00f3zef Mehoffer, without its frame', page: 'File:J\u00f3zef_Mehoffer_-_Strange_garden_-_MP_365_(121910)_-_National_Museum_in_Warsaw.jpg', at: '50% 25%' },
  tailor: { cap: 'A tailor\u2019s workshop, Behem Codex', by: 'A tailor\u2019s workshop, from the Behem Codex, Krak\u00f3w', page: "File:Behem_Codex,_taylor's_workshop.JPG", at: '50% 38%' },
  giewont: { cap: 'Giewont, by Wycz\u00f3\u0142kowski', by: 'Giewont in the snow, by Leon Wycz\u00f3\u0142kowski, about 1905', page: 'File:Leon_Wycz\u00f3\u0142kowski_\u2013_Giewont_w_\u015bniegu_oko\u0142o_1905.jpg', at: '50% 40%' }
};
const DAY_PIC = ['warsaw', 'gdansk', 'tatra', 'krakow'];   // Today: one a day, in turn
const TOPIC_PIC = { sounds: 'wroclaw', byc: 'malbork', gender: 'torun', present: 'gdansk', acc: 'krakow', ins: 'wawel' };
const STAGE_PIC = ['', 'wawel'], COURSE_PIC = 'tatra';
const PAGE_PIC = { talk: 'fair', words: 'pierogi', progress: 'giewont', grammar: 'tailor' };
const TALK_PIC = { meet: 'station', cafe: 'pierogi', formal: 'copernicus', photo: 'summer' };
const STORY_PIC = { dzien: 'wawel', list: 'garden' };   // conversations and longer texts; without one here they show COURSE_PIC
