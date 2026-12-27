"""Word forms from Morfeusz 2 and its dictionary SGJP (Grammatical Dictionary of Polish).   pip install morfeusz2
   python3 tools/forms.py            writes content/forms.js: every form that the app needs of each word in content/vocab.js and content/lexicon.js
   python3 tools/forms.py check F    F: a JSON list of Polish sentences (node tests/check.js words F writes it). Lists each word that SGJP does not know.
   Never write a form into content/forms.js by hand."""
import json, re, sys, pathlib
import morfeusz2
ROOT = pathlib.Path(__file__).resolve().parent.parent
M = morfeusz2.Morfeusz(generate=True, analyse=True)
CASES = ['nom', 'gen', 'dat', 'acc', 'inst', 'loc']
SKIP = {'daw.', 'przest.', 'rzad.', 'gwar.', 'neg.', 'wulg.', 'pot.', 'reg.'}

# Words that share a spelling with another word: a form that only the right one has. And old or rare variants that a beginner does not need.
MINE = {'Polska': 'Polsce', 'stać': 'stoję'}
DROP = set('ma me mego memu mym mej mą mych mymi twa twe twego twemu twym twej twą twych twymi któren kolacyj restauracyj lekcyj historyj Maryj Anglij kuchen zieleni przystanka samolota '
           'roki roków rokom rokami rokach dnie Polakowie Niemcowie torb babć kawiarń kuchń pokojów hotelów Ań'.split())

def gen(lemma):
    groups = {}
    for f, l, t, _, q in M.generate(lemma):
        if f not in DROP or t.startswith('fin'): groups.setdefault(l, []).append((f, t.split(':'), set(q)))
    if lemma in MINE: groups = {l: g for l, g in groups.items() if any(f == MINE[lemma] for f, _, _ in g)}
    return [x for g in groups.values() for x in g]

def pick(forms):
    plain = [f for f, q in forms if not q & SKIP]
    out = []
    for f in plain or [f for f, q in forms]:
        if f not in out: out.append(f)
    return '/'.join(out)

def noun(w, code):
    if w == 'Burek': return [f.capitalize() for f in noun('burek', code)]
    g = {'n': 'n', 'pl': None}.get(code, code)
    F = [(f, t, q) for f, t, q in gen(w) if t[0] == 'subst' and (g is None or g in t[3].split('.'))]
    out = []
    for num in ('sg', 'pl'):
        for c in CASES:
            L = [(f, q) for f, t, q in F if t[1] == num and c in t[2].split('.')]
            if code == 'm1' and num == 'pl' and c == 'nom':
                L = [(f, q) for f, t, q in F if t[1] == num and c in t[2].split('.') and 'depr' not in t] or L
            out.append(pick(L))
    return out

def adjective(w):
    F = [(f, t, q) for f, t, q in gen(w) if t[0] == 'adj' and t[4] == 'pos']
    def g(num, case, gen_): return pick([(f, q) for f, t, q in F if t[1] == num and case in t[2].split('.') and gen_ in t[3].split('.')])
    return [g('sg', 'nom', 'm1'), g('sg', 'nom', 'f'), g('sg', 'nom', 'n'), g('sg', 'gen', 'm1'), g('sg', 'dat', 'm1'), g('sg', 'inst', 'm1'),
            g('sg', 'gen', 'f'), g('sg', 'acc', 'f'), g('sg', 'inst', 'f'), g('pl', 'nom', 'm1'), g('pl', 'nom', 'f'), g('pl', 'gen', 'f'), g('pl', 'dat', 'f'), g('pl', 'inst', 'f')]

def verb(w):
    F = [(f, t, q) for f, t, q in gen(w.replace(' się', ''))]
    if w == 'być': return ['jestem', 'jesteś', 'jest', 'jesteśmy', 'jesteście', 'są']
    out = []
    for num in ('sg', 'pl'):
        for p in ('pri', 'sec', 'ter'):
            out.append(pick([(f, q) for f, t, q in F if t[0] == 'fin' and t[1] == num and t[2] == p]))
    return out

def words():
    out = []
    for name in ('vocab', 'lexicon'):
        text = (ROOT / 'content' / (name + '.js')).read_text()
        for l in text.split('\n'):
            p = l.split('|')
            if len(p) >= 3 and p[2] in ('m1', 'm2', 'm3', 'f', 'n', 'pl', 'v', 'a'): out.append((p[0], p[2]))
    return out

def write():
    rows, bad = [], []
    extra = [('ten', 'a'), ('mój', 'a'), ('twój', 'a'), ('nasz', 'a'), ('wasz', 'a'), ('jaki', 'a'), ('który', 'a')]
    for w, c in words() + extra:
        f = verb(w) if c == 'v' else adjective(w) if c == 'a' else noun(w, c)
        need = range(6) if c == 'v' else range(6, 12) if c == 'pl' else range(6) if c in ('m1', 'm2', 'm3', 'f', 'n') else range(len(f))
        if any(not f[i] for i in need): bad.append((w, c, f))
        rows.append(w + '|' + c + '|' + ' '.join(x or '-' for x in f))
    if bad: print('INCOMPLETE', *bad, sep='\n  '); 
    copy = M.dict_copyright().split('\n')[0]
    (ROOT / 'content' / 'forms.js').write_text("/* The forms of the words. Written by tools/forms.py from " + M.dict_id() + ', never by hand.\n   SGJP: ' + copy + '. Its licence is in tools/SGJP-LICENCE.txt.\n'
        '   nouns: singular then plural, each nominative genitive dative accusative instrumental locative. verbs: the six persons of the present.\n'
        '   adjectives: m f n nominative; masculine genitive dative instrumental; feminine genitive accusative instrumental; plural with men, plural without, genitive, dative, instrumental. */\n'
        'const FORMS = `\n' + '\n'.join(rows) + '\n`;\n')
    (ROOT / 'tools' / 'SGJP-LICENCE.txt').write_text(M.dict_copyright().strip() + '\n')
    print(len(rows), 'words written')

def check(path):
    bad = {}
    for s in json.loads(pathlib.Path(path).read_text()):
        for w in re.findall(r"[^\W\d_]+", s):
            if all(t[2][2] == 'ign' for t in M.analyse(w)): bad.setdefault(w, s)
    for w, s in bad.items(): print('NOT IN SGJP', w, '|', s)
    print(len(bad), 'unknown'); return bad

if __name__ == '__main__':
    check(sys.argv[2]) if len(sys.argv) > 2 and sys.argv[1] == 'check' else write()
