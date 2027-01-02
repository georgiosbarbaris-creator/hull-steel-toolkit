#!/usr/bin/env python3
"""Υποβάλλει την Overland's Habit για έλεγχο στην Apple. Τρέχει μόνο όταν αλλάξει το native/ios-overland/submit.txt,
και το αρχείο αλλάζει μόνο μετά το ναι του Καπετάνιου. Μορφή: έκδοση, build. Αν δεν ταιριάζουν ακριβώς με το App Store Connect, σταματάει."""
import json, os, time, urllib.error, urllib.request
import jwt
APP = "6841409145"
VER, BUILD = open("native/ios-overland/submit.txt").read().split()[:2]

def call(m, u, b=None):
    t = jwt.encode({"iss": os.environ["ISSUER"], "iat": int(time.time()), "exp": int(time.time()) + 900, "aud": "appstoreconnect-v1"},
                   os.environ["P8"], algorithm="ES256", headers={"kid": os.environ["KEY_ID"]})
    r = urllib.request.Request("https://api.appstoreconnect.apple.com" + u, data=json.dumps(b).encode() if b else None, method=m,
                               headers={"Authorization": "Bearer " + t, "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(r) as x:
            s = x.read()
            return json.loads(s) if s else {}
    except urllib.error.HTTPError as e:
        raise SystemExit(f"HTTP {e.code} {m} {u} {e.read().decode()[:1500]}")

def version():
    v = next((x for x in call("GET", f"/v1/apps/{APP}/appStoreVersions?filter[platform]=IOS&limit=10")["data"] if x["attributes"]["versionString"] == VER), None)
    if not v:
        raise SystemExit("Δεν υπάρχει έκδοση " + VER)
    return v

v = version()
state = v["attributes"]["appStoreState"]
b = call("GET", f"/v1/appStoreVersions/{v['id']}/build").get("data")
print("Έκδοση", VER, state, "build", b and b["attributes"]["version"], "release", v["attributes"].get("releaseType"))
if state not in ("PREPARE_FOR_SUBMISSION", "DEVELOPER_REJECTED", "REJECTED", "METADATA_REJECTED"):
    raise SystemExit("Δεν είναι σε ετοιμασία, δεν κάνω τίποτα")
if not b or b["attributes"]["version"] != BUILD:
    raise SystemExit("Άλλο build από αυτό που εγκρίθηκε, δεν κάνω τίποτα")
subs = call("GET", f"/v1/reviewSubmissions?filter[app]={APP}&filter[platform]=IOS&filter[state]=READY_FOR_REVIEW")["data"]
s = subs[0] if subs else call("POST", "/v1/reviewSubmissions", {"data": {"type": "reviewSubmissions", "attributes": {"platform": "IOS"},
                              "relationships": {"app": {"data": {"type": "apps", "id": APP}}}}})["data"]
items = call("GET", f"/v1/reviewSubmissions/{s['id']}/items?include=appStoreVersion")
have = [(x["relationships"].get("appStoreVersion", {}).get("data") or {}).get("id") for x in items["data"]]
if [x for x in have if x != v["id"]]:
    raise SystemExit("Υπάρχει κι άλλο αντικείμενο στην υποβολή, σταματάω")
if not have:
    call("POST", "/v1/reviewSubmissionItems", {"data": {"type": "reviewSubmissionItems", "relationships": {
        "reviewSubmission": {"data": {"type": "reviewSubmissions", "id": s["id"]}}, "appStoreVersion": {"data": {"type": "appStoreVersions", "id": v["id"]}}}}})
call("PATCH", "/v1/reviewSubmissions/" + s["id"], {"data": {"type": "reviewSubmissions", "id": s["id"], "attributes": {"submitted": True}}})
time.sleep(10)
print("ΥΠΟΒΛΗΘΗΚΕ", VER, BUILD, version()["attributes"]["appStoreState"])
