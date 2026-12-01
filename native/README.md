# Επιβίωση 72+ – εφαρμογές iOS & Android

**Η web εφαρμογή (`docs/survival/`) δεν αλλάζει.** Ο κόσμος τη χρησιμοποιεί όπως πάντα και όλες οι αναβαθμίσεις γίνονται εκεί.
Οι εφαρμογές iOS/Android είναι ένα «κέλυφος» γύρω από την ίδια σελίδα:

| | Τι κάνει |
|---|---|
| Με internet | Φέρνει μόνη της την τελευταία έκδοση από το site (περιμένει έως 3,5″, με αδύναμο σήμα ανοίγει αμέσως την αποθηκευμένη). |
| Χωρίς internet | Ανοίγει την τελευταία που έχει κατεβάσει. |
| Πρώτη φορά χωρίς internet | Ανοίγει το αντίγραφο που έχει μέσα της (το `docs/survival` τη στιγμή του build). |

Άρα: **αλλαγή στο web → φτάνει αυτόματα και στις εφαρμογές.** Νέο build της εφαρμογής χρειάζεται μόνο για αλλαγές στο ίδιο το κέλυφος.

## Φάκελοι
- `shared/shim.js` – γέφυρα σελίδας ↔ κινητού (κοινοποίηση, αποθήκευση PDF/.ics, εκτύπωση, οθόνη ανοιχτή, ανάγνωση στο Android, βαρόμετρο `nativeBaro.start()/stop()` → event `nativebaro` – από Android 1.2 / iOS 1.1; **GPS σαν Garmin**: αντικαθιστά το `navigator.geolocation` με τον δέκτη GNSS του κινητού (iOS BestForNavigation, Android GPS_PROVIDER + δίκτυο μόνο ως εφεδρεία) → events `nativegps`, `nativegnss` (δορυφόροι, μόνο Android) – από Android 1.3 / iOS 1.2). Μπαίνει **μόνο** μέσα στην εφαρμογή, ποτέ στο site.
- `android/` – Android (Java, WebView). Module `:survivalapp` στο Gradle του repo.
- `ios/` – iOS (Swift, WKWebView). Το Xcode project φτιάχνεται με XcodeGen από το `project.yml`.

## Android
- Χτίζεται αυτόματα σε κάθε push (Actions → «Build APK»).
- Δημόσιο link λήψης (όταν μπει το κλειδί υπογραφής):
  https://github.com/georgiosbarbaris-creator/hull-steel-toolkit/releases/download/survival-latest/Epiviosi72.apk
- Εγκατάσταση: άνοιγμα του APK στο κινητό → «Να επιτρέπεται από αυτή την πηγή» → Εγκατάσταση.
- Το APK υπογράφεται πάντα με το ίδιο κλειδί (GitHub secrets `SURVIVAL_KEYSTORE_B64`, `SURVIVAL_KEYSTORE_PASSWORD`), ώστε κάθε νέα έκδοση να μπαίνει πάνω από την παλιά **χωρίς να χάνονται τα δεδομένα**. Το κλειδί το φυλάει ο Γ. Μπαρμπαρής – αν χαθεί, νέα εγκατάσταση = σβήσιμο δεδομένων.
- Νέα έκδοση κελύφους: ανέβασε `versionCode`/`versionName` στο `android/build.gradle.kts`.
- Google Play (αργότερα): λογαριασμός Play Console ($25 εφάπαξ), `./gradlew :survivalapp:bundleRelease` → .aab.

## iOS
- Actions → «Build iOS» ελέγχει σε Mac του GitHub ότι χτίζεται (Simulator, χωρίς υπογραφή).
- Για να μπει σε iPhone άλλων χρειάζεται **Apple Developer Program ($99/χρόνο)**. Μετά: υπογραφή + TestFlight/App Store (μπορεί να γίνει κι αυτό από GitHub Actions χωρίς δικό σου Mac).
- Σε Mac: `brew install xcodegen && cd native/ios && xcodegen generate && open Survival72.xcodeproj`.
- Νέα έκδοση κελύφους: `MARKETING_VERSION` / `CURRENT_PROJECT_VERSION` στο `ios/project.yml`.

## iOS → TestFlight (μετά την έγκριση της Apple)
GitHub → Settings → Secrets and variables → Actions → New repository secret:
| Name | Τι βάζεις |
|---|---|
| `APPLE_TEAM_ID` | Team ID (developer.apple.com/account → Membership details) |
| `ASC_KEY_ID` | Key ID του API key (App Store Connect → Users and Access → Integrations) |
| `ASC_ISSUER_ID` | Issuer ID (ίδια σελίδα) |
| `ASC_KEY_P8` | όλο το περιεχόμενο του αρχείου `AuthKey_XXXX.p8` |

Μετά: Actions → «iOS → TestFlight» → Run workflow. Σε ~15′ η έκδοση εμφανίζεται στο TestFlight.

## Ταυτότητα
- Android `gr.barbaris.survival72` · iOS `gr.barbaris.survival72`
- Όνομα: «Επιβίωση 72+» (ελληνικά) / «Survival 72+» (αγγλικά)
- © 2026 Γεώργιος Μπαρμπαρής – Created by George Barbaris

---
# Overland’s Habit – εφαρμογή iOS (επί πληρωμή)
- Φάκελος `native/ios-overland/` (XcodeGen: `project.yml`), Bundle ID **`gr.barbaris.overland`**, App Store Connect app id **6841409145**.
- **Διαφορά από την 72+:** όλο το `docs/overland` είναι ΜΕΣΑ στην εφαρμογή και ΔΕΝ φορτώνει από το site (`AppScheme.useSite = false`), γιατί το web θα κλείσει. Αλλαγή στο `docs/overland` → χρειάζεται **νέο build** για να φτάσει στο iPhone.
- Ίδια γέφυρα `shared/shim.js` → δέκτης GPS (GPS Ακριβείας, `docs/overland/gps.js`), βαρόμετρο, κοινοποίηση/αποθήκευση.
- Νέο build: Actions → «iOS → TestFlight (Overland’s Habit)» → Run workflow (ίδια secrets Apple με την 72+). Από Claude:
  `gh api -X POST repos/georgiosbarbaris-creator/hull-steel-toolkit/actions/workflows/ios-testflight-overland.yml/dispatches -f ref=main`
- Νέα έκδοση: `MARKETING_VERSION` στο `ios-overland/project.yml`.
