/* The pictures: paintings in the public domain and photographs given to the public domain (CC0), from Wikimedia Commons. The files are in img/.
   cap: the caption shown on it; by, page: the credit in Settings; note: what Today says about it; at: the part to keep in view when it is cropped. */
const PICTURES = {
  warsaw: { note: "Bellotto, a nephew of Canaletto, was court painter to the Polish king. His views of Warsaw helped to rebuild the city after the Second World War.", cap: 'Warsaw, by Bernardo Bellotto', by: 'View of Warsaw from the Royal Castle, by Bernardo Bellotto', page: 'File:Bellotto_View_of_Warsaw_from_the_Royal_Castle.jpg', at: '50% 40%' },
  krakow: { note: "The Planty park rings the old town of Krak\u00f3w, where the city walls once stood. Wyspia\u0144ski, who painted it at dawn, was also a famous playwright.", cap: 'Krak\u00f3w, by Wyspia\u0144ski', by: 'The Planty park at dawn, Krak\u00f3w, by Stanis\u0142aw Wyspia\u0144ski, 1894', page: 'File:Wyspianski,_Planty_o_swicie,_1894.jpg', at: '60% 50%' },
  tatra: { note: "The largest lake in the Tatra mountains lies below these peaks. Its name means \u201ceye of the sea\u201d: a legend says that it is joined to the sea underground.", cap: 'Morskie Oko, in the Tatra mountains', by: 'Morskie Oko in 2020, photograph by Jakub Kraj\u0148\u00e1k', page: 'File:Morskie_Oko_in_2020.jpg', at: '50% 45%', photo: true },
  gdansk: { note: "The great crane by the water dates from the 1440s. Men walking inside its wooden wheels lifted the loads. It burned in 1945 and was rebuilt.", cap: 'Gda\u0144sk, the old harbour', by: 'Old Town houses and port crane along the Mot\u0142awa, Gda\u0144sk, photograph by Gerda Arendt, brightened', page: 'File:Old_Town_houses_and_port_crane_along_Mot\u0142awa,_Gda\u0144sk,_evening.jpg', at: '55% 45%', photo: true },
  copernicus: { cap: 'Copernicus, by Jan Matejko', by: 'Astronomer Copernicus, or Conversation with God, by Jan Matejko, brightened', page: 'File:Jan_Matejko-Astronomer_Copernicus-Conversation_with_God.jpg', at: '45% 30%' },
  summer: { cap: 'Indian summer, by Che\u0142mo\u0144ski', by: 'Indian summer (Babie lato), by J\u00f3zef Che\u0142mo\u0144ski', page: 'File:J\u00f3zef_Che\u0142mo\u0144ski_-_Indian_summer_-_Google_Art_Project.jpg', at: '65% 45%' }
};
const DAY_PIC = ['warsaw', 'gdansk', 'tatra', 'krakow'];   // Today: one a day, in turn
const TOPIC_PIC = { sounds: 'krakow', byc: 'copernicus', gender: 'summer', present: 'gdansk', acc: 'krakow', ins: 'tatra' };
const STAGE_PIC = ['', 'krakow'], COURSE_PIC = 'tatra';
const TALK_PIC = ['gdansk', 'krakow', 'warsaw', 'tatra'], STORY_PIC = ['summer', 'copernicus', 'tatra', 'krakow'];   // conversations and longer texts, in turn
