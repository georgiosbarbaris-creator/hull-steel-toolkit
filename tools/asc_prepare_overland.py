#!/usr/bin/env python3
"""Ετοιμάζει την επόμενη έκδοση της Overland's Habit στο App Store Connect. Ποτέ δεν κάνει υποβολή.
Χρειάζεται KEY_ID, ISSUER, P8. Το native/ios-overland/prepare.txt έχει: έκδοση, ελάχιστο build (0 = χωρίς build ακόμα)."""
import glob, hashlib, json, os, time, urllib.error, urllib.request
import jwt
APP, D = "6841409145", "native/ios-overland/"
VER, WANT = open(D + "prepare.txt").read().split()[:2]
WANT = int(WANT)
EDIT = ("PREPARE_FOR_SUBMISSION", "DEVELOPER_REJECTED", "REJECTED", "METADATA_REJECTED")

def call(m, u, b=None, ok=()):
    t = jwt.encode({"iss": os.environ["ISSUER"], "iat": int(time.time()), "exp": int(time.time()) + 900, "aud": "appstoreconnect-v1"},
                   os.environ["P8"], algorithm="ES256", headers={"kid": os.environ["KEY_ID"]})
    r = urllib.request.Request("https://api.appstoreconnect.apple.com" + u, data=json.dumps(b).encode() if b else None, method=m,
                               headers={"Authorization": "Bearer " + t, "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(r) as x:
            s = x.read()
            return json.loads(s) if s else {}
    except urllib.error.HTTPError as e:
        msg = e.read().decode()[:600]
        if e.code in ok:
            return None
        raise SystemExit(f"HTTP {e.code} {m} {u} {msg}")

# σε ποιες χώρες πουλιέται (μόνο διάβασμα)
av = call("GET", f"/v1/apps/{APP}/appAvailabilityV2", ok=(404,))
if av and av.get("data"):
    on, off, u = [], [], f"/v2/appAvailabilities/{av['data']['id']}/territoryAvailabilities?include=territory&limit=200"
    while u:
        j = call("GET", u)
        for x in j["data"]:
            (on if x["attributes"]["available"] else off).append((x["relationships"]["territory"]["data"]["id"], x["attributes"].get("contentStatuses")))
        u = (j.get("links", {}).get("next") or "").replace("https://api.appstoreconnect.apple.com", "")
    print("ΧΩΡΕΣ ναι:", len(on), "όχι:", off, "νέες αυτόματα:", av["data"]["attributes"].get("availableInNewTerritories"))
    print("ΕΛΕΓΧΟΣ:", [x for x in on if x[0] in ("USA", "AUS", "IND", "CAN", "NZL", "CHN", "GRC")])
vs = call("GET", f"/v1/apps/{APP}/appStoreVersions?filter[platform]=IOS&limit=10")["data"]
for v in vs:
    print("VERSION", v["attributes"]["versionString"], v["attributes"]["appStoreState"])
v = next((x for x in vs if x["attributes"]["versionString"] == VER), None)
if v and v["attributes"]["appStoreState"] not in EDIT:
    raise SystemExit("Η έκδοση δεν είναι πια σε ετοιμασία, δεν αλλάζω τίποτα")
if not v:
    if any(x["attributes"]["appStoreState"] in EDIT for x in vs):
        raise SystemExit("Υπάρχει ήδη άλλη έκδοση σε ετοιμασία, δεν αλλάζω τίποτα")
    v = call("POST", "/v1/appStoreVersions", {"data": {"type": "appStoreVersions", "attributes": {"platform": "IOS", "versionString": VER, "releaseType": "AFTER_APPROVAL"},
             "relationships": {"app": {"data": {"type": "apps", "id": APP}}}}})["data"]
    print("Νέα έκδοση", VER)
vid = v["id"]
rd = lambda loc, f: open(f"{D}fastlane/metadata/{loc}/{f}.txt", encoding="utf8").read().strip()
LOCS = sorted(x for x in os.listdir(D + "fastlane/metadata") if os.path.isdir(D + "fastlane/metadata/" + x))

def put(typ, have, loc, parent, attrs):
    """Ενημερώνει τη γλώσσα αν υπάρχει, αλλιώς τη φτιάχνει."""
    if loc in have:
        call("PATCH", f"/v1/{typ}/{have[loc]}", {"data": {"type": typ, "id": have[loc], "attributes": attrs}})
        return have[loc]
    k, t, i = parent
    print("Νέα γλώσσα", loc, typ)
    return call("POST", f"/v1/{typ}", {"data": {"type": typ, "attributes": {"locale": loc, **attrs}, "relationships": {k: {"data": {"type": t, "id": i}}}}})["data"]["id"]

# όνομα, υπότιτλος, σελίδα απορρήτου
infos = [x for x in call("GET", f"/v1/apps/{APP}/appInfos")["data"] if x["attributes"].get("appStoreState") in EDIT]
if len(infos) != 1:
    raise SystemExit(f"Περίμενα ένα App Information σε ετοιμασία, βρήκα {len(infos)}")
have = {x["attributes"]["locale"]: x["id"] for x in call("GET", f"/v1/appInfos/{infos[0]['id']}/appInfoLocalizations?limit=50")["data"]}
for loc in LOCS:
    put("appInfoLocalizations", have, loc, ("appInfo", "appInfos", infos[0]["id"]),
        {"name": rd(loc, "name"), "subtitle": rd(loc, "subtitle"), "privacyPolicyUrl": rd(loc, "privacy_url")})

def shots(loc, lid):
    """Βάζει τα screenshots του φακέλου (6,3 ιντσών). Αν είναι ήδη ίδια, δεν αλλάζει τίποτα."""
    files = sorted(glob.glob(f"{D}fastlane/screenshots/{loc}/*.*"))
    want = [hashlib.md5(open(f, "rb").read()).hexdigest() for f in files]
    if not files:
        raise SystemExit("Χωρίς screenshots: " + loc)
    sets = call("GET", f"/v1/appStoreVersionLocalizations/{lid}/appScreenshotSets?limit=50")["data"]
    sid = None
    for x in sets:
        typ, L = x["attributes"]["screenshotDisplayType"], call("GET", f"/v1/appScreenshotSets/{x['id']}/appScreenshots?limit=20")["data"]
        print("  υπάρχουν", loc, typ, len(L))
        if typ == "APP_IPHONE_61" and [y["attributes"].get("sourceFileChecksum") for y in L] == want:
            sid = x["id"]
            continue
        call("DELETE", "/v1/appScreenshotSets/" + x["id"])
    if sid:
        print("Screenshots", loc, "ήδη ίδια")
        return
    sid = call("POST", "/v1/appScreenshotSets", {"data": {"type": "appScreenshotSets", "attributes": {"screenshotDisplayType": "APP_IPHONE_61"},
               "relationships": {"appStoreVersionLocalization": {"data": {"type": "appStoreVersionLocalizations", "id": lid}}}}})["data"]["id"]
    ids = []
    for f, md in zip(files, want):
        raw = open(f, "rb").read()
        s = call("POST", "/v1/appScreenshots", {"data": {"type": "appScreenshots", "attributes": {"fileName": os.path.basename(f), "fileSize": len(raw)},
                 "relationships": {"appScreenshotSet": {"data": {"type": "appScreenshotSets", "id": sid}}}}})["data"]
        for o in s["attributes"]["uploadOperations"]:
            q = urllib.request.Request(o["url"], data=raw[o["offset"]:o["offset"] + o["length"]], method=o["method"], headers={h["name"]: h["value"] for h in o["requestHeaders"]})
            urllib.request.urlopen(q).read()
        call("PATCH", "/v1/appScreenshots/" + s["id"], {"data": {"type": "appScreenshots", "id": s["id"], "attributes": {"uploaded": True, "sourceFileChecksum": md}}})
        ids.append(s["id"])
    call("PATCH", f"/v1/appScreenshotSets/{sid}/relationships/appScreenshots", {"data": [{"type": "appScreenshots", "id": i} for i in ids]})
    for _ in range(40):
        st = [x["attributes"]["assetDeliveryState"]["state"] for x in call("GET", f"/v1/appScreenshotSets/{sid}/appScreenshots?limit=20")["data"]]
        if "FAILED" in st:
            raise SystemExit(f"Απέτυχε screenshot {loc} {st}")
        if len(st) == len(files) and set(st) == {"COMPLETE"}:
            print("Screenshots", loc, len(st), "OK", flush=True)
            return
        time.sleep(5)
    raise SystemExit("Τα screenshots δεν ολοκληρώθηκαν: " + loc)

have = {x["attributes"]["locale"]: x["id"] for x in call("GET", f"/v1/appStoreVersions/{vid}/appStoreVersionLocalizations?limit=50")["data"]}
for loc in LOCS:
    lid = put("appStoreVersionLocalizations", have, loc, ("appStoreVersion", "appStoreVersions", vid), {
        "description": rd(loc, "description"), "whatsNew": rd(loc, "release_notes"), "keywords": rd(loc, "keywords"),
        "promotionalText": rd(loc, "promotional_text"), "supportUrl": rd(loc, "support_url")})
    print("Κείμενα", loc, "OK")
    if loc != "el":  # τα ελληνικά screenshots μένουν όπως είναι στο App Store
        shots(loc, lid)
notes = open(D + "review-notes.txt", encoding="utf8").read().strip()
det = call("GET", f"/v1/appStoreVersions/{vid}/appStoreReviewDetail", ok=(404,))
if det and det.get("data"):
    call("PATCH", "/v1/appStoreReviewDetails/" + det["data"]["id"], {"data": {"type": "appStoreReviewDetails", "id": det["data"]["id"], "attributes": {"notes": notes}}})
    print("Σημειώσεις ελέγχου OK")
else:
    print("ΛΕΙΠΟΥΝ στοιχεία ελέγχου (App Review Information)")
if WANT:
    best = None
    for _ in range(50):
        for b in call("GET", f"/v1/builds?filter[app]={APP}&filter[preReleaseVersion.version]={VER}&sort=-uploadedDate&limit=3")["data"]:
            a = b["attributes"]
            print("BUILD", a["version"], a["processingState"], flush=True)
            if int(a["version"]) >= WANT and a["processingState"] == "VALID":
                best = b
                break
        if best:
            break
        time.sleep(30)
    if not best:
        raise SystemExit("Δεν βρέθηκε έτοιμο build")
    call("PATCH", f"/v1/appStoreVersions/{vid}/relationships/build", {"data": {"type": "builds", "id": best["id"]}})
    print("Build", best["attributes"]["version"], "στην έκδοση", VER)
# τι βλέπει τελικά το App Store Connect σε κάθε γλώσσα
for x in call("GET", f"/v1/appStoreVersions/{vid}/appStoreVersionLocalizations?limit=50")["data"]:
    n = {q["attributes"]["screenshotDisplayType"]: len(call("GET", f"/v1/appScreenshotSets/{q['id']}/appScreenshots?limit=20")["data"]) for q in call("GET", f"/v1/appStoreVersionLocalizations/{x['id']}/appScreenshotSets?limit=50")["data"]}
    a = x["attributes"]
    print("ΤΕΛΙΚΟ", a["locale"], n, "περιγραφή", len(a["description"] or ""), "λέξεις", a["keywords"], "νέα", len(a["whatsNew"] or ""))
print("Τέλος. Δεν έγινε υποβολή.")
