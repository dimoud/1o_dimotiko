#!/usr/bin/env python3
"""
Φέρνει το περιεχόμενο από τον Πίνακα διαχείρισης (Φύλλο Google, μέσω Apps Script) πριν από την παραγωγή.

  python3 build/fere_apo_fyllo.py --url "$DEDOMENA_URL" --kleidi "$DEDOMENA_KLEIDI" \
         --dedomena _dedomena --meson .cache/meson

Γράφει:
  _dedomena/anartiseis.json, _dedomena/selides.json   (ίδια μορφή με την εξαγωγή WordPress)
  .cache/meson/fotografies/drive/<id>-{800,1600}.webp + diastaseis.json
  .cache/meson/arxeia/drive/<id>/<όνομα>
Οι φωτογραφίες και τα αρχεία κατεβαίνουν μία φορά (κρυφή μνήμη του Actions).
Ασφάλεια: αν το Φύλλο δεν επιστρέψει καμία ανάρτηση, σταματά με κωδικό 3 και η παραγωγή
γίνεται από τα δεδομένα του αποθετηρίου (δεν «αδειάζει» ποτέ ο ιστότοπος).
"""
import argparse, base64, io, json, os, re, shutil, sys, threading, time, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image, ImageOps

RIZA = Path(__file__).resolve().parent.parent


class Oristiko(RuntimeError):
    pass


def fere(url, params, prospatheies=4):
    q = url + ('&' if '?' in url else '?') + urllib.parse.urlencode(params)
    for i in range(prospatheies):
        try:
            with urllib.request.urlopen(q, timeout=120) as r:
                d = json.loads(r.read().decode('utf-8'))
            if d.get('sfalma'):
                raise Oristiko(d['sfalma'])       # απάντηση του Πίνακα: δεν έχει νόημα νέα προσπάθεια
            return d
        except Oristiko:
            raise
        except Exception as e:
            if i == prospatheies - 1:
                raise
            print(f'  ξαναδοκιμή ({e})', file=sys.stderr)
            time.sleep(3 * (i + 1))


def katharo(onoma):
    return re.sub(r'[^\w.\-]+', '_', onoma, flags=re.U).strip('_') or 'arxeio'


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--url', required=True)
    ap.add_argument('--kleidi', required=True)
    ap.add_argument('--dedomena', default='_dedomena')
    ap.add_argument('--meson', default='.cache/meson')
    a = ap.parse_args()
    dd, mm = Path(a.dedomena), Path(a.meson)
    dd.mkdir(parents=True, exist_ok=True)
    (mm / 'fotografies' / 'drive').mkdir(parents=True, exist_ok=True)
    (mm / 'arxeia' / 'drive').mkdir(parents=True, exist_ok=True)
    # λογότυπα δικτύων: πάντα από το αποθετήριο
    if (RIZA / 'meson' / 'logotypa').exists():
        shutil.copytree(RIZA / 'meson' / 'logotypa', mm / 'logotypa', dirs_exist_ok=True)

    d = fere(a.url, {'api': 'dedomena', 'k': a.kleidi})
    an = d.get('anartiseis', [])
    if not an:
        print('Το Φύλλο δεν έδωσε αναρτήσεις· η παραγωγή γίνεται από τα δεδομένα του αποθετηρίου.', file=sys.stderr)
        sys.exit(3)

    dims_p = mm / 'fotografies' / 'diastaseis.json'
    dims = json.load(open(dims_p)) if dims_p.exists() else {}
    # Ό,τι δεν είναι στο Drive (κεντρική φωτογραφία αρχικής, παλιά αρχεία) έρχεται από το meson/ του αποθετηρίου
    for sub in ('fotografies', 'arxeia'):
        if (RIZA / 'meson' / sub).exists():
            shutil.copytree(RIZA / 'meson' / sub, mm / sub, dirs_exist_ok=True, ignore=shutil.ignore_patterns('diastaseis.json'))
    rd = RIZA / 'meson' / 'fotografies' / 'diastaseis.json'
    if rd.exists():
        for k, v in json.load(open(rd)).items():
            dims.setdefault(k, v)
    nea = 0

    def foto(fid):
        nonlocal nea
        rel = f'drive/{fid}.jpg'
        if (mm / 'fotografies' / f'drive/{fid}-1600.webp').exists() and rel in dims:
            return rel
        if fid in apotyximena:
            return None
        x = fere(a.url, {'api': 'arxeio', 'id': fid, 'k': a.kleidi})
        im = ImageOps.exif_transpose(Image.open(io.BytesIO(base64.b64decode(x['data'])))).convert('RGB')
        for w in (1600, 800):
            c = im.copy()
            c.thumbnail((w, w * 2))
            c.save(mm / 'fotografies' / f'drive/{fid}-{w}.webp', 'WEBP', quality=82, method=6)  # χωρίς EXIF
            if w == 1600:
                dims[rel] = list(c.size)
        nea += 1
        return rel

    def arxeio(f):
        onoma = katharo(f.get('onoma') or f['id'])
        rel = f'drive/{f["id"]}/{onoma}'
        p = mm / 'arxeia' / rel
        if not p.exists():
            x = fere(a.url, {'api': 'arxeio', 'id': f['id'], 'k': a.kleidi})
            p.parent.mkdir(parents=True, exist_ok=True)
            p.write_bytes(base64.b64decode(x['data']))
        return rel

    # Προφόρτωση όλων των νέων φωτογραφιών παράλληλα (πρώτη φορά: εκατοντάδες, μία-μία θα έπαιρνε ~40΄)
    kleidaria = threading.Lock()
    apotyximena = set()
    ola = [f['id'] for r in an for f in (r.get('fotografies') or [])]
    ola += [x['id'] for s in d.get('selides', []) for x in (s.get('fotografies') or [])]
    leipoun = []
    for i in dict.fromkeys(ola):
        w1600 = mm / 'fotografies' / f'drive/{i}-1600.webp'
        if w1600.exists() and (mm / 'fotografies' / f'drive/{i}-800.webp').exists():
            if f'drive/{i}.jpg' not in dims:          # η κρυφή μνήμη έχει την εικόνα αλλά όχι τις διαστάσεις
                try:
                    with Image.open(w1600) as im0:
                        dims[f'drive/{i}.jpg'] = list(im0.size)
                except Exception:
                    leipoun.append(i)
            continue
        leipoun.append(i)
    yparxoun = len(list((mm / 'fotografies' / 'drive').glob('*-1600.webp')))
    print(f'Φωτογραφίες: {len(set(ola))} συνολικά, {yparxoun} ήδη στην κρυφή μνήμη, {len(leipoun)} νέες για λήψη.', flush=True)

    def proforosi(fid):
        try:
            x = fere(a.url, {'api': 'arxeio', 'id': fid, 'k': a.kleidi})
            im = ImageOps.exif_transpose(Image.open(io.BytesIO(base64.b64decode(x['data'])))).convert('RGB')
            for w in (1600, 800):
                c = im.copy()
                c.thumbnail((w, w * 2))
                c.save(mm / 'fotografies' / f'drive/{fid}-{w}.webp', 'WEBP', quality=82, method=4)  # χωρίς EXIF
                if w == 1600:
                    with kleidaria:
                        dims[f'drive/{fid}.jpg'] = list(c.size)
        except Exception as e:
            apotyximena.add(fid)
            print(f'  φωτογραφία {fid}: {e} (παραλείπεται)', file=sys.stderr, flush=True)
    with ThreadPoolExecutor(8) as ex:
        for n, _ in enumerate(ex.map(proforosi, leipoun), 1):
            if n % 25 == 0:
                print(f'  {n}/{len(leipoun)}', flush=True)

    out = []
    for r in an:
        try:
            out.append({
                'id': r['id'], 'imerominia': str(r['imerominia'])[:10], 'titlos': r['titlos'], 'keimeno': r.get('keimeno') or '',
                'fotografies': [x for x in ({'arxeio': foto(f['id']), 'perigrafi': f.get('perigrafi', '')} for f in r.get('fotografies') or []) if x['arxeio']],
                'arxeia': [arxeio(f) for f in r.get('arxeia') or []],
                'video': r.get('video') or [], 'syggrafeas': r.get('syggrafeas') or '', 'enotita': r['enotita'], 'alles_enotites': r.get('alles_enotites') or [],
                'taxeis': r.get('taxeis') or [], 'diktya': r.get('diktya') or [], 'katastasi': 'Δημοσιευμένη',
                'dimosiefthike': str(r.get('dimosiefthike') or '')[:16]})
        except Exception as e:
            print(f'  παράλειψη ανάρτησης {r.get("id")}: {e}', file=sys.stderr)
    json.dump(out, open(dd / 'anartiseis.json', 'w', encoding='utf-8'), ensure_ascii=False)

    # Σελίδες: βάση το periexomeno/selides.json (δομή, ομάδες, δίκτυα)· από το Φύλλο τα κείμενα και τα αρχεία
    base = json.load(open(RIZA / 'periexomeno' / 'selides.json', encoding='utf-8'))
    apo = {s['id']: s for s in d.get('selides', [])}
    for s in base:
        f = apo.get(s['id'])
        if not f:
            continue
        for k in ('titlos', 'perigrafi', 'keimeno', 'simeiosi', 'katastasi'):
            if f.get(k) not in (None, ''):
                s[k] = f[k]
        if f.get('omada') in ('sxoleio', 'goneis', 'zoi'):   # μενού και σειρά: όπως τα όρισε η Διεύθυνση στον Πίνακα
            s['omada'] = f['omada']
            try:
                s['seira'] = float(f['seira'])
            except (KeyError, TypeError, ValueError):
                pass
        s['fotografies'] = [y for y in ({'arxeio': foto(x['id']), 'perigrafi': x.get('perigrafi', '')} for x in f.get('fotografies') or []) if y['arxeio']]
        s['arxeia'] = [arxeio(x) for x in f.get('arxeia') or []]
        s.pop('apo_wp', None)
    # Νέες σελίδες που έφτιαξε η Διεύθυνση από τον Πίνακα (υπάρχουν μόνο στο Φύλλο)
    yparxoun = {s['id'] for s in base}
    for f in d.get('selides', []):
        if not f.get('id') or f['id'] in yparxoun or f.get('omada') not in ('sxoleio', 'goneis', 'zoi'):
            continue
        try:
            seira = float(f.get('seira') or 99)
        except (TypeError, ValueError):
            seira = 99
        base.append({'id': f['id'], 'omada': f['omada'], 'seira': seira, 'titlos': f.get('titlos') or f['id'],
                     'perigrafi': f.get('perigrafi') or f.get('titlos') or '', 'keimeno': f.get('keimeno') or '',
                     'simeiosi': f.get('simeiosi') or '', 'katastasi': f.get('katastasi') or 'Πρόχειρο',
                     'fotografies': [y for y in ({'arxeio': foto(x['id']), 'perigrafi': x.get('perigrafi', '')} for x in f.get('fotografies') or []) if y['arxeio']],
                     'arxeia': [arxeio(x) for x in f.get('arxeia') or []]})
    # Δίκτυα: είδος, σύνδεσμος φορέα και λογότυπο από το periexomeno/diktya.json· τίτλο, περιγραφή, κείμενο,
    # φωτογραφίες και έγγραφα τα αλλάζει η Διεύθυνση στον Πίνακα (σελίδες ομάδας «diktya» στο Φύλλο).
    dk = json.load(open(RIZA / 'periexomeno' / 'diktya.json', encoding='utf-8'))
    dk_f = {f['id']: f for f in d.get('selides', []) if f.get('omada') == 'diktya'}
    dk_out = []
    for x in dk:
        f = dk_f.get(x['id'])
        if f:
            if f.get('katastasi') in ('Αποσυρμένη', 'Πρόχειρο'):
                continue
            for k in ('titlos', 'perigrafi', 'keimeno'):
                if f.get(k) not in (None, ''):
                    x[k] = f[k]
            x['fotografies'] = [y for y in ({'arxeio': foto(z['id']), 'perigrafi': z.get('perigrafi', '')} for z in f.get('fotografies') or []) if y['arxeio']]
            x['arxeia'] = [arxeio(z) for z in f.get('arxeia') or []]
        dk_out.append(x)
    # Νέα δίκτυα ή προγράμματα που πρόσθεσε η Διεύθυνση από τον Πίνακα (υπάρχουν μόνο στο Φύλλο)
    gnosta = {x['id'] for x in dk}
    for f in sorted(dk_f.values(), key=lambda f: float(f.get('seira') or 99) if str(f.get('seira') or '').replace('.', '', 1).isdigit() else 99):
        if f['id'] in gnosta or f.get('katastasi') != 'Δημοσιευμένη':
            continue
        try:
            fot = [y for y in ({'arxeio': foto(z['id']), 'perigrafi': z.get('perigrafi', '')} for z in f.get('fotografies') or []) if y['arxeio']]
        except Exception as e:
            print(f'  φωτογραφίες δικτύου {f["id"]}: {e}', file=sys.stderr)
            fot = []
        dk_out.append({'id': f['id'], 'seira': 100 + len(dk_out), 'titlos': f.get('titlos') or f['id'], 'eidos': 'Δίκτυο / Πρόγραμμα',
                       'perigrafi': f.get('perigrafi') or '', 'keimeno': f.get('keimeno') or '', 'fotografies': fot,
                       'arxeia': [arxeio(z) for z in f.get('arxeia') or []]})
    json.dump(dk_out, open(dd / 'diktya.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    # Γενικά της ιστοσελίδας (καλωσόρισμα, εξώφυλλο, χρήσιμοι σύνδεσμοι, επικοινωνία): σελίδες ομάδας «genika».
    # Μόνο οι δημοσιευμένες· αν μία λείπει ή αποσυρθεί, το build κρατά τις τιμές του αποθετηρίου.
    genika = {}
    for f in d.get('selides', []):
        if f.get('omada') != 'genika' or f.get('katastasi') != 'Δημοσιευμένη':
            continue
        fot = []
        for z in f.get('fotografies') or []:
            try:
                rel = foto(z['id']) if z.get('id') else None
            except Exception as e:
                print(f'  φωτογραφία γενικών {z.get("id")}: {e} (παραλείπεται)', file=sys.stderr)
                rel = None
            if rel:
                fot.append({'arxeio': rel, 'perigrafi': z.get('perigrafi', ''), 'anartisi': z.get('anartisi', '')})
        genika[f['id']] = {'titlos': f.get('titlos') or '', 'perigrafi': f.get('perigrafi') or '', 'keimeno': f.get('keimeno') or '', 'fotografies': fot}
    json.dump(genika, open(dd / 'genika.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    if (RIZA / 'periexomeno' / 'selides-wp.json').exists():
        shutil.copy2(RIZA / 'periexomeno' / 'selides-wp.json', dd / 'selides-wp.json')
    json.dump(base, open(dd / 'selides.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    with open(dims_p, 'w') as fh:
        json.dump(dims, fh)
    print(f'Από το Φύλλο: {len(out)} αναρτήσεις, {len(apo)} σελίδες, {len(leipoun) - len(apotyximena) + nea} νέες φωτογραφίες.')


if __name__ == '__main__':
    main()
