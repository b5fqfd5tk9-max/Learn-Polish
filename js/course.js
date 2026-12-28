/* The course: the stages that are ready, the topics in each, and the short steps in each topic.
   step: k key, t title, s sections of the notes to show, f groups of questions (one or more), only: restrict question ids. LATER: the stages still to come. */
const COURSE = [
  { n: 1, t: 'First sentences', d: 'Read any word aloud, introduce yourself, talk about what you do and order in a café.', topics: ['sounds', 'byc', 'gender', 'present', 'acc', 'ins'] }
];
const LATER = [
  { n: 2, t: 'Everyday life', d: 'Possession and negatives, places, plurals, numbers, prices and time, and going from place to place.' },
  { n: 3, t: 'Past and future', d: 'The past tense, pairs of verbs, plans, likes, commands and all the pronouns.' },
  { n: 4, t: 'Longer sentences', d: 'The remaining plurals, comparison, relative clauses, conditions and the passive.' }
];
const STEPS = {
  sounds: [
    { k: 'a', t: 'Letters that surprise', s: [0], f: ['le'] },
    { k: 'b', t: 'Sz, cz, rz: two letters, one sound', s: [1], f: ['di'] },
    { k: 'c', t: 'Soft consonants: \u015b, \u0107, \u017a, \u0144', s: [2], f: ['so'] },
    { k: 'd', t: 'Stress and the ends of words', s: [3], f: ['st', 'en'] }],
  byc: [
    { k: 'a', t: 'I am, you are', s: [0], f: ['pr'] },
    { k: 'b', t: 'This is, questions and not', s: [1, 2], f: ['qn'] },
    { k: 'c', t: 'The polite you: pan and pani', s: [3], f: ['pa'] }],
  gender: [
    { k: 'a', t: 'Three genders', s: [0], f: ['tn'] },
    { k: 'b', t: 'Adjectives that agree', s: [1], f: ['ag'] },
    { k: 'c', t: 'My, your, our and which', s: [2], f: ['ps'] }],
  present: [
    { k: 'a', t: 'Czytam, czytasz', s: [0, 1], f: ['am'] },
    { k: 'b', t: 'M\u00f3wi\u0119, m\u00f3wisz', s: [2], f: ['is'] },
    { k: 'c', t: 'Pisz\u0119, piszesz', s: [3], f: ['es'] },
    { k: 'd', t: 'Irregular verbs: want, can, eat, go', s: [4], f: ['ir'] }],
  acc: [
    { k: 'a', t: 'The object: feminine nouns', s: [0], f: ['fe'] },
    { k: 'b', t: 'Masculine and neuter nouns', s: [1], f: ['ma'] },
    { k: 'c', t: 'Ordering, waiting, and me, you, him', s: [2], f: ['pp'] }],
  ins: [
    { k: 'a', t: 'Saying what you are', s: [0, 1], f: ['by'] },
    { k: 'b', t: 'With: z', s: [2], f: ['z'] },
    { k: 'c', t: 'By bus, with a pen, in front of', s: [3], f: ['me'] }]
};
/* The questions on the rule itself (`understand` in the topic file, by row) that belong to each step: asked when the learner comes back to it. */
const RULE_QS = {
  'sounds.a': [0, 4], 'sounds.b': [5], 'sounds.c': [2], 'sounds.d': [1, 3], 'byc.a': [0, 1], 'byc.b': [3, 4], 'byc.c': [2],
  'gender.a': [0], 'gender.b': [1, 3], 'gender.c': [2, 4], 'present.a': [0, 1, 3], 'present.b': [4], 'present.c': [2], 'present.d': [5],
  'acc.a': [0, 2], 'acc.b': [1, 3], 'acc.c': [4], 'ins.a': [0, 1, 4], 'ins.b': [3], 'ins.c': [2]
};
const TOPIC_ORDER = COURSE.flatMap(l => l.topics);
const STEP_ORDER = TOPIC_ORDER.flatMap(t => STEPS[t].map(s => t + '.' + s.k));
const stepOf = key => { const [t, k] = key.split('.'); return STEPS[t].find(s => s.k === k); };
