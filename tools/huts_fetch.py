#!/usr/bin/env python3
"""Overland's Habit: ορεινά καταφύγια όλου του κόσμου από το OpenStreetMap (ODbL).
Χρήση: python3 tools/huts_fetch.py <φάκελος>   -> ένα TSV ανά κομμάτι του χάρτη. Ένα αίτημα κάθε φορά, με παύση, για να μη φορτώνει το Overpass.
Από τα amenity=shelter μόνο όσα κοιμίζουν άνθρωπο (basic_hut, lean_to, rock_shelter), όχι στάσεις, κιόσκια και υπόστεγα."""
import os, sys, time, urllib.parse, urllib.request
F = ('::type,::id,::lat,::lon,tourism,amenity,shelter_type,name,"name:en",ele,access,fee,capacity,beds,drinking_water,toilets,fireplace,stove,mattress,'
     'power_supply,electricity,reservation,winter_room,locked,opening_hours,operator,website,disused,abandoned,ruins,description')
# (νότος, δύση, βορράς, ανατολή): πυκνές ζώνες σε μικρότερα κομμάτια
B = [(-60,-180,0,-30),(-60,-30,0,60),(-60,60,0,180),(0,-180,40,-30),(40,-180,72,-90),(40,-90,72,-30),(0,-30,43,20),(0,20,43,60),(0,60,43,100),(0,100,43,180),
     (43,-30,49,8),(43,8,47,12),(43,12,49,20),(47,8,49,12),(43,20,49,60),(49,-30,58,8),(49,8,58,20),(49,20,58,60),(58,-30,63,11),(63,-30,82,15),(58,11,82,20),(58,20,82,60),
     (43,60,82,120),(43,120,82,180),(72,-180,84,-30)]
out = sys.argv[1]; os.makedirs(out, exist_ok=True); bad = []
def get(q):
    r = urllib.request.Request('https://overpass-api.de/api/interpreter', data=urllib.parse.urlencode({'data': q}).encode(),
                               headers={'User-Agent': 'OverlandsHabit-data/1.0'})
    return urllib.request.urlopen(r, timeout=320).read().decode()
for i, b in enumerate(B):
    bb = ','.join(map(str, b))
    q = (f'[out:csv({F};true;"\\t")][timeout:280][bbox:{bb}];(nwr["tourism"~"^(alpine_hut|wilderness_hut)$"];'
         'nwr["amenity"="shelter"]["shelter_type"~"^(basic_hut|lean_to|rock_shelter)$"];);out center;')
    for k in range(5):
        try:
            s = get(q)
            if not s.startswith('@type') or 'runtime error' in s[-500:]: raise RuntimeError(s[-300:])
            open(f'{out}/{i:02d}.tsv', 'w').write(s); print(i, bb, s.count('\n') - 1, flush=True); break
        except Exception as e:
            print(i, bb, 'ξανά', k, str(e)[:200], flush=True); time.sleep(30 * (k + 1))
    else: bad.append(i)
    time.sleep(4)
print('Λείπουν:', bad)
sys.exit(bool(bad))
