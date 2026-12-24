#!/usr/bin/env python3
"""Ετοιμάζει την επόμενη έκδοση της Overland's Habit στο App Store Connect. Ποτέ δεν κάνει υποβολή.
Χρειάζεται KEY_ID, ISSUER, P8. Το native/ios-overland/prepare.txt έχει: έκδοση, ελάχιστο build (0 = χωρίς build ακόμα)."""
import json, os, time, urllib.error, urllib.request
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
for l in call("GET", f"/v1/appStoreVersions/{vid}/appStoreVersionLocalizations")["data"]:
    loc = l["attributes"]["locale"]
    p = D + "fastlane/metadata/" + loc
    if not os.path.isdir(p):
        print("Χωρίς κείμενα για", loc)
        continue
    rd = lambda f: open(f"{p}/{f}.txt", encoding="utf8").read().strip()
    call("PATCH", "/v1/appStoreVersionLocalizations/" + l["id"], {"data": {"type": "appStoreVersionLocalizations", "id": l["id"], "attributes": {
        "description": rd("description"), "whatsNew": rd("release_notes"), "keywords": rd("keywords"), "promotionalText": rd("promotional_text")}}})
    n = call("GET", f"/v1/appStoreVersionLocalizations/{l['id']}/appScreenshotSets?include=appScreenshots")
    print("Κείμενα", loc, "OK, screenshots:", len(n.get("included", [])))
notes = open(D + "review-notes.txt", encoding="utf8").read().strip()
rd = call("GET", f"/v1/appStoreVersions/{vid}/appStoreReviewDetail", ok=(404,))
if rd and rd.get("data"):
    call("PATCH", "/v1/appStoreReviewDetails/" + rd["data"]["id"], {"data": {"type": "appStoreReviewDetails", "id": rd["data"]["id"], "attributes": {"notes": notes}}})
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
print("Τέλος. Δεν έγινε υποβολή.")
