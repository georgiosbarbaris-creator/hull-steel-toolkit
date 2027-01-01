# Superintendent's Habit — notes

Paid App Store app by **Barbaris Maritime** (Created by Capt. George Barbaris). Web code lives here in `superhabit/` (repo root, NOT `docs/`), like `skipper/`. Not served on GitHub Pages.

## 1.0 (19 Dec 2026)
- 🔍 Inspections: Third-party (vetting) pre-inspection — 295 items in 17 areas (`tpi.js`), PSC readiness — 30 items (`psc.js`), Superintendent inspection (free findings → job orders). OK / Finding / N/A, note, photos, ➕ job order per finding or for all, PDF report, text.
- 🛠️ Job orders: area, priority, responsible, source, ref, given/due, status Open → In progress → Done → Verified, before/after photos, Job Order List PDF with photos, CSV, text.
- 📏 Steel: UT gauging per IACS UR Z10 logic (OK / Substantial / Renew, CSR t_ren), per-vessel allowable % per category, Renew → steel job + plate in steel calc; steel calc (plate, angle, flat bar, kg/m), owners' vs yard price and yard-billed kg; UT PDF, CSV.
- 📜 Certificates: template list per ship type (bulk / tanker / general cargo), expiry colours, due-list share, PDF, CSV.
- 💾 Backup/restore including photos. EN/EL. Offline, data only on the device. Photos stored at ≤1280 px JPEG.

## Content rules
- Third-party checklist text is our own wording ("what an independent inspector typically looks for"). No vetting company name, logo, questionnaire text or numbering. Disclaimer shown in app and in the PDF.
- No company/fleet content: no Samios, no IMS form numbers, no ship names, no AI/API keys.

## build 8 (19 Dec 2026)
- Compass rose on home card; simple user guide (❓) in 5 languages; legal texts per language.
- Full Job Order app embedded as-is in `jobs/` (from the web Job Orders), minus API-key/AI, video and third-party brand names. Jobs made in the app are copied there (with photos) by "📋 Full Job Order".
- Photos only (no video buttons); multi-photo pick; faster photo shrink.

## build 9 (19 Dec 2026)
- Jobs tab, ➕ new job, findings → job: all open the embedded web Job Order directly (same form, camera, torch, burst, video → photos). Changes there flow back to reports/home counts (joPull).
- Everywhere else a photo is added: 📸 live camera (torch, 1-5× zoom, photo after photo) + sheet with album (many) / 🎬 video → photos (camx.js).

## build 10 (19 Dec 2026)
- 9 ship types (types.js): bulk, general, oil/product tanker, chemical, container, LPG, LNG, passenger/Ro-Pax, offshore. Type modules for the third-party pre-inspection (bulk-only sections/items hidden for other types), certificates per type.
- Full PSC: ISM/ISPS & crew, MLC, MARPOL I–VI, structure & machinery safety, detention-risk quick check, 2026 focus (CIC cargo securing 1 Sep–30 Nov 2026, new 2026 SOLAS items), plus type items. Translations FIL/RU/UK in tr-types.js.
