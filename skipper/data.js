/* ===== Skipper’s Habit – περιεχόμενο (EL/EN). Created by Capt. George Barbaris, Master Mariner =====
   Κάθε κείμενο = [ελληνικά, αγγλικά]. Οι ναυτικοί όροι μένουν στα αγγλικά όπως λέγονται στη γέφυρα. */

/* ---------- Κλίμακα Μποφόρ: [Bf, kn από, kn έως, όνομα, κύμα m, θάλασσα, τι κάνεις με μικρό σκάφος] ---------- */
const BEAUFORT=[
 [0,0,1,['Νηνεμία','Calm'],'0',['Θάλασσα σαν καθρέφτης.','Sea like a mirror.'],['Μηχανή. Έλεγξε καύσιμα.','Motor. Check fuel.']],
 [1,1,3,['Υποπνέων','Light air'],'0.1',['Ρυτίδες χωρίς αφρό.','Ripples, no foam.'],['Ηρεμία – ιδανικό για αγκυροβόλιο.','Easy – perfect for anchoring.']],
 [2,4,6,['Ασθενής','Light breeze'],'0.2',['Μικρά κυματάκια, τζαμένιες κορυφές.','Small wavelets, glassy crests.'],['Ήπιο πανί.','Gentle sailing.']],
 [3,7,10,['Λεπτός','Gentle breeze'],'0.6',['Κορυφές αρχίζουν να σπάνε, σκόρπια αφρίσματα.','Crests begin to break, scattered whitecaps.'],['Το ωραιότερο πανί. Όλα καλά.','The best sailing. All good.']],
 [4,11,16,['Μέτριος','Moderate breeze'],'1',['Μικρά κύματα, αρκετά αφρίσματα.','Small waves, frequent whitecaps.'],['Σκέψου πρώτο μάτσο (reef) σε μικρό σκάφος. Φούσκωτο με προσοχή.','Think about the first reef on a small yacht. Care with the tender.']],
 [5,17,21,['Λαμπρός','Fresh breeze'],'2',['Μέτρια κύματα, πολλά αφρίσματα, λίγο σπρέι.','Moderate waves, many whitecaps, some spray.'],['Πρώτο μάτσο. Σωσίβια σε όσους δεν ξέρουν. Δέσε ό,τι είναι χαλαρό.','First reef. Lifejackets for the inexperienced. Secure loose gear.']],
 [6,22,27,['Ισχυρός','Strong breeze'],'3',['Μεγάλα κύματα, παντού αφρός.','Large waves, white foam everywhere.'],['Δεύτερο μάτσο, μικρός φλόκος. Lifelines και harness τη νύχτα. Μην ξεκινάς αν δεν πρέπει.','Second reef, small headsail. Jackstays and harness at night. Don’t leave port unless you must.']],
 [7,28,33,['Σφοδρός','Near gale'],'4',['Η θάλασσα φουσκώνει, αφρός σε λωρίδες.','Sea heaps up, foam in streaks.'],['Μικρό σκάφος: μένεις στο λιμάνι ή πας στο πιο κοντινό απάγκιο.','Small yacht: stay in port or run for the nearest shelter.']],
 [8,34,40,['Θυελλώδης','Gale'],'5.5',['Ψηλά κύματα, οι κορυφές σπάνε σε σπρέι.','High waves, crests break into spray.'],['Κίνδυνος. Πλήρης προετοιμασία καιρού, όλοι με σωσίβιο και harness.','Danger. Full heavy-weather routine, everyone in lifejacket and harness.']],
 [9,41,47,['Πολύ θυελλώδης','Severe gale'],'7',['Πολύ ψηλά κύματα, το σπρέι κόβει την ορατότητα.','Very high waves, spray reduces visibility.'],['Μόνο έμπειρο πλήρωμα με κατάλληλο σκάφος. Ενημέρωσε το Λιμενικό.','Only experienced crew in a capable boat. Inform the Coast Guard.']],
 [10,48,55,['Θύελλα','Storm'],'9',['Η θάλασσα ασπρίζει.','The sea turns white.'],['Επιβίωση.','Survival conditions.']],
 [11,56,63,['Σφοδρή θύελλα','Violent storm'],'11.5',['Εξαιρετικά ψηλά κύματα.','Exceptionally high waves.'],['Επιβίωση.','Survival conditions.']],
 [12,64,999,['Τυφώνας','Hurricane force'],'14+',['Αέρας γεμάτος αφρό και σπρέι.','Air full of foam and spray.'],['Επιβίωση.','Survival conditions.']]
];
function bft(kn){for(const b of BEAUFORT)if(kn<b[2]+0.5)return b[0];return 12}
const BFCOL=['#5f9e7a','#5f9e7a','#5f9e7a','#5f9e7a','#8fae5a','#e8b86d','#e8a05d','#d97757','#d9534f','#c0392b','#9b2335','#7a1c2a','#5c1420'];

/* ---------- COLREG – φώτα και σχήματα ----------
   Σχέδιο: σκάφος από την ΑΡΙΣΤΕΡΗ του πλευρά (port side), πλώρη αριστερά. Βλέπεις κόκκινο φανό πλευράς.
   l:[x,y,χρώμα] (w λευκό, r κόκκινο, g πράσινο, y κίτρινο) · s:[σχήμα,x,y] (ball, cone-up, cone-dn, diamond, cyl) */
const COLREG=[
 {id:'pdv',n:['Μηχανοκίνητο εν πλω (<50 m)','Power-driven vessel underway (<50 m)'],r:'23',m:1,l:[['w',95,32],['r',62,86]],
  d:['Λευκός φανός ιστού μπροστά, κόκκινος αριστερά, πράσινος δεξιά, λευκός πρύμνης. Αν βλέπεις κόκκινο και πράσινο μαζί, έρχεται κατά πάνω σου.','White masthead light forward, red to port, green to starboard, white sternlight. If you see red and green together, she is heading straight for you.']},
 {id:'pdv50',n:['Μηχανοκίνητο εν πλω (>50 m)','Power-driven vessel underway (>50 m)'],r:'23',m:2,l:[['w',80,42],['w',135,22],['r',62,86]],
  d:['Δύο φανοί ιστού: ο πίσω ψηλότερα από τον μπροστινό. Από τη γωνία τους καταλαβαίνεις την πορεία του.','Two masthead lights, the after one higher. Their line tells you her heading.']},
 {id:'sail',n:['Ιστιοφόρο εν πλω','Sailing vessel underway'],r:'25',sail:1,l:[['r',62,86]],
  d:['Μόνο φανοί πλευράς και πρύμνης – ΟΧΙ φανός ιστού. Κάτω από 20 m μπορεί να έχει ένα τρίχρωμο φανό στην κορυφή του ιστού.','Sidelights and sternlight only – NO masthead light. Under 20 m she may show one tricolour at the masthead.']},
 {id:'motsail',n:['Ιστιοφόρο με μηχανή','Sailing vessel under engine'],r:'25(e)',sail:1,m:1,l:[['w',95,40],['r',62,86]],s:[['cone-dn',115,48]],
  d:['Με μηχανή είναι μηχανοκίνητο: ανάβει φανό ιστού. Τη μέρα: κώνος με την κορυφή κάτω.','Under engine she is power-driven: masthead light on. By day: a cone point down.']},
 {id:'anc',n:['Αγκυροβολημένο (<50 m)','At anchor (<50 m)'],r:'30',m:1,l:[['w',95,30]],s:[['ball',115,40]],
  d:['Ένας λευκός ολόγυρος φανός εκεί που φαίνεται καλύτερα. Τη μέρα: μία σφαίρα μπροστά.','One all-round white light where best seen. By day: one ball forward.']},
 {id:'anc50',n:['Αγκυροβολημένο (>50 m)','At anchor (>50 m)'],r:'30',m:2,l:[['w',80,30],['w',160,62]],s:[['ball',92,50]],
  d:['Δύο λευκοί ολόγυροι: ο μπροστινός ψηλότερα. Τα μεγάλα πλοία ανάβουν και τα φώτα καταστρώματος.','Two all-round whites, the forward one higher. Large ships also light their decks.']},
 {id:'nuc',n:['Ακυβέρνητο (NUC)','Not under command (NUC)'],r:'27(a)',m:1,l:[['r',95,24],['r',95,42]],s:[['ball',115,30],['ball',115,48]],
  d:['Δύο κόκκινοι ολόγυροι κάθετα. Αν κινείται, και φανοί πλευράς/πρύμνης. Τη μέρα: δύο σφαίρες. Δεν μπορεί να σε αποφύγει – φύγε εσύ.','Two all-round reds in a vertical line. If making way, also sidelights and sternlight. By day: two balls. She cannot keep clear – you do.']},
 {id:'ram',n:['Περιορισμένης ικανότητας ελιγμών (RAM)','Restricted in ability to manoeuvre (RAM)'],r:'27(b)',m:1,l:[['r',95,20],['w',95,36],['r',95,52],['r',62,86]],s:[['ball',118,24],['diamond',118,40],['ball',118,56]],
  d:['Κόκκινος–λευκός–κόκκινος κάθετα. Τη μέρα: σφαίρα–ρόμβος–σφαίρα. Βυθοκόρος, πόντιση καλωδίων, ανεφοδιασμός, δύτες.','Red–white–red in a vertical line. By day: ball–diamond–ball. Dredging, cable laying, replenishing, diving.']},
 {id:'cbd',n:['Περιορισμένο από το βύθισμα (CBD)','Constrained by draught (CBD)'],r:'28',m:2,l:[['w',80,42],['w',135,22],['r',100,24],['r',100,38],['r',100,52],['r',62,86]],s:[['cyl',118,40]],
  d:['Τρεις κόκκινοι κάθετα + φανοί μηχανοκίνητου. Τη μέρα: κύλινδρος. Δεν μπορεί να βγει από το κανάλι.','Three reds in a vertical line + power-driven lights. By day: a cylinder. She cannot leave the channel.']},
 {id:'trawl',n:['Αλιευτικό – μηχανότρατα','Fishing – trawling'],r:'26(b)',m:1,l:[['g',95,24],['w',95,42],['r',62,86]],s:[['cone-dn',118,26],['cone-up',118,44]],
  d:['Πράσινο πάνω από λευκό ολόγυρο («Green over white – trawling tonight»). Τη μέρα: δύο κώνοι με τις κορυφές ενωμένες.','Green over white all-round (“green over white, trawling tonight”). By day: two cones points together.']},
 {id:'fish',n:['Αλιευτικό – άλλο (όχι τράτα)','Fishing – other than trawling'],r:'26(c)',m:1,l:[['r',95,24],['w',95,42],['r',62,86]],s:[['cone-dn',118,26],['cone-up',118,44]],
  d:['Κόκκινο πάνω από λευκό ολόγυρο («Red over white – fishing tonight»). Παραγάδια/δίχτυα: κράτα απόσταση.','Red over white all-round (“red over white, fishing tonight”). Long lines and nets: keep well clear.']},
 {id:'pilot',n:['Πλοηγίδα σε υπηρεσία','Pilot vessel on duty'],r:'29',m:1,l:[['w',95,24],['r',95,42],['r',62,86]],
  d:['Λευκό πάνω από κόκκινο ολόγυρο («White over red – pilot ahead»).','White over red all-round (“white over red, pilot ahead”).']},
 {id:'agr',n:['Προσαραγμένο','Aground'],r:'30(d)',m:1,l:[['w',60,32],['r',95,24],['r',95,42]],s:[['ball',118,20],['ball',118,36],['ball',118,52]],
  d:['Φανοί αγκυροβολίας + δύο κόκκινοι κάθετα. Τη μέρα: τρεις σφαίρες. Εκεί έχει ρηχά – πρόσεξε!','Anchor lights + two reds in a vertical line. By day: three balls. Shallow water there – take care!']},
 {id:'tow',n:['Ρυμουλκό (ρυμούλκηση από πρύμνη)','Towing (astern)'],r:'24',m:1,tow:1,l:[['w',95,24],['w',95,40],['r',62,86]],s:[['diamond',118,36]],
  d:['Δύο φανοί ιστού κάθετα (τρεις αν η ρυμούλκηση >200 m) + κίτρινος φανός ρυμούλκησης πάνω από τον πρυμνιό. Τη μέρα, αν >200 m: ρόμβος. ΠΟΤΕ μην περνάς ανάμεσα σε ρυμουλκό και ρυμουλκούμενο.','Two masthead lights in a vertical line (three if tow >200 m) + yellow towing light above the sternlight. By day, if >200 m: a diamond. NEVER pass between a tug and its tow.']},
 {id:'small',n:['Μικρό μηχανοκίνητο (<7 m, ≤7 kn)','Small power boat (<7 m, ≤7 kn)'],r:'23(d)',m:1,small:1,l:[['w',95,40]],
  d:['Μπορεί να δείχνει μόνο έναν λευκό ολόγυρο. Μπορεί να είναι βάρκα, μπορεί αγκυροβολημένο – πρόσεξε.','May show only one all-round white. Could be a small boat or one at anchor – be careful.']}
];
const SOUNDS=[
 ['•',['Στρίβω δεξιά (starboard)','I am altering course to starboard']],
 ['• •',['Στρίβω αριστερά (port)','I am altering course to port']],
 ['• • •',['Κάνω ανάποδα (astern propulsion)','I am operating astern propulsion']],
 ['• • • • •',['Δεν καταλαβαίνω τι κάνεις / αμφιβολία – ΠΡΟΣΟΧΗ','I doubt your intentions – DANGER']],
 ['— — •',['Θέλω να σε προσπεράσω από τα δεξιά σου (στενό)','I intend to overtake you on your starboard side (narrow channel)']],
 ['— — • •',['Θέλω να σε προσπεράσω από τα αριστερά σου (στενό)','I intend to overtake you on your port side (narrow channel)']],
 ['— • — •',['Συμφωνώ με την προσπέραση','I agree to be overtaken']],
 ['—',['Πλησιάζω στροφή / σημείο χωρίς ορατότητα','Approaching a bend or obstructed area']]
];
const FOG=[
 ['—',['Μηχανοκίνητο που κινείται (κάθε 2′)','Power-driven making way (every 2 min)']],
 ['— —',['Μηχανοκίνητο σταματημένο, όχι αγκυροβολημένο (κάθε 2′)','Power-driven underway, stopped (every 2 min)']],
 ['— • •',['Ιστιοφόρο, αλιευτικό, NUC, RAM, CBD, ρυμουλκό (κάθε 2′)','Sailing, fishing, NUC, RAM, CBD, towing (every 2 min)']],
 ['🔔 5″',['Αγκυροβολημένο: καμπάνα γρήγορα 5″ κάθε λεπτό','At anchor: bell rung rapidly 5 s every minute']],
 ['🔔 +3',['Προσαραγμένο: 3 χτυπήματα + καμπάνα + 3 χτυπήματα','Aground: 3 strokes + bell + 3 strokes']]
];
const RULES=[
 [['Κανόνας 5 – Επιφυλακή','Rule 5 – Look-out'],['Πάντα κάποιος κοιτάζει έξω, με μάτια και αυτιά. Ο αυτόματος πιλότος δεν βλέπει.','Someone always keeps a look-out, by sight and hearing. The autopilot does not see.']],
 [['Κανόνας 7 – Κίνδυνος σύγκρουσης','Rule 7 – Risk of collision'],['Αν η διόπτευση (bearing) ενός σκάφους ΔΕΝ αλλάζει και η απόσταση μικραίνει, θα συγκρουστείτε.','If the compass bearing of another vessel does NOT change and the range closes, you are on a collision course.']],
 [['Κανόνας 13 – Προσπέραση','Rule 13 – Overtaking'],['Όποιος προσπερνά, φυλάγεται – ακόμα κι αν είναι ιστιοφόρο.','The overtaking vessel keeps clear – even a sailing vessel.']],
 [['Κανόνας 14 – Αντίθετες πορείες','Rule 14 – Head-on'],['Δύο μηχανοκίνητα πλώρη με πλώρη: και τα δύο στρίβουν ΔΕΞΙΑ.','Two power-driven vessels head-on: both turn to STARBOARD.']],
 [['Κανόνας 15 – Διασταύρωση','Rule 15 – Crossing'],['Μηχανοκίνητα: όποιος βλέπει το άλλο στα ΔΕΞΙΑ του (βλέπει τον κόκκινο φανό του), φυλάγεται – περνά από πίσω του.','Power-driven: the one with the other on her STARBOARD side (seeing her red light) gives way – pass astern of her.']],
 [['Κανόνας 12 – Δύο ιστιοφόρα','Rule 12 – Two sailing vessels'],['Αέρας σε διαφορετικές πλευρές: φυλάγεται αυτός με τον αέρα από αριστερά (port tack). Ίδια πλευρά: φυλάγεται ο προσήνεμος (windward).','Wind on different sides: port tack gives way. Same side: the windward boat gives way.']],
 [['Κανόνας 18 – Ποιος φυλάγεται από ποιον','Rule 18 – Pecking order'],['Μηχανοκίνητο → φυλάγεται από ιστιοφόρο → αλιευτικό → RAM/CBD → NUC. Στα στενά (Κανόνας 9) το μικρό σκάφος δεν εμποδίζει το μεγάλο.','Power gives way to sail → fishing → RAM/CBD → NUC. In narrow channels (Rule 9) small craft must not impede large ships.']],
 [['Κανόνας 17 – Ο κανόνας της τελευταίας στιγμής','Rule 17 – Last moment'],['Ακόμα κι αν έχεις προτεραιότητα, αν η σύγκρουση δεν αποφεύγεται μόνο με τη δική του κίνηση, κάνεις ό,τι χρειάζεται. Μην στρίψεις αριστερά για σκάφος που είναι στα αριστερά σου.','Even if you are stand-on, if collision cannot be avoided by her action alone, you act. Don’t turn to port for a vessel on your port side.']]
];

/* ---------- Σημαντήρες IALA A (Ευρώπη, Ελλάδα, Μεσόγειος) ---------- */
const BUOYS=[
 {t:'port',n:['Αριστερής πλευράς (Port)','Port lateral'],d:['Κόκκινο, κουτί (can). Μπαίνοντας από τη θάλασσα στο λιμάνι το αφήνεις ΑΡΙΣΤΕΡΑ σου. Φως κόκκινο.','Red can. Entering harbour from seaward, keep it on your PORT side. Red light.']},
 {t:'stbd',n:['Δεξιάς πλευράς (Starboard)','Starboard lateral'],d:['Πράσινο, κώνος. Μπαίνοντας στο λιμάνι το αφήνεις ΔΕΞΙΑ σου. Φως πράσινο. (Στην Αμερική – IALA B – είναι ανάποδα: «Red Right Returning».)','Green cone. Entering harbour, keep it on your STARBOARD side. Green light. (In the Americas – IALA B – it is reversed: “Red Right Returning”.)']},
 {t:'N',n:['Βόρειος καρδινάλιος','North cardinal'],d:['Κώνοι πάνω-πάνω. Μαύρο πάνω, κίτρινο κάτω. Περνάς στα ΒΟΡΕΙΑ του. Φως: λευκό συνεχόμενο γρήγορο (Q/VQ).','Cones both up. Black over yellow. Pass to the NORTH of it. Light: white continuous quick (Q/VQ).']},
 {t:'E',n:['Ανατολικός καρδινάλιος','East cardinal'],d:['Κώνοι βάση με βάση (σαν αυγό). Μαύρο–κίτρινο–μαύρο. Περνάς ΑΝΑΤΟΛΙΚΑ. Φως: 3 αναλαμπές (σαν το 3 του ρολογιού).','Cones base to base (egg). Black–yellow–black. Pass to the EAST. Light: 3 flashes (3 o’clock).']},
 {t:'S',n:['Νότιος καρδινάλιος','South cardinal'],d:['Κώνοι κάτω-κάτω. Κίτρινο πάνω, μαύρο κάτω. Περνάς ΝΟΤΙΑ. Φως: 6 αναλαμπές + 1 μεγάλη (6 του ρολογιού).','Cones both down. Yellow over black. Pass to the SOUTH. Light: 6 flashes + 1 long (6 o’clock).']},
 {t:'W',n:['Δυτικός καρδινάλιος','West cardinal'],d:['Κώνοι κορυφή με κορυφή (σαν κλεψύδρα / «Wineglass»). Κίτρινο–μαύρο–κίτρινο. Περνάς ΔΥΤΙΚΑ. Φως: 9 αναλαμπές (9 του ρολογιού).','Cones point to point (wineglass). Yellow–black–yellow. Pass to the WEST. Light: 9 flashes (9 o’clock).']},
 {t:'iso',n:['Μεμονωμένος κίνδυνος','Isolated danger'],d:['Μαύρο με κόκκινη ζώνη, δύο μαύρες σφαίρες. Κίνδυνος ΑΚΡΙΒΩΣ από κάτω, νερό ολόγυρα. Φως: λευκό 2 αναλαμπές.','Black with red band, two black balls. Danger RIGHT under it, navigable water around. Light: white group flashing 2.']},
 {t:'safe',n:['Ασφαλούς ύδατος','Safe water'],d:['Κόκκινες-λευκές κάθετες ρίγες, κόκκινη σφαίρα. Βαθιά νερά ολόγυρα – συνήθως η είσοδος ενός καναλιού. Φως: λευκό ισοφασικό / μακρύ.','Red and white vertical stripes, red ball. Deep water all round – often the start of a channel. Light: white isophase / long flash.']},
 {t:'spec',n:['Ειδικός σημαντήρας','Special mark'],d:['Κίτρινο με κίτρινο Χ. Ζώνη κολύμβησης, ιχθυοτροφεία, αγωγοί, αγώνες. Διάβασε τον χάρτη. Φως: κίτρινο.','Yellow with yellow X. Swimming zone, fish farms, outfalls, racing. Check the chart. Light: yellow.']}
];

/* ---------- Checklists ---------- */
const CHECKS=[
 {id:'dep',e:'⛵',n:['Πριν φύγεις από το λιμάνι','Before leaving port'],i:[
  ['Πρόγνωση καιρού (αέρας, ριπές, κύμα) για όλη τη μέρα και την επιστροφή','Forecast (wind, gusts, waves) for the whole day and the return'],
  ['Σχέδιο πορείας: πού πας, απάγκια, «σχέδιο Β»','Passage plan: where, shelters, plan B'],
  ['Είπες σε κάποιον στη στεριά πού πας και πότε γυρίζεις','Told someone ashore where you go and when you return'],
  ['Σωσίβια για ΟΛΟΥΣ, στο σωστό μέγεθος, για τα παιδιά φορεμένα','Lifejackets for EVERYONE, right size, children wearing them'],
  ['Briefing πληρώματος: σωσίβια, πυροσβεστήρες, MOB, VHF, κομπρέσα (bilge pump)','Crew briefing: lifejackets, extinguishers, MOB, VHF, bilge pump'],
  ['Καύσιμα, νερό, μπαταρίες γεμάτα','Fuel, water and batteries full'],
  ['Μηχανή: λάδι, νερό ψύξης, ιμάντας, νερό από την εξάτμιση μετά την εκκίνηση','Engine: oil, coolant, belt, cooling water from the exhaust after start'],
  ['VHF ανοιχτό στο κανάλι 16, δοκιμή','VHF on channel 16, radio check'],
  ['Φανοί ναυσιπλοΐας δοκιμή','Navigation lights tested'],
  ['Καταπακτές, φινιστρίνια κλειστά. Χαλαρά πράγματα δεμένα','Hatches and portlights closed. Loose items stowed'],
  ['Υγραέριο κλειστό στη φιάλη','Gas off at the bottle'],
  ['Φουσκωτό: ρυμούλκηση με κοντό σχοινί ή πάνω στο σκάφος','Tender: short tow line or lifted on board'],
  ['Ηλεκτρικό ρεύμα στεριάς αποσυνδεδεμένο, νερό στεριάς αποσυνδεδεμένο','Shore power and shore water disconnected']]},
 {id:'anchor',e:'⚓',n:['Αγκυροβολία','Anchoring'],i:[
  ['Βάθος, βυθός (άμμος = καλό, φύκια/βράχος = κακό), χώρος να γυρίσεις','Depth, holding (sand = good, weed/rock = poor), swinging room'],
  ['Προστασία από τον αέρα της νύχτας, όχι μόνο από τον τωρινό','Shelter from tonight’s wind, not just from the current one'],
  ['Σταματάς ΠΑΝΩ στο σημείο, με την πλώρη στον αέρα','Stop ON the spot, bow into the wind'],
  ['Ρίχνεις αργά ενώ το σκάφος πάει πίσω – όχι όλη την καδένα σε σωρό','Lower slowly while drifting back – never all the chain in a pile'],
  ['Μάκρος: τουλάχιστον 5× το βάθος με καδένα (7× με σχοινί ή δυνατό αέρα)','Scope: at least 5× depth with chain (7× with rope or strong wind)'],
  ['Δοκιμή: ανάποδα με 1500–2000 στροφές για 30″. Το σκάφος δεν πρέπει να κινείται','Set it: astern at 1500–2000 rpm for 30 s. The boat must not move'],
  ['Σημάδια στη στεριά (transits) σε ευθεία για έλεγχο','Transits ashore to check you’re not dragging'],
  ['Συναγερμός άγκυρας ON στην εφαρμογή','Anchor alarm ON in the app'],
  ['Μπάλα άγκυρας (μέρα) / λευκός ολόγυρος φανός (νύχτα)','Anchor ball (day) / all-round white light (night)'],
  ['Snubber/ελαστικό στην καδένα για να μη χτυπάει το ρολόι (windlass)','Snubber on the chain to take the load off the windlass']]},
 {id:'med',e:'🅿️',n:['Πρυμνοδέσιμο (Med mooring)','Stern-to (Med mooring)'],i:[
  ['Κάβοι πρύμνης έτοιμοι και στις δύο πλευρές, μπαλόνια (fenders) κάτω','Stern lines ready on both sides, fenders down'],
  ['Μέτρα: η άγκυρα πέφτει 3–4 μήκη σκάφους από τον μόλο','Drop the anchor 3–4 boat lengths off the quay'],
  ['Στόχευσε τη θέση σου από μακριά, πλώρη στη θέση της απέναντι άγκυρας','Line up from far away – drop where your chain won’t cross others'],
  ['Ανάποδα αργά, ένας στο ρολόι λασκάρει, το τιμόνι ίσια','Go astern slowly, one person paying out chain, helm straight'],
  ['Μην αφήσεις την καδένα να χαλαρώσει – ούτε να σφίξει πριν τον μόλο','Don’t let the chain go slack – nor snub it before the quay'],
  ['1 m από τον μόλο: νεκρό, οι κάβοι δίνονται ή πετιούνται (ΜΗΝ πηδάς)','1 m off: neutral, lines handed over or thrown (DON’T jump)'],
  ['Μάζεψε την καδένα να σφίξει, σκάφος 1–1,5 m από τον μόλο','Tension the chain, boat 1–1.5 m off the quay'],
  ['Πλευρικός αέρας: ρίξε την άγκυρα πιο προσήνεμα και δέσε πρώτα τον προσήνεμο κάβο','Crosswind: drop the anchor further upwind and secure the windward line first']]},
 {id:'leave',e:'🚶',n:['Φεύγοντας από το σκάφος','Leaving the boat'],i:[
  ['Υγραέριο κλειστό','Gas off'],
  ['Βάνες (seacocks) τουαλέτας κλειστές','Toilet seacocks closed'],
  ['Καταπακτές και φινιστρίνια κλειστά, κλειδωμένο','Hatches and portlights closed, locked'],
  ['Κάβοι με ελαστικά/αποσβεστήρες, μπαλόνια στη θέση τους','Lines with snubbers, fenders in place'],
  ['Μπαταρίες: μόνο ό,τι χρειάζεται (ψυγείο, bilge)','Batteries: only what is needed (fridge, bilge)'],
  ['Φουσκωτό δεμένο και κλειδωμένο, εξωλέμβια κλειδωμένη','Tender tied and locked, outboard locked']]},
 {id:'night',e:'🌙',n:['Νυχτερινή πλεύση','Night passage'],i:[
  ['Φανοί ναυσιπλοΐας ON (και ΟΧΙ φανός καταστρώματος)','Navigation lights ON (and deck lights OFF)'],
  ['Φακοί με κόκκινο φως, νυχτερινή οθόνη στα κινητά','Red torches, night mode on phones'],
  ['Harness & lifelines για όποιον βγαίνει έξω. Κανείς μόνος στο κατάστρωμα χωρίς να το ξέρουν','Harness and jackstays for anyone on deck. Nobody alone on deck without telling others'],
  ['Πρόγραμμα βαρδιών: πάντα κάποιος ξύπνιος έξω','Watch schedule: someone always awake on deck'],
  ['Φώτα στη στεριά/φάροι: σύγκρινε με τον χάρτη (χαρακτηριστικά φάρων)','Shore lights and lighthouses: check their characteristics on the chart'],
  ['Μην κοιτάς οθόνες με δυνατό φως – χάνεις τη νυχτερινή όραση για 20′','Don’t look at bright screens – night vision takes 20 min to return']]},
 {id:'heavy',e:'🌊',n:['Πριν τον κακό καιρό','Before heavy weather'],i:[
  ['Μάτσο (reef) ΝΩΡΙΣ – «αν σκέφτεσαι μάτσο, έπρεπε ήδη»','Reef EARLY – “if you’re thinking about a reef, do it now”'],
  ['Όλοι με σωσίβιο και harness, δεμένοι','Everyone in lifejacket and harness, clipped on'],
  ['Χαλαρά πράγματα μέσα και έξω δεμένα, καταπακτές κλειστές','Loose gear secured inside and out, hatches shut'],
  ['Ζεστό φαγητό και νερό έτοιμα, χάπια ναυτίας ΠΡΙΝ','Hot food and water ready, seasickness tablets BEFORE'],
  ['Θέση γραμμένη στο ημερολόγιο κάθε ώρα','Position logged every hour'],
  ['Μακριά από ακτή υπήνεμα (lee shore)','Stay off a lee shore'],
  ['Κομπρέσες (bilge pumps) δοκιμασμένες, κουβάς έτοιμος','Bilge pumps tested, bucket ready']]},
 {id:'chin',e:'📋',n:['Charter: παραλαβή σκάφους (check-in)','Charter: boat check-in'],i:[
  ['Φωτογραφίες/βίντεο σε γάστρα, κατάστρωμα, πανιά, φουσκωτό ΠΡΙΝ υπογράψεις','Photos/video of hull, deck, sails and tender BEFORE you sign'],
  ['Έγγραφα: άδεια σκάφους, ασφάλεια, λίστα πληρώματος (crew list), δίπλωμα','Papers: registration, insurance, crew list, licences'],
  ['Σχεδία (liferaft): ημερομηνία επιθεώρησης','Liferaft: service date'],
  ['Σωσίβια: αριθμός = άτομα + παιδικά, σφυρίχτρες','Lifejackets: number = people + children’s sizes, whistles'],
  ['Φωτοβολίδες (flares): ημερομηνία λήξης','Flares: expiry date'],
  ['Πυροσβεστήρες: ημερομηνία, πίεση, πού βρίσκονται. Κουβέρτα πυρός','Fire extinguishers: date, pressure, location. Fire blanket'],
  ['Κουτί πρώτων βοηθειών, κυκλικό σωσίβιο, ρίψη σχοινιού','First aid kit, lifebuoy, throw line'],
  ['Μηχανή: λάδι, νερό, ιμάντες, impeller (ρώτα πότε άλλαξε), φίλτρο θαλασσινού νερού','Engine: oil, coolant, belts, impeller (ask when changed), raw-water strainer'],
  ['Κομπρέσες (bilge pumps): χειροκίνητη και ηλεκτρική δουλεύουν','Bilge pumps: manual and electric both work'],
  ['Ρολόι (windlass) δοκιμή πάνω-κάτω, μήκος καδένας, σημάδια','Windlass up and down, chain length, markings'],
  ['Πανιά: σκισίματα, γραμμές μάτσου (reefing lines) περασμένες','Sails: tears, reefing lines rove'],
  ['Φουσκωτό: τρύπες, κουπιά, τρόμπα. Εξωλέμβια παίρνει μπρος','Tender: leaks, oars, pump. Outboard starts'],
  ['VHF δοκιμή, plotter, φανοί, κόρνα','VHF check, plotter, lights, horn'],
  ['Καύσιμα και νερό γεμάτα (γράψε την ένδειξη)','Fuel and water full (note the gauges)'],
  ['Τηλέφωνο βάσης και τεχνικού στο «Το σκάφος μου»','Base and technician phone numbers in “My boat”']]},
 {id:'chout',e:'🔑',n:['Charter: παράδοση σκάφους (check-out)','Charter: boat check-out'],i:[
  ['Καύσιμα γεμάτα (απόδειξη)','Fuel topped up (keep the receipt)'],
  ['Ζημιές ή απώλειες: πες τες ΠΡΙΝ την επιθεώρηση','Damage or losses: report them BEFORE the inspection'],
  ['Δύτης για προπέλα/καρίνα αν χτύπησες κάπου – ρώτα πριν','Diver for propeller/keel if you touched bottom – ask first'],
  ['Σκάφος καθαρό, ψυγείο άδειο, σκουπίδια έξω','Boat clean, fridge empty, rubbish off'],
  ['Φωτογραφίες ξανά, ίδια σημεία με το check-in','Photos again, same spots as check-in'],
  ['Υπογραφή και επιστροφή εγγύησης (deposit) γραπτώς','Signature and deposit release in writing']]},
 {id:'mob',e:'🆘',n:['Άσκηση MOB για το πλήρωμα','MOB drill for the crew'],i:[
  ['Ποιος φωνάζει, ποιος δείχνει, ποιος ρίχνει το σωσίβιο','Who shouts, who points, who throws the lifebuoy'],
  ['Πού είναι το κυκλικό σωσίβιο, το danbuoy, η σαμπρέλα (lifesling)','Where the lifebuoy, danbuoy and lifesling are'],
  ['Ποιος πατάει MOB στην εφαρμογή/plotter','Who presses MOB on the app/plotter'],
  ['Ποιος κάνει DSC και MAYDAY στο VHF – δείξε τους το κόκκινο κουμπί','Who sends DSC and MAYDAY on VHF – show them the red button'],
  ['Πώς σταματάς τη μηχανή / τα πανιά (quick stop)','How to stop engine / sails (quick stop)'],
  ['Πώς ανεβάζεις άνθρωπο: σκαλάκι, μανέλα (halyard), παλάγκο','How to get someone back aboard: ladder, halyard, tackle']]}
];

/* ---------- Πρώτες βοήθειες στη θάλασσα ---------- */
const AID=[
 {e:'🫁',n:['Πνιγμός – ΚΑΡΠΑ','Drowning – CPR'],s:[
  ['Βγάλε τον από το νερό χωρίς να κινδυνέψεις κι εσύ. Κάλεσε βοήθεια: VHF 16 / 112.','Get them out without risking yourself. Call for help: VHF 16 / 112.'],
  ['Δεν αναπνέει φυσιολογικά; Ξεκίνα με 5 εμφυσήσεις (στον πνιγμό το πρόβλημα είναι το οξυγόνο).','Not breathing normally? Start with 5 rescue breaths (in drowning the problem is oxygen).'],
  ['Μετά 30 θωρακικές συμπιέσεις (5–6 cm, 100–120/λεπτό) : 2 εμφυσήσεις. Συνέχισε μέχρι να έρθει βοήθεια.','Then 30 chest compressions (5–6 cm, 100–120/min) : 2 breaths. Keep going until help arrives.'],
  ['Αν κάνει εμετό: στο πλάι, καθάρισε το στόμα, συνέχισε.','If they vomit: turn on the side, clear the mouth, continue.'],
  ['Όποιος έβγαλε νερό από τους πνεύμονες πηγαίνει σε γιατρό ακόμα κι αν «είναι καλά» – μπορεί να χειροτερέψει ώρες μετά.','Anyone who inhaled water sees a doctor even if they “feel fine” – it can get worse hours later.']],cpr:1},
 {e:'🥶',n:['Κρύο νερό & υποθερμία','Cold water & hypothermia'],s:[
  ['Κανόνας 1-10-1: 1 λεπτό σοκ (κράτα την αναπνοή σου, μην παλεύεις), 10 λεπτά που μπορείς να κινηθείς χρήσιμα, 1 ώρα πριν χάσεις τις αισθήσεις.','1-10-1 rule: 1 minute cold shock (control your breathing, don’t fight), 10 minutes of useful movement, 1 hour before you lose consciousness.'],
  ['Στο νερό: γόνατα στο στήθος (HELP), ή όλοι μαζί αγκαλιά (huddle).','In the water: knees to chest (HELP position), or everyone huddled together.'],
  ['Ανέβασέ τον όσο πιο οριζόντια γίνεται.','Lift them out as horizontally as possible.'],
  ['Βγάλε τα βρεγμένα, τύλιξε σε κουβέρτα/αλουμινοκουβέρτα, ζέστανε ΣΙΓΑ τον κορμό. Ζεστό γλυκό ρόφημα μόνο αν έχει πλήρεις αισθήσεις.','Remove wet clothes, wrap in blankets/foil, rewarm the TRUNK slowly. Warm sweet drink only if fully conscious.'],
  ['ΟΧΙ τρίψιμο χεριών-ποδιών, ΟΧΙ αλκοόλ, ΟΧΙ καυτό ντους.','NO rubbing arms/legs, NO alcohol, NO hot shower.']]},
 {e:'🐟',n:['Δράκαινα (weever fish)','Weever fish sting'],s:[
  ['Πολύ δυνατός πόνος στο πόδι αφού πάτησε στην άμμο.','Very strong pain in the foot after stepping on sand.'],
  ['Βάλε το πόδι σε όσο πιο ζεστό νερό αντέχει (περίπου 40–45°C – δοκίμασε με το δικό σου χέρι) για 30–90 λεπτά. Η ζέστη διαλύει το δηλητήριο.','Soak the foot in water as hot as they can stand (about 40–45 °C – test it with your own hand) for 30–90 minutes. Heat breaks down the venom.'],
  ['Βγάλε αγκάθια που φαίνονται με τσιμπιδάκι. Παυσίπονο.','Remove visible spines with tweezers. Painkiller.'],
  ['Γιατρός αν: πρήζεται πολύ, δυσκολία στην αναπνοή, ζάλη, παιδί ή αλλεργικός.','Doctor if: severe swelling, breathing difficulty, dizziness, a child or allergy.']]},
 {e:'🪼',n:['Τσούχτρα (μέδουσα)','Jellyfish sting'],s:[
  ['Βγες από το νερό. Ξέπλυνε με ΘΑΛΑΣΣΙΝΟ νερό (όχι γλυκό – ενεργοποιεί τα κύτταρα που τσιμπάνε).','Get out of the water. Rinse with SEA water (not fresh – it triggers more stinging cells).'],
  ['Βγάλε πλοκάμια με τσιμπιδάκι ή κάρτα, όχι με γυμνό χέρι. Μην τρίβεις.','Remove tentacles with tweezers or a card, not bare hands. Don’t rub.'],
  ['Κρύο (παγοκύστη σε πανί) για τον πόνο. Αντιισταμινική κρέμα.','Cold pack in a cloth for the pain. Antihistamine cream.'],
  ['112 αν: δυσκολία στην αναπνοή, πρήξιμο προσώπου, λιποθυμία.','112 if: breathing difficulty, face swelling, fainting.']]},
 {e:'🦔',n:['Αχινός','Sea urchin'],s:[
  ['Βγάλε τα αγκάθια που εξέχουν με τσιμπιδάκι.','Remove protruding spines with tweezers.'],
  ['Ζεστό νερό 30′ για τον πόνο. Καθάρισε με σαπούνι και αντισηπτικό.','Hot water soak 30 min for pain. Clean with soap and antiseptic.'],
  ['Γιατρός αν μπήκαν βαθιά, σε άρθρωση, ή κοκκινίζει/πρήζεται τις επόμενες μέρες.','Doctor if deep, near a joint, or redness/swelling in the following days.']]},
 {e:'🤢',n:['Ναυτία','Seasickness'],s:[
  ['Χάπι ΠΡΙΝ φύγεις (1–2 ώρες), όχι όταν ήδη ζαλίζεσαι.','Take tablets BEFORE departure (1–2 hours), not once already sick.'],
  ['Έξω στον αέρα, μάτια στον ορίζοντα, στο κέντρο του σκάφους. Δώσε του το τιμόνι.','Outside in fresh air, eyes on the horizon, in the middle of the boat. Let them steer.'],
  ['Μικρές γουλιές νερό, κράκερ. Όχι αλκοόλ, όχι διάβασμα, όχι κινητό.','Small sips of water, crackers. No alcohol, no reading, no phone.'],
  ['Προσοχή: όποιος κάνει εμετό στην κουπαστή, δεμένος με harness. Αφυδάτωση σε παιδιά = γιατρός.','Careful: anyone being sick over the side is clipped on. Dehydration in children = doctor.']]},
 {e:'☀️',n:['Θερμοπληξία & εγκαύματα ήλιου','Heatstroke & sunburn'],s:[
  ['Σκιά, νερό, καπέλο. Αντηλιακό ξανά μετά το μπάνιο – η θάλασσα αντανακλά τον ήλιο.','Shade, water, hat. Reapply sunscreen after swimming – the sea reflects the sun.'],
  ['Θερμοπληξία (ζεστό, κόκκινο δέρμα, σύγχυση): ΕΚΤΑΚΤΟ – δροσισμός με νερό και αέρα, 112.','Heatstroke (hot red skin, confusion): EMERGENCY – cool with water and airflow, 112.']]},
 {e:'🩸',n:['Κόψιμο & αιμορραγία','Cuts & bleeding'],s:[
  ['Πίεση με καθαρό πανί για 10 λεπτά χωρίς να το σηκώνεις. Σήκωσε το μέλος ψηλά.','Press with a clean cloth for 10 minutes without lifting it. Raise the limb.'],
  ['Δυνατή αιμορραγία που δεν σταματά: ίσχαιμη περίδεση (tourniquet) πάνω από την πληγή, γράψε την ώρα, 112.','Severe bleeding that won’t stop: tourniquet above the wound, note the time, 112.'],
  ['Δάχτυλα σε κάβο ή ρολόι: τα δάχτυλα ΠΟΤΕ ανάμεσα σε σχοινί και κόκορα (winch).','Fingers in a line or windlass: NEVER put fingers between a rope and a winch.']]},
 {e:'🔥',n:['Έγκαυμα','Burn'],s:[
  ['Δροσερό τρεχούμενο νερό 20 λεπτά (θαλασσινό αν δεν έχεις γλυκό).','Cool running water for 20 minutes (sea water if no fresh).'],
  ['Βγάλε δαχτυλίδια/ρολόι. Κάλυψε χαλαρά με διάφανη μεμβράνη. Όχι κρέμες, όχι πάγο.','Remove rings/watch. Cover loosely with cling film. No creams, no ice.'],
  ['Μεγάλο, στο πρόσωπο, στα χέρια ή σε παιδί: γιατρός.','Large, on face, hands or a child: doctor.']]},
 {e:'⚡',n:['Χτύπημα στο κεφάλι (μάτσα, μπούμα)','Head injury (boom strike)'],s:[
  ['Η μπούμα είναι η πιο συχνή αιτία σοβαρού τραυματισμού στο ιστιοφόρο. Φώναξε «Πάμε για τσίμα/κόντρα» πριν το κάνεις.','The boom is the most common cause of serious injury on a yacht. Always call the gybe/tack before doing it.'],
  ['Λιποθύμησε έστω και λίγο, κάνει εμετό, μπερδεύεται, πονοκέφαλος που χειροτερεύει: ΓΙΑΤΡΟΣ / PAN-PAN.','Any loss of consciousness, vomiting, confusion, worsening headache: DOCTOR / PAN-PAN.']]}
];
const AID_NOTE=['Γενικές πληροφορίες πρώτων βοηθειών. Δεν αντικαθιστούν εκπαίδευση, γιατρό ή το 112. Στη θάλασσα για ιατρική συμβουλή: VHF 16 → «PAN-PAN – Medico» ή 112.','General first-aid information. Not a substitute for training, a doctor or 112. At sea, for medical advice: VHF 16 → “PAN-PAN – Medico” or 112.'];

/* ---------- Φωνητικό αλφάβητο ---------- */
const PHON='Alfa Bravo Charlie Delta Echo Foxtrot Golf Hotel India Juliett Kilo Lima Mike November Oscar Papa Quebec Romeo Sierra Tango Uniform Victor Whiskey X-ray Yankee Zulu'.split(' ');
const NUMS=['Zero','One','Two','Tree','Fower','Fife','Six','Seven','Ait','Niner'];

/* ---------- Οδηγοί (κείμενα) ---------- */
const GUIDES={
 anchor:{e:'⚓',n:['Πώς αγκυροβολώ σωστά','How to anchor properly'],h:[
  ['Διάλεξε θέση','Choose the spot'],
  ['Δες τον αέρα της ΝΥΧΤΑΣ στην πρόγνωση, όχι τον τωρινό. Το μελτέμι συνήθως πέφτει το βράδυ, αλλά μπορεί να γυρίσει. Άμμος = κρατάει. Ποσειδωνία, φύκια, βράχος = γλιστράει. Μην ρίχνεις σε λιβάδι ποσειδωνίας – προστατεύεται και η άγκυρα δεν πιάνει.','Check the forecast for the NIGHT, not just now. The meltemi usually eases at night but can veer. Sand = good holding. Seagrass, weed, rock = drags. Avoid Posidonia meadows – they are protected and the anchor won’t hold.'],
  ['Πόση καδένα','How much chain'],
  ['Μάκρος = (βάθος + ύψος πλώρης από το νερό) × 5 με καδένα σε καλό καιρό, × 7 με δυνατό αέρα ή σχοινί. Χρησιμοποίησε τον υπολογιστή «Μάκρος άγκυρας».','Scope = (depth + bow height above water) × 5 with chain in fair weather, × 7 in strong wind or with rope. Use the “Anchor scope” calculator.'],
  ['Δοκίμασέ την','Set it'],
  ['Ανάποδα αργά να τεντώσει η καδένα, μετά 1500–2000 στροφές για 30″. Βάλε το χέρι στην καδένα: αν τρέμει, η άγκυρα σέρνεται. Βάλε σημάδια στη στεριά (δύο αντικείμενα στη σειρά). Μετά άναψε τον Συναγερμό άγκυρας.','Go astern gently until the chain is straight, then 1500–2000 rpm for 30 s. Put a hand on the chain: if it judders, the anchor is dragging. Take transits ashore. Then switch on the Anchor alarm.'],
  ['Αν σέρνεσαι','If you drag'],
  ['Μηχανή μπροστά ΑΜΕΣΑ, μάζεψε, ξαναρίξε με περισσότερη καδένα ή αλλού. Τη νύχτα: φανοί αγκυροβολίας, κάποιος ξύπνιος όταν ο αέρας δυναμώνει.','Engine ahead AT ONCE, recover, re-anchor with more chain or elsewhere. At night: anchor light on and someone awake when the wind gets up.']]},
 meltemi:{e:'🌬️',n:['Μελτέμι – ο αέρας του Αιγαίου','Meltemi – the Aegean wind'],h:[
  ['Τι είναι','What it is'],
  ['Βόρειος άνεμος του καλοκαιριού (Μάιος–Σεπτέμβριος, πιο δυνατός Ιούλιο–Αύγουστο). Συχνά 5–7 Bf, μερικές φορές 8. Φυσάει από ΒΑ στο βόρειο Αιγαίο, Β στις Κυκλάδες, ΒΔ στα Δωδεκάνησα.','A summer northerly (May–September, strongest July–August). Often Force 5–7, sometimes 8. NE in the north Aegean, N in the Cyclades, NW in the Dodecanese.'],
  ['Πώς τον καταλαβαίνεις','How to read it'],
  ['Καθαρός ουρανός, πολύ καλή ορατότητα, «καπέλο» από σύννεφο στις κορυφές των νησιών. Συνήθως δυναμώνει μέχρι το απόγευμα και πέφτει το βράδυ – αλλά όχι πάντα. Μπορεί να κρατήσει 3–5 μέρες.','Clear sky, very good visibility, a cloud “cap” on island peaks. Usually builds to the afternoon and eases at night – but not always. Can last 3–5 days.'],
  ['Πρακτικά','In practice'],
  ['Ξεκίνα πολύ νωρίς το πρωί. Ριπές πέφτουν από τα βουνά στα υπήνεμα (katabatic) – ένα «ήσυχο» απάγκιο μπορεί να έχει ριπές 40 kn. Στα κανάλια ανάμεσα στα νησιά ο αέρας επιταχύνεται. Μην πας από υπήνεμα σε προσήνεμα το απόγευμα.','Leave very early in the morning. Gusts tumble off the mountains in the lee (katabatic) – a “calm” anchorage can see 40 kn gusts. Wind accelerates in channels between islands. Don’t cross to the windward side in the afternoon.']]},
 radio:{e:'📻',n:['VHF – κανάλια και κανόνες','VHF – channels and rules'],h:[
  ['Κανάλια','Channels'],
  ['16: κινδύνου, ασφάλειας και κλήσης – πάντα ανοιχτό εν πλω. 70: μόνο DSC (ψηφιακό, όχι φωνή). 06, 08, 72, 77: συνήθη μεταξύ σκαφών. 12/14: πολλές λιμενικές αρχές. Ο Λιμενικός σταθμός/μαρίνα: δες το λιμενοδείκτη (pilot book).','16: distress, safety and calling – always on when underway. 70: DSC only (digital, no voice). 06, 08, 72, 77: common ship-to-ship. 12/14: many port authorities. Marina/port channel: see your pilot book.'],
  ['Σωστή κλήση','Proper call'],
  ['«[Όνομα που καλείς] ×2, THIS IS [το σκάφος σου] ×2, OVER». Στο 16 μόνο κλήση, μετά αλλάζετε κανάλι. Σύντομα, καθαρά, πάτα το κουμπί 1″ πριν μιλήσεις.','“[Station called] ×2, THIS IS [your boat] ×2, OVER”. On 16 only call, then switch channel. Short and clear; press the button 1 s before speaking.'],
  ['Λέξεις','Prowords'],
  ['MAYDAY = κίνδυνος ζωής. PAN-PAN = επείγον χωρίς άμεσο κίνδυνο ζωής (μηχανή, ιατρικό). SÉCURITÉ = προειδοποίηση ασφάλειας. SEELONCE MAYDAY = σιωπή, γίνεται διάσωση. OVER = σειρά σου. OUT = τέλος.','MAYDAY = danger to life. PAN-PAN = urgent, no immediate danger to life (engine, medical). SÉCURITÉ = safety warning. SEELONCE MAYDAY = silence, rescue in progress. OVER = your turn. OUT = end.'],
  ['DSC – το κόκκινο κουμπί','DSC – the red button'],
  ['Σήκωσε το καπάκι, πάτα το DISTRESS 5″. Αν το VHF έχει GPS και MMSI, στέλνει αυτόματα θέση και ποιος είσαι σε όλα τα πλοία και στο Λιμενικό. Μετά περίμενε 15″ και πες το MAYDAY με φωνή στο 16.','Lift the cover, hold DISTRESS for 5 s. If the VHF has GPS and an MMSI, it sends your position and identity to all ships and the Coast Guard. Then wait 15 s and give the MAYDAY by voice on 16.']]}
};
