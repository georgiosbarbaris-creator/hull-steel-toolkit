#!/usr/bin/env python3
"""Overland's Habit: camper stops και χώροι για σκηνή σε Ευρώπη, ΗΠΑ, Καναδά και Αυστραλία από το OpenStreetMap (ODbL), μία χώρα τη φορά.
Χρήση: python3 tools/camper_fetch.py <φάκελος> [IE,MC]   -> ένα CSV ανά χώρα. Σε ένα αίτημα κάθε φορά, με παύση, για να μη φορτώνει το Overpass."""
import os, sys, time, urllib.parse, urllib.request
CC = "AD AL AM AT BA BE BG BY CH CY CZ DE DK EE ES FI FO FR GB GE GR HR HU IE IS IT LI LT LU LV MC MD ME MK MT NL NO PL PT RO RS SE SI SK SM TR UA XK US CA AU".split()
if len(sys.argv) > 2: CC = sys.argv[2].split(",")   # μόνο αυτές, για όσες δεν απάντησαν
F = '::type,::id,::lat,::lon,tourism,name,"name:en",fee,tents,backcountry,camp_site,capacity,drinking_water,toilets,shower,power_supply,sanitary_dump_station,access,permanent_camping,caravans,motorhome,group_only,scout,website'
out = sys.argv[1]; os.makedirs(out, exist_ok=True); bad = []
def get(q):
    r = urllib.request.Request('https://overpass-api.de/api/interpreter', data=urllib.parse.urlencode({'data': q}).encode(),
                               headers={'User-Agent': 'OverlandsHabit-data/1.0'})
    return urllib.request.urlopen(r, timeout=320).read().decode()
for c in CC:
    q = f'[out:csv({F};true;"\\t")][timeout:280];area["ISO3166-1"="{c}"]["admin_level"="2"]->.a;(nwr["tourism"="caravan_site"](area.a);nwr["tourism"="camp_site"](area.a););out center;'
    for k in range(4):
        try:
            s = get(q); n = s.count('\n') - 1
            if not s.startswith('@type'): raise RuntimeError(s[:200])
            open(f'{out}/{c}.tsv', 'w').write(s); print(c, n, flush=True); break
        except Exception as e:
            print(c, 'ξανά', k, e, flush=True); time.sleep(30 * (k + 1))
    else: bad.append(c)
    time.sleep(5)
print('Λείπουν:', bad)
sys.exit(len(bad) > 6)
