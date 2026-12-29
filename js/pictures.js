/* The pictures: paintings in the public domain and photographs given to the public domain (CC0), from Wikimedia Commons. The files are in img/.
   cap: the caption shown on it; by, page: the credit in Settings; note: what Today says about it; at: the part to keep in view when it is cropped. */
const PICTURES = {
  warsaw: { note: "Bellotto, a nephew of Canaletto, was court painter to the Polish king. His views of Warsaw helped to rebuild the city after the Second World War.", cap: 'Warsaw, by Bernardo Bellotto', by: 'View of Warsaw from the Royal Castle, by Bernardo Bellotto', page: 'File:Bellotto_View_of_Warsaw_from_the_Royal_Castle.jpg', at: '50% 40%' },
  krakow: { note: "The Planty park rings the old town of Krak\u00f3w, where the city walls once stood. Wyspia\u0144ski, who painted it at dawn, was also a famous playwright.", cap: 'Krak\u00f3w, by Wyspia\u0144ski', by: 'The Planty park at dawn, Krak\u00f3w, by Stanis\u0142aw Wyspia\u0144ski, 1894', page: 'File:Wyspianski,_Planty_o_swicie,_1894.jpg', at: '60% 50%' },
  tatra: { note: "The largest lake in the Tatra mountains lies below these peaks. Its name means \u201ceye of the sea\u201d: a legend says that it is joined to the sea underground.", cap: 'Morskie Oko, in the Tatra mountains', by: 'Morskie Oko in 2020, photograph by Jakub Kraj\u0148\u00e1k', page: 'File:Morskie_Oko_in_2020.jpg', at: '50% 45%', photo: true },
  gdansk: { note: "The great crane by the water dates from the 1440s. Men walking inside its wooden wheels lifted the loads. It burned in 1945 and was rebuilt.", cap: 'Gda\u0144sk, the old harbour', by: 'Old Town houses and port crane along the Mot\u0142awa, Gda\u0144sk, photograph by Gerda Arendt, brightened', page: 'File:Old_Town_houses_and_port_crane_along_Mot\u0142awa,_Gda\u0144sk,_evening.jpg', at: '55% 45%', photo: true },
  malbork: { cap: 'Malbork Castle', by: 'Malbork Castle, photograph by Qasinka', page: 'File:2022_Malbork_1.jpg', at: '40% 45%', photo: true },
  wroclaw: { cap: 'Wroc\u0142aw, the town hall', by: 'Wroc\u0142aw town hall, photograph by Merangs', page: 'File:Wroclaw_Ratusz.jpg', at: '60% 45%', photo: true },
  wawel: { cap: 'Krak\u00f3w, Wawel and the Vistula', by: 'Wawel and the Vistula, Krak\u00f3w, photograph by Galileo01', page: 'File:Wawel_Wis\u0142a_from_Above.jpg', at: '35% 45%', photo: true },
  torun: { cap: 'Toru\u0144, the old town hall', by: 'The old town hall in Toru\u0144, photograph by Artinpl', page: 'File:Old_Town_Hall_in_Toru\u0144_01.jpg', at: '70% 30%', photo: true },
  station: { cap: 'Zakopane, the station', by: 'The railway station in Zakopane, photograph by Cybularny', page: 'File:2024_PKP_Zakopane_po_przebudowie,_8.jpg', at: '25% 45%', photo: true },
  pierogi: { cap: 'Pierogi', by: 'Pierogi, photograph by Rakoon', page: 'File:20240218_140626_Pierogi.jpg', at: '50% 50%', photo: true },
  square: { cap: 'Krak\u00f3w, the main square', by: 'The main market square in Krak\u00f3w, photograph by Silar', page: 'File:02024_0143_Main_Market_Square_in_Krak\u00f3w.jpg', at: '40% 55%', photo: true },
  peak: { cap: 'Giewont, Tatra mountains', by: 'Giewont seen from Ma\u0142o\u0142\u0105czniak, photograph by Cybularny', page: 'File:2019_Giewont_z_Ma\u0142o\u0142\u0105czniaka,_2.jpg', at: '55% 45%', photo: true },
  poznan: { cap: 'Pozna\u0144, the Old Market Square', by: 'Houses on the Old Market Square, Pozna\u0144, photograph by \u0410\u0438\u043c\u0430\u0438\u043d\u0430 \u0445\u0438\u043a\u0430\u0440\u0438', page: 'File:Stary_Rynek_61-66_Pozna\u0144.jpg', at: '50% 55%', photo: true },
  tower: { cap: 'Krak\u00f3w, the town hall tower', by: 'The town hall tower in Krak\u00f3w, photograph by Spudgun67', page: 'File:Town_Hall_Tower_Main_Market_Square_Old_Town_30-001_Krak\u00f3w_Poland_(2).jpg', at: '50% 24%', photo: true },
  oldtown: { cap: 'Warsaw, the Old Town', by: 'The Old Town in Warsaw, photograph by \u0410\u0438\u043c\u0430\u0438\u043d\u0430 \u0445\u0438\u043a\u0430\u0440\u0438', page: 'File:Warszawa_Stare_Miasto_03.jpg', at: '50% 52%', photo: true },
  townhall: { cap: 'Pozna\u0144, the old town hall', by: 'The old town hall in Pozna\u0144, photograph by Borzpoz', page: 'File:Stary_Rynek_Pozna\u0144_panorama.jpg', at: '70% 45%', photo: true },
  kazimierz: { cap: 'Kazimierz Dolny', by: 'The market square in Kazimierz Dolny, photograph by Bartek z Polski', page: 'File:Kazimierz_Dolny_2021_?.jpg', at: '60% 45%', photo: true }
};
const DAY_PIC = ['warsaw', 'gdansk', 'tatra', 'krakow'];   // Today: one a day, in turn
const TOPIC_PIC = { sounds: 'wroclaw', byc: 'malbork', gender: 'torun', present: 'gdansk', acc: 'kazimierz', ins: 'wawel' };
const STAGE_PIC = ['', 'wawel'], COURSE_PIC = 'tatra';
const PAGE_PIC = { talk: 'square', words: 'pierogi', progress: 'peak', grammar: 'poznan', quick: 'townhall' };
const TALK_PIC = { meet: 'station', cafe: 'pierogi', formal: 'townhall', photo: 'oldtown' };
const STORY_PIC = { dzien: 'wawel', list: 'tower' };   // conversations and longer texts; without one here they show COURSE_PIC
