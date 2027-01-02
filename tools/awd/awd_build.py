#!/usr/bin/env python3
"""Φτιάχνει το docs/overland/vehicles4.js από το awd-list.txt, fill-list.txt και τα δεδομένα NHTSA.
Χρήση: python3 awd_build.py <φάκελος με 2000.json … 2026.json> 
Πηγή: https://vpic.nhtsa.dot.gov/api/vehicles/GetCanadianVehicleSpecifications/?Year=2020&Make=&Model=&units=Metric&format=json
Κανόνας: ό,τι βρίσκεται στο NHTSA μπαίνει ως στοιχείο με πηγή (διάμεσος), ό,τι λείπει μπαίνει στο πεδίο εκτιμήσεων και φαίνεται με «≈»."""
import json, os, re, statistics as st, sys

here = os.path.dirname(os.path.abspath(__file__))
src = sys.argv[1]
AWD = re.compile(r'\b(AWD|4WD|4X4|4MATIC\+?|QUATTRO|X-?DRIVE\w*|4MOTION|ALL4|SH-AWD|XWD)\b', re.I)
XDR = re.compile(r'xDRIVE', re.I)
TWO = re.compile(r'\b(FWD|RWD|2WD|4X2|SDRIVE\w*)\b', re.I)
rows = []
for y in range(2000, 2027):
    for r in json.load(open(os.path.join(src, f'{y}.json')))['Results']:
        s = {x['Name']: x['Value'] for x in r['Specs']}
        rows.append((y, s))
        
def years(t):
    a, _, b = t.partition('-')
    return int(a), int(b) if b else (2100 if '-' in t else int(a))

def num(s, k):
    try:
        return float(s[k])
    except (KeyError, TypeError, ValueError):
        return 0

def nhtsa(rx, yr, wbref, free=False):
    """Διάμεσος βάρος, μετατρόχιο, ύψος, μεταξόνιο. «!» στο τέλος = το μοντέλο βγαίνει ΜΟΝΟ τετρακίνητο ή δεν το γράφει."""
    free = free or rx.endswith('!')
    mk, _, m = rx.rstrip('!').partition('~')
    m = re.compile(r'^' + (m if m.startswith('.*') else '(' + m + ')'), re.I)
    a, b = years(yr)
    hit = []
    for y, s in rows:
        n = s.get('Model') or ''
        # το έτος αλλαγής γενιάς έχει και τα δύο μοντέλα: κρατάμε όσα ταιριάζουν στο μεταξόνιο
        if not (a <= y <= b and (s.get('Make') or '').startswith(mk) and m.search(n)) or TWO.search(n):
            continue
        if not (AWD.search(n) or XDR.search(n) or mk == 'SUBARU' or mk == 'RIVIAN' or free):
            continue
        if wbref and num(s, 'WB') and abs(num(s, 'WB') * 10 - wbref) > max(60, wbref * .035):
            continue
        hit.append(s)
    def med(f, lo, hi):
        v = [x for x in map(f, hit) if lo <= x <= hi]
        return st.median(v) if v else 0
    out = [round(med(lambda s: num(s, 'CW'), 700, 4800)),
           round(med(lambda s: (num(s, 'TWF') + num(s, 'TWR')) / 2, 110, 190) / 100, 2),
           round(med(lambda s: num(s, 'OH'), 105, 290) / 100, 2),
           round(med(lambda s: num(s, 'WB'), 180, 480) * 10)]
    return out, len(hit)

def js(a):
    while a and not a[-1]:
        a.pop()
    return '[' + ','.join(str(int(x)) if x == int(x) else str(x) for x in a) + ']'

TR = {'E': 1.55, 'B': 1.53, 'A': 1.60, 'G': 1.57, 'Z': 1.63, 'L': 1.62, 'N': 1.60, 'V': 1.55, 'X': 1.65, 'F': 1.72, 'W': 1.6, 'P': 1.55, 'S': 1.4}
out, got, warn = [], 0, []
for ln in open(os.path.join(here, 'awd-list.txt'), encoding='utf-8'):
    ln = ln.strip()
    if not ln or ln.startswith('#'):
        continue
    mk, m, yr, c, rest = ln.split('|', 4)
    rx, e = rest.rsplit('|', 1)  # το regex μπορεί να έχει κι αυτό «|»
    e = [float(x) for x in e.split(',')]
    q, n = nhtsa(rx, yr, e[2]) if rx else ([0] * 4, 0)
    if rx and not n:
        # τα νεότερα έτη δεν γράφουν κίνηση: οι διαστάσεις ισχύουν, το βάρος μπορεί να είναι του 2WD, άρα μένει εκτίμηση
        q, n = nhtsa(rx, yr, e[2], True)
        q[0] = 0
    if q[2] and abs(q[2] * 1000 / e[1] - 1) > .07:
        q[2] = 0
    if rx and not n:
        warn.append(f'{mk} {m} {yr}')
    if n:
        got += 1
        if e[0] and q[0] and abs(q[0] / e[0] - 1) > .15 or q[2] and abs(q[2] * 1000 / e[1] - 1) > .07:
            warn.append(f'ΔΙΑΦΟΡΑ {mk} {m}: NHTSA {q} εκτίμηση {e} n={n}')
    # εκτιμήσεις μόνο για ό,τι λείπει: [curb, clr, track, h, wb]
    est = [0 if q[0] else e[0], e[3], 0 if q[1] else TR[c], 0 if q[2] else round(e[1] / 1000, 2), 0 if q[3] else e[2]]
    out.append((mk.lower(), m.lower(), yr, '["%s","%s","%s",%s,"%s","%s",%s]' % (
        mk, m, yr, js([0, q[0], 0, 0, 0, 0, 0, 0, q[1], q[2], q[3]]), 'NHTSA / Transport Canada' if n else '', c, js(est))))
# παλιές εγγραφές του vehicles3.js χωρίς βάρος ή διαστάσεις: μπαίνουν ως «≈», γιατί αλλάζουν με καμπίνα και κινητήρα
fill = []
for ln in open(os.path.join(here, 'fill-list.txt'), encoding='utf-8'):
    ln = ln.strip()
    if not ln or ln.startswith('#'):
        continue
    mk, m, yr, rest = ln.split('|', 3)
    rx, wb = rest.rsplit('|', 1)
    q, n = nhtsa(rx, yr, float(wb))
    if not n:
        q, n = nhtsa(rx, yr, float(wb), True)
    if n:
        fill.append('["%s","%s","%s",%s]' % (mk, m, yr, js([q[0], 0, q[1], q[2], q[3]])))
    else:
        warn.append(f'ΧΩΡΙΣ ΣΤΟΙΧΕΙΑ {mk} {m} {yr}')
out.sort(key=lambda x: (x[0], x[1], x[2]))
open(os.path.join(here, '..', '..', 'docs', 'overland', 'vehicles4.js'), 'w', encoding='utf-8').write(
    '/* ===== Overland’s Habit · τετρακίνητα από το 2000 και μετά, κυρίως χωρίς low range =====\n'
    '   Φτιάχνεται από tools/awd/awd-list.txt με tools/awd/awd_build.py: μην το γράφεις με το χέρι.\n'
    '   Ίδια σειρά πεδίων με το vehicles3.js και στο τέλος εκτιμήσεις [curb, clr, track, h, wb], που φαίνονται ΠΑΝΤΑ με «≈». */\n'
    'if(typeof VEH3!=="undefined")VEH3.push(\n' + ',\n'.join(x[3] for x in out) + '\n);\n'
    '/* εκτιμήσεις για παλιότερες εγγραφές (NHTSA, μέση έκδοση) */\n'
    'if(typeof VEH3!=="undefined")[\n' + ',\n'.join(fill) + '\n].forEach(([a,b,c,e])=>{const r=VEH3.find(x=>x[0]===a&&x[1]===b&&x[2]===c);if(r&&!r[6])r[6]=e});\n')
print(len(fill), 'συμπληρώσεις,', len(out), 'οχήματα,', got, 'με στοιχεία NHTSA')
print('\n'.join(warn))
