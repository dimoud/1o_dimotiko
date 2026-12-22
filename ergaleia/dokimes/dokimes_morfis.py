"""Μορφή κειμένου: build/md.py και η προεπισκόπηση του Πίνακα (siteMd) βγάζουν ακριβώς το ίδιο, και τα έντονα δεν χαλάνε.
python3 ergaleia/dokimes/dokimes_morfis.py   (χρειάζεται node)"""
import json
import subprocess
import sys
from pathlib import Path

RIZA = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(RIZA / 'build'))
import md  # noqa: E402

S = (RIZA / 'diaxeirisi' / 'Index.html').read_text(encoding='utf-8')
KANONES = [   # (κείμενο του Φύλλου, τι πρέπει να υπάρχει στο HTML)
    ('το **{{mple:Σχολείο}}**{{mple:,}} και', '<strong><span class="t-mple">Σχολείο</span></strong><span class="t-mple">,</span>'),   # 22/12/2026
    ('"**{{prasino:βοηθώ}}**",', '"<strong><span class="t-prasino">βοηθώ</span></strong>",'),
    ('**έντονο**λέξη', '<strong>έντονο</strong>λέξη'),
    ('από *06/03**έως 2*.', '<em>06/03</em> <em>έως 2</em>.'),                                                                        # WordPress
    ('[*Α**(Β)*](https://a.gr)', '<em>Α</em> <em>(Β)</em>'),
    ('https://https//a.gr/?utm_source=x', 'href="https://a.gr/"'),
]


def blk(a, b):
    i = S.index(a)
    return S[i:S.index(b, i) + len(b)]


keimena = [k for k, _ in KANONES] + ['**', '- [*x*](#a)', '*α**β**γ* δ', '### **{{mple:Τ}}**{{mple:!}}']
for f in ('anartiseis', 'selides', 'selides-wp'):
    keimena += [p.get('keimeno') or '' for p in json.loads((RIZA / 'periexomeno' / f'{f}.json').read_text(encoding='utf-8'))]
js = (blk('var MORFES = ', '};') + '\n' + blk('function ontotites_(x)', '\n}\n') + '\n' + blk('var siteMd = (function', '})();')
      + '\nlet t="";process.stdin.on("data",d=>t+=d).on("end",()=>console.log(JSON.stringify(JSON.parse(t).map(c=>siteMd(c)))))')
r = subprocess.run(['node', '-e', js], input=json.dumps(keimena), capture_output=True, text=True)
if r.returncode:
    sys.exit(r.stderr[:1500])
lathi = [f'διαφορά προεπισκόπησης: {k[:70]!r}' for k, o in zip(keimena, json.loads(r.stdout)) if md.pros_html(k) != o]
lathi += [f'μορφή: {k!r} → {md.pros_html(k)}' for k, h in KANONES if h not in md.pros_html(k)]
print(f'{len(keimena)} κείμενα, {len(KANONES)} κανόνες, {len(lathi)} λάθη')
for x in lathi:
    print('  - ' + x)
sys.exit(1 if lathi else 0)
