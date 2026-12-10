# Superintendent – update log
App at docs/super/ (single index.html, no build step). Created by George Barbaris.

- 2026-12-10: v1 — new app for the Samios Marine Superintendent:
  - Fleet: own vessel list (name, IMO, flag, class) in localStorage `sup_v1`; backup/restore JSON.
  - 📜 Certificates Samios: IMS Ch.18 Form D 006a + D 006b (Surveys Certificates Status) per vessel, issue/expiry, traffic lights (expired/≤30 red, ≤90 amber), N/A, remarks, share due list in English; ℹ️ pulls "what it is / what PSC checks" from ../certs/data.js (Ship Certs Check ids).
  - Embedded apps (unchanged, iframe): RISQ, RISQ Crew, Ship Certs Check, Attendance.
  - 🔎 IMS search: PRIVATE pack `Samios_IMS_pack.json` (kind "ims-pack", text of all IMS PDFs per page + titles of all forms) imported on the device into IndexedDB `sup_ims` — NEVER commit IMS content to this public repo. Greek→English synonyms for search.
  - Update card (clears only `super-v*` caches).
- 2026-12-10: risq / risqcrew / certs / attendance sw.js: activate now deletes only their own cache prefix (before, any app's SW wiped other apps' caches on the same origin, which would break apps embedded in /super/).
