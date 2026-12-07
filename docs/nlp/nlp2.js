"use strict";
/* ============ TECHNIQUES ============ */
const Q=(el,en)=>()=>t(el,en);
const NEG_RX=/(^|[^a-zα-ω])(δεν|μην|μη|οχι|σταματ|κοψω|σταματησω|να μη|αποφυγ|ξεφορτω|don'?t|not|no longer|stop|quit|avoid|never|less)([^a-zα-ω]|$)/;
const negChk=val=>NEG_RX.test(fold(val))?t("Ο εγκέφαλος δεν «βλέπει» το «δεν»: αν σου πω «μη σκεφτείς έναν ελέφαντα», τον σκέφτεσαι. Τι θέλεις ΑΝΤΙ γι' αυτό; Ξαναγράψ' το θετικά (ή πάτα Συνέχεια για να κρατήσεις αυτό).","The brain doesn't 'see' a 'not': if I say 'don't think of an elephant', you do. What do you want INSTEAD? Rewrite it positively (or tap Continue to keep this)."):null;
const R=(key,el,en)=>({rate:key,s:()=>t(el,en)});
const TOPIC_RATE_B=R("b","Πόσο έντονο είναι αυτό τώρα, από 0 έως 10;","How intense is it right now, from 0 to 10?");

const TECH={};
const add=o=>TECH[o.id]=o;

add({id:"state",ic:"⚡",cat:"quick",n:{el:"Αλλαγή Κατάστασης σε 3′",en:"3-minute State Change"},by:"Bandler & Grinder · Robbins (state triangle)",min:3,
 when:{el:"Άγχος, θυμός, βαρεμάρα, πεσμένη διάθεση, τώρα.",en:"Anxiety, anger, boredom, low mood, right now."},
 intro:{el:"Η «κατάσταση» (state) σου φτιάχνεται από τρία πράγματα: το <b>σώμα</b>, την <b>εστίαση</b> και τις <b>λέξεις</b> που λες στον εαυτό σου. Αλλάζεις και τα τρία, αλλάζει η κατάσταση.",en:"Your <b>state</b> is built from three things: your <b>body</b>, your <b>focus</b> and the <b>words</b> you say to yourself. Change all three and the state changes."},
 next:["anchor","circle"],
 steps:[
  {inp:"topic",s:Q("Πώς νιώθεις τώρα; Πες το με μία ή δύο λέξεις.","How do you feel right now? Say it in one or two words."),ph:Q("π.χ. άγχος, θυμός, κούραση","e.g. anxious, angry, tired")},
  {rate:"b",s:v=>t(`Πόσο έντονο είναι το «${v.topic}», από 0 έως 10;`,`How strong is "${v.topic}", from 0 to 10?`)},
  {s:Q("Διακοπή μοτίβου. Σήκω όρθιος. Τίναξε τα χέρια και τα πόδια σου δυνατά, σαν να πετάς νερό από πάνω σου.","Pattern interrupt. Stand up. Shake your hands and legs hard, as if shaking off water."),secs:10},
  {s:Q("Σώμα. Στάσου όπως θα στεκόταν κάποιος που νιώθει ήδη ήρεμος και δυνατός. Ώμοι πίσω και χαλαροί, στήθος ανοιχτό, πηγούνι παράλληλα με το πάτωμα, βλέμμα λίγο ψηλά. Ένα μικρό χαμόγελο.","Body. Stand the way someone stands who already feels calm and strong. Shoulders back and loose, chest open, chin level, eyes slightly up. A small smile."),secs:12},
  {kind:"breath",secs:40,s:Q("Ανάσα. Ακολούθησε τον κύκλο: εισπνοή από τη μύτη για 4, εκπνοή αργά για 6. Η μεγάλη εκπνοή λέει στο νευρικό σύστημα ότι είσαι ασφαλής.","Breath. Follow the circle: breathe in through your nose for 4, out slowly for 6. A long out-breath tells your nervous system you are safe.")},
  {inp:"want",s:Q("Εστίαση. Τι θέλεις να νιώθεις αντί γι' αυτό;","Focus. What do you want to feel instead?"),ph:Q("π.χ. ηρεμία, σιγουριά, ενέργεια","e.g. calm, confident, energised")},
  {s:v=>t(`Θυμήσου μια συγκεκριμένη στιγμή που ένιωσες ${v.want}. Πήγαινε εκεί, σαν να συμβαίνει τώρα. Δες ό,τι έβλεπες, άκου ό,τι άκουγες, νιώσε ό,τι ένιωθες στο σώμα.`,`Remember a specific moment when you felt ${v.want}. Go there, as if it's happening now. See what you saw, hear what you heard, feel what you felt in your body.`),secs:25},
  {s:Q("Λέξεις. Πες μέσα σου, με ζεστή και σίγουρη φωνή: «Μπορώ να το χειριστώ. Ένα βήμα τη φορά». Πες το τρεις φορές.","Words. Say inside, in a warm, steady voice: 'I can handle this. One step at a time.' Say it three times."),secs:12},
  {rate:"a",s:v=>t(`Πόσο έντονο είναι τώρα το «${v.topic}»;`,`How strong is "${v.topic}" now?`)}
 ]});

add({id:"anchor",ic:"⚓",cat:"state",n:{el:"Άγκυρα Πόρων",en:"Resource Anchor"},by:"Bandler & Grinder",min:8,higher:true,
 when:{el:"Αυτοπεποίθηση, ηρεμία ή συγκέντρωση κατά παραγγελία: πριν από εξετάσεις, συνέντευξη, ομιλία, δύσκολη κουβέντα.",en:"Confidence, calm or focus on demand: before exams, interviews, talks, hard conversations."},
 intro:{el:"Άγκυρα είναι ένα ερέθισμα που ξυπνά μια κατάσταση, όπως ένα τραγούδι που σε γυρίζει σε μια εποχή. Εδώ φτιάχνεις μια δική σου, με ένα άγγιγμα. Τα 4 κλειδιά: <b>ένταση</b> (ζωντανή ανάμνηση), <b>χρονισμός</b> (στην κορυφή), <b>μοναδικότητα</b> (άγγιγμα που δεν κάνεις συχνά), <b>επανάληψη</b>.",en:"An anchor is a trigger that brings back a state, like a song that takes you back to a time. Here you create your own, with a touch. The 4 keys: <b>intensity</b> (vivid memory), <b>timing</b> (at the peak), <b>uniqueness</b> (a touch you don't normally make), <b>repetition</b>."},
 next:["collapse","circle"],
 steps:[
  {inp:"res",s:Q("Ποια κατάσταση θέλεις να έχεις διαθέσιμη, όποτε τη χρειάζεσαι;","Which state do you want available whenever you need it?"),ph:Q("π.χ. αυτοπεποίθηση, ηρεμία, συγκέντρωση","e.g. confidence, calm, focus")},
  {pick:"trig",s:Q("Διάλεξε το άγγιγμα που θα γίνει η άγκυρά σου. Κάτι που δεν κάνεις συχνά.","Pick the touch that will become your anchor. Something you don't do often."),opts:()=>[["tm",t("Αντίχειρας + μέσος, αριστερό χέρι","Thumb + middle finger, left hand")],["kn",t("Πίεση στην άρθρωση του δείκτη","Press on the index knuckle")],["wr",t("Σφίξιμο του καρπού","Squeeze the wrist")],["ea",t("Τράβηγμα του λοβού του αυτιού","Pull the earlobe")]]},
  {inp:"mem",s:v=>t(`Θυμήσου μια συγκεκριμένη φορά που ένιωσες έντονα ${v.res}. Δώσε της έναν σύντομο τίτλο.`,`Remember a specific time you felt strongly ${v.res}. Give it a short title.`),ph:Q("π.χ. η μέρα που πήρα το δίπλωμα","e.g. the day I got my licence")},
  {s:v=>t(`Μπες στο «${v.mem}» σαν να συμβαίνει τώρα, με τα δικά σου μάτια. Τι βλέπεις; Τι ακούς; Τι νιώθεις στο σώμα; Κάνε τα χρώματα πιο φωτεινά, τους ήχους πιο καθαρούς, άφησε το συναίσθημα να μεγαλώσει.`,`Step into "${v.mem}" as if it's happening now, through your own eyes. What do you see? Hear? Feel in your body? Make the colours brighter, the sounds clearer, let the feeling grow.`),secs:25},
  {id:"anc",kind:"anchor",min:3,label:v=>trigName(v.trig),s:v=>t(`Τώρα: ξαναζήσε την ανάμνηση. Μόλις το συναίσθημα ανεβαίνει, πάτα και κράτα τον κύκλο στην οθόνη ΚΑΙ κάνε ταυτόχρονα το άγγιγμα: ${trigName(v.trig)}. Άφησε και τα δύο μόλις αρχίσει να πέφτει. Τρεις γύροι τουλάχιστον.`,`Now: relive the memory. As the feeling rises, press and hold the circle on screen AND make the touch at the same time: ${trigName(v.trig)}. Release both as soon as it starts to fade. At least three rounds.`)},
  BREAK(),
  {s:v=>t(`Δοκιμή. Κάνε μόνο το άγγιγμα, ${trigName(v.trig)}, χωρίς να σκεφτείς τίποτα. Πρόσεξε τι έρχεται.`,`Test. Just make the touch, ${trigName(v.trig)}, without thinking of anything. Notice what comes.`),secs:10},
  {rate:"a",s:v=>t(`Πόσο έντονα ήρθε το «${v.res}» μόνο με το άγγιγμα;`,`How strongly did "${v.res}" come with the touch alone?`),again:{if:v=>v.a<6,to:"anc",max:2,s:Q("Ας τη δυναμώσουμε. Διάλεξε μια άλλη, πιο έντονη ανάμνηση με το ίδιο συναίσθημα και κάνε άλλους γύρους.","Let's strengthen it. Pick another, more intense memory with the same feeling and do more rounds.")}},
  FUTURE(v=>({el:`το «${v.res}»`,en:`"${v.res}"`}))
 ],
 onEnd:v=>{saveAnchor({name:v.res,trig:trigName(v.trig),mem:v.mem,str:v.a});return`<div class="tip">⚓ ${t("Η άγκυρα αποθηκεύτηκε στις «Άγκυρες». Ενίσχυσέ τη 1–2 φορές τη μέρα για μια εβδομάδα, και χρησιμοποίησέ τη πριν τη χρειαστείς.","Your anchor is saved in 'Anchors'. Strengthen it 1–2 times a day for a week, and use it before you need it.")}</div>`}});

add({id:"circle",ic:"⭕",cat:"state",n:{el:"Κύκλος Αριστείας",en:"Circle of Excellence"},by:"Grinder & DeLozier",min:7,higher:true,
 when:{el:"Πριν από παρουσίαση, αγώνα, εξέταση, ραντεβού. Όταν θες να «μπεις» στην καλύτερή σου εκδοχή.",en:"Before a presentation, match, exam, date. When you want to step into your best self."},
 intro:{el:"Μια χωρική άγκυρα: ένας φανταστικός κύκλος στο πάτωμα που «κρατά» την καλύτερή σου κατάσταση. Καλύτερα όρθιος, με λίγο χώρο μπροστά σου.",en:"A spatial anchor: an imaginary circle on the floor that holds your best state. Best done standing, with a little space in front of you."},
 next:["newbeh","anchor"],
 steps:[
  {inp:"res",s:Q("Ποια κατάσταση θέλεις μέσα στον κύκλο;","Which state do you want inside the circle?"),ph:Q("π.χ. σιγουριά και ηρεμία","e.g. confident and calm")},
  {inp:"color",s:Q("Φαντάσου έναν κύκλο στο πάτωμα μπροστά σου, περίπου ένα μέτρο. Τι χρώμα έχει; Ίσως έχει κι έναν ήχο.","Imagine a circle on the floor in front of you, about a metre wide. What colour is it? Maybe it has a sound too."),ph:Q("π.χ. χρυσό","e.g. gold")},
  {inp:"mem",s:v=>t(`Θυμήσου μια φορά που ένιωσες έντονα ${v.res}.`,`Remember a time you felt strongly ${v.res}.`),ph:Q("τίτλος ανάμνησης","memory title")},
  {id:"in1",s:v=>t(`Ξαναζήσε το «${v.mem}» με τα δικά σου μάτια. Όταν το συναίσθημα κοντεύει στην κορυφή, κάνε ένα βήμα ΜΕΣΑ στον ${v.color} κύκλο. Άφησε το χρώμα να σε τυλίξει και το συναίσθημα να δυναμώσει.`,`Relive "${v.mem}" through your own eyes. As the feeling nears its peak, step INTO the ${v.color} circle. Let the colour wrap around you and the feeling grow.`),secs:20},
  {s:Q("Πριν πέσει το συναίσθημα, βγες έξω από τον κύκλο. Ο κύκλος το κρατάει για σένα.","Before the feeling fades, step back out. The circle holds it for you."),secs:6},
  {inp:"mem2",s:v=>t(`Βρες ακόμα μία στιγμή με ${v.res}, ή μια στιγμή που κάποιος που θαυμάζεις το έδειχνε.`,`Find another moment of ${v.res}, or a moment when someone you admire showed it.`)},
  {s:v=>t(`Ζήσε το «${v.mem2}». Στην κορυφή, βήμα μέσα στον κύκλο. Νιώσε τα δύο συναισθήματα να ενώνονται. Μετά βγες.`,`Live "${v.mem2}". At the peak, step into the circle. Feel both feelings combine. Then step out.`),secs:22},
  BREAK(),
  {s:Q("Δοκιμή: μπες στον κύκλο χωρίς να σκεφτείς τίποτα. Πρόσεξε τι συμβαίνει.","Test: step into the circle without thinking of anything. Notice what happens."),secs:10},
  {rate:"a",s:Q("Πόσο έντονα ήρθε η κατάσταση μέσα στον κύκλο;","How strongly did the state come inside the circle?"),again:{if:v=>v.a<6,to:"in1",max:1,s:Q("Ας το ενισχύσουμε με άλλον έναν γύρο, πιο έντονα.","Let's strengthen it with another, more intense round.")}},
  {s:v=>t(`Σκέψου πού θα τον χρειαστείς. Φαντάσου ότι ρίχνεις τον ${v.color} κύκλο μπροστά σου εκεί, μπαίνεις μέσα και δες τον εαυτό σου να τα πηγαίνει καλά. Μετά μάζεψέ τον σαν δίσκο και βάλε τον στην τσέπη σου.`,`Think where you'll need it. Imagine throwing the ${v.color} circle in front of you there, step in, and see yourself doing well. Then fold it up like a disc and put it in your pocket.`),secs:22}
 ],
 onEnd:v=>{saveAnchor({name:v.res,trig:t(`Κύκλος (${v.color})`,`Circle (${v.color})`),mem:v.mem,str:v.a});return""}});

add({id:"swish",ic:"💨",cat:"habit",n:{el:"Swish: Αλλαγή Συνήθειας",en:"Swish Pattern"},by:"Richard Bandler",min:8,
 when:{el:"Συνήθειες και αυτόματες αντιδράσεις: τσιμπολόγημα, κινητό, νύχια, τσιγάρο, εκνευρισμός σε μια σκανδάλη.",en:"Habits and automatic reactions: snacking, phone checking, nail biting, smoking, snapping at a trigger."},
 intro:{el:"Το Swish δένει τη σκανδάλη μιας συνήθειας με μια ελκυστική εικόνα του <b>νέου σου εαυτού</b>, ώστε ο εγκέφαλος να «γλιστράει» αυτόματα προς τα εκεί. Η ταχύτητα και η επανάληψη είναι το μυστικό.",en:"The Swish links the trigger of a habit to an attractive image of <b>your new self</b>, so your brain automatically 'slides' that way. Speed and repetition are the secret."},
 caution:{el:"Για εξαρτήσεις (αλκοόλ, ουσίες, τζόγος) η τεχνική είναι μόνο βοήθημα· χρειάζεται και επαγγελματική υποστήριξη.",en:"For addictions (alcohol, drugs, gambling) this is only an aid; professional support is needed too."},
 next:["reframe6","newbeh"],
 steps:[
  {inp:"topic",s:Q("Ποια συνήθεια ή αντίδραση θέλεις να αλλάξεις;","Which habit or reaction do you want to change?"),ph:Q("π.χ. πιάνω το κινητό μόλις ξυπνάω","e.g. grabbing my phone as soon as I wake")},
  R("b","Πόσο δυνατή είναι η παρόρμηση όταν τη φέρνεις στο μυαλό, 0 έως 10;","How strong is the urge when you bring it to mind, 0 to 10?"),
  {inp:"cue",s:Q("Τι βλέπεις ΑΚΡΙΒΩΣ λίγο πριν ξεκινήσει; Αυτή είναι η εικόνα-σκανδάλη, με τα δικά σου μάτια.","What exactly do you see just BEFORE it starts? This is the trigger image, through your own eyes."),ph:Q("π.χ. το χέρι μου να πλησιάζει το κινητό","e.g. my hand reaching for the phone")},
  {s:v=>t(`Δες το «${v.cue}» με τα δικά σου μάτια: μεγάλο, φωτεινό, κοντά. Μόνο για λίγο.`,`See "${v.cue}" through your own eyes: big, bright, close. Only briefly.`),secs:6},
  {inp:"self",s:Q("Τώρα φτιάξε μια εικόνα του ΕΑΥΤΟΥ σου όπως θα είσαι όταν αυτό δεν θα είναι πια θέμα. Όχι τι κάνεις, αλλά ΠΟΙΟΣ είσαι. Τον βλέπεις απ' έξω, σαν σε φωτογραφία. Περίγραψέ τον.","Now make an image of YOURSELF as you'll be when this is no longer an issue. Not what you're doing, but WHO you are. You see yourself from the outside, like a photo. Describe that person."),ph:Q("π.χ. ήρεμος, ελεύθερος, με ενέργεια","e.g. calm, free, energetic")},
  {s:v=>t(`Κάνε την εικόνα «${v.self}» τόσο ελκυστική που να λες «αυτόν θέλω». Φωτεινή, ζωντανή, με χρώμα. Έλεγξε: συμφωνεί όλο σου το είναι με αυτόν τον εαυτό;`,`Make the image "${v.self}" so attractive you say 'that's who I want to be'. Bright, alive, in colour. Check: does all of you agree with this self?`),secs:15},
  {id:"sw",kind:"swish",s:v=>t(`Τώρα το Swish. Κάνε στο μυαλό σου ό,τι βλέπεις στην οθόνη. Η σκανδάλη μεγάλη και φωτεινή, και σε μια γωνία μια μικρή σκοτεινή εικόνα του νέου σου εαυτού. Με το «σουούς», η σκανδάλη μικραίνει και σκοτεινιάζει, ενώ ο νέος εαυτός εκρήγνυται μεγάλος και φωτεινός. Μετά, άδειασε την οθόνη. Πέντε φορές, όλο και πιο γρήγορα.`,`Now the Swish. Do in your mind what you see on screen. The trigger big and bright, and in a corner a small dark image of your new self. With the 'swoosh', the trigger shrinks and darkens while your new self bursts big and bright. Then blank the screen. Five times, faster each time.`)},
  {s:v=>t(`Δοκιμή. Προσπάθησε να δεις ξανά το «${v.cue}». Τι συμβαίνει τώρα;`,`Test. Try to see "${v.cue}" again. What happens now?`),secs:8},
  {rate:"a",s:Q("Πόσο δυνατή είναι η παρόρμηση τώρα;","How strong is the urge now?"),again:{if:v=>v.a>3,to:"sw",max:2,s:Q("Ακόμα έχει δύναμη. Άλλες πέντε, πιο γρήγορα. Η ταχύτητα κάνει τη δουλειά.","Still some pull. Five more, faster. Speed does the work.")}},
  FUTURE(v=>({el:`να μην ακολουθήσεις τη σκανδάλη`,en:`to not follow the trigger`}))
 ]});

add({id:"submod",ic:"🖼️",cat:"memory",n:{el:"Μίκρυνε την Ανάμνηση",en:"Shrink the Memory (Submodalities)"},by:"Richard Bandler",min:6,
 when:{el:"Μια ενοχλητική ανάμνηση ή σκέψη που επανέρχεται, ντροπή, ένα «δεν μπορώ να το βγάλω από το μυαλό μου».",en:"An annoying memory or thought that keeps coming back, embarrassment, 'I can't get it out of my head'."},
 intro:{el:"Ο εγκέφαλος κωδικοποιεί πόσο έντονο είναι κάτι μέσα από το <b>πώς</b> το αναπαριστά: μέγεθος, απόσταση, χρώμα, φως, ήχος. Αυτές είναι οι «υποτροπικότητες» (submodalities). Αλλάζεις τον κώδικα, αλλάζει το συναίσθημα. Δεν αλλάζεις τι έγινε· αλλάζεις πώς το κουβαλάς.",en:"Your brain codes how intense something is by <b>how</b> it represents it: size, distance, colour, brightness, sound. These are 'submodalities'. Change the code and the feeling changes. You don't change what happened; you change how you carry it."},
 caution:{el:"Για σοβαρό τραύμα, μετατραυματικό στρες ή κακοποίηση, μην το κάνεις μόνος/η· δούλεψέ το με επαγγελματία.",en:"For serious trauma, PTSD or abuse, don't do this alone; work with a professional."},
 next:["phobia","belief"],
 steps:[
  {inp:"topic",s:Q("Ποια ανάμνηση ή σκέψη σε ενοχλεί; Λίγες λέξεις αρκούν.","Which memory or thought bothers you? A few words are enough."),ph:Q("π.χ. το ρεζίλι στη σύσκεψη","e.g. the embarrassing moment in the meeting")},
  {rate:"b",s:Q("Όταν το φέρνεις στο μυαλό, πόσο σε ενοχλεί;","When you bring it to mind, how much does it bother you?")},
  {s:Q("Φέρε για λίγο την εικόνα στο μυαλό σου και απλώς παρατήρησε: είναι μεγάλη ή μικρή; Κοντά ή μακριά; Έγχρωμη; Φωτεινή; Κινείται; Έχει ήχο ή φωνή;","Bring the picture to mind briefly and just notice: is it big or small? Near or far? In colour? Bright? Moving? Is there a sound or voice?"),secs:12},
  {id:"st",kind:"studio",s:Q("Η εικόνα σου είναι στην οθόνη. Ό,τι αλλάζεις εδώ, άλλαξέ το ΚΑΙ μέσα σου. Μίκρυνέ την, σπρώξε τη μακριά, κάν' τη ασπρόμαυρη, θόλωσέ τη, βάλε κάδρο, πρόσθεσε μουσική τσίρκου. Πρόσεξε ποια αλλαγή ρίχνει πιο πολύ το συναίσθημα.","Your picture is on screen. Whatever you change here, change it inside too. Shrink it, push it away, make it black and white, blur it, frame it, add circus music. Notice which change drops the feeling most.")},
  {s:Q("Αν υπάρχει φωνή ή ήχος: χαμήλωσέ τον, κάν' τον πιο αργό, ή βάλε τον να ακούγεται σαν καρτούν.","If there's a voice or sound: turn it down, slow it, or make it sound like a cartoon."),secs:10},
  {rate:"a",s:Q("Φέρε το στο μυαλό ξανά. Πόσο σε ενοχλεί τώρα;","Bring it to mind again. How much does it bother you now?"),again:{if:v=>v.a>3,to:"st",max:1,s:Q("Ας πάμε λίγο πιο μακριά: ακόμα πιο μικρή, πιο μακριά, ασπρόμαυρη.","Let's go further: even smaller, further away, black and white.")}},
  {s:Q("Τώρα άφησε την εικόνα να φύγει μακριά, μέχρι να γίνει ένα γραμματόσημο στον ορίζοντα. Κλείδωσέ τη εκεί.","Now let the picture drift away until it's a postage stamp on the horizon. Lock it there."),secs:8}
 ]});

add({id:"phobia",ic:"🎬",cat:"memory",n:{el:"Ο Κινηματογράφος (Γρήγορη Θεραπεία Φοβίας)",en:"The Cinema (Fast Phobia Technique)"},by:"Richard Bandler · VK dissociation / Rewind",min:12,
 when:{el:"Απλές φοβίες (ασανσέρ, πτήσεις, σκύλοι, ενέσεις, ύψη) και μια δυσάρεστη ανάμνηση με έντονο φόβο.",en:"Simple phobias (lifts, flying, dogs, injections, heights) and an unpleasant memory with strong fear."},
 intro:{el:"Βλέπεις τη δύσκολη εμπειρία από απόσταση, σαν ταινία σε σινεμά, και μετά την τρέχεις ανάποδα, γρήγορα. Έτσι ο εγκέφαλος την ξαναγράφει χωρίς να την ξαναζήσεις. Μια παρόμοια μέθοδος («Rewind») έχει μελετηθεί σε κλινικές έρευνες.",en:"You watch the difficult experience from a distance, like a film in a cinema, then run it backwards, fast. Your brain re-files it without you reliving it. A similar method ('Rewind') has been studied in clinical trials."},
 caution:{el:"Για μετατραυματικό στρες, κακοποίηση ή πολλαπλά τραύματα δούλεψέ το με εκπαιδευμένο επαγγελματία. Αν σε οποιοδήποτε σημείο νιώσεις ότι σε «τραβάει» μέσα, άνοιξε τα μάτια, πάτα τα πόδια στο πάτωμα και σταμάτα.",en:"For PTSD, abuse or multiple traumas, work with a trained professional. If at any point you feel pulled in, open your eyes, press your feet to the floor and stop."},
 next:["submod","timeline"],
 steps:[
  {inp:"topic",s:Q("Ποιος είναι ο φόβος ή η εμπειρία;","What is the fear or experience?"),ph:Q("π.χ. φόβος στα ασανσέρ","e.g. fear of lifts")},
  {rate:"b",s:Q("Όταν απλώς το σκέφτεσαι, πόσο έντονο είναι;","When you just think about it, how intense is it?")},
  {inp:"safe1",s:Q("Διάλεξε μια στιγμή ΠΡΙΝ από την εμπειρία, όταν ήσουν ακόμα ασφαλής.","Pick a moment BEFORE the experience, when you were still safe."),ph:Q("π.χ. μπαίνω στο κτίριο, όλα ήρεμα","e.g. walking into the building, all calm")},
  {inp:"safe2",s:Q("Και μια στιγμή ΜΕΤΑ, όταν ήσουν ξανά ασφαλής.","And a moment AFTER, when you were safe again."),ph:Q("π.χ. έξω στον δρόμο, ανακουφισμένος","e.g. outside on the street, relieved")},
  {kind:"cinema",mode:"still",s:v=>t(`Φαντάσου ότι κάθεσαι σε ένα άδειο σινεμά. Στην οθόνη βλέπεις μια ασπρόμαυρη φωτογραφία του εαυτού σου στο «${v.safe1}».`,`Imagine you're sitting in an empty cinema. On the screen you see a black and white photo of yourself at "${v.safe1}".`)},
  {s:Q("Τώρα αιωρήσου νοερά έξω από το σώμα σου και ανέβα στον θάλαμο προβολής, πίσω από το τζάμι. Από εκεί βλέπεις εσένα στο κάθισμα να κοιτάζει την οθόνη. Πρόσεξε πόσο πιο μακριά είσαι τώρα.","Now float out of your body up to the projection booth, behind the glass. From there you see yourself in the seat, watching the screen. Notice how far away you are now."),secs:12},
  {kind:"cinema",mode:"bw",s:v=>t(`Από τον θάλαμο, άφησε την ταινία να παίξει ασπρόμαυρη, από το «${v.safe1}» μέχρι το «${v.safe2}». Βλέπεις εσένα να βλέπει την ταινία. Στο τέλος, πάγωσε την εικόνα. Πάτα ▶ όταν είσαι έτοιμος.`,`From the booth, let the film play in black and white, from "${v.safe1}" to "${v.safe2}". You watch yourself watching the film. At the end, freeze the frame. Press ▶ when ready.`)},
  {s:v=>t(`Τώρα μπες ΜΕΣΑ στην τελευταία, ασφαλή εικόνα, στο «${v.safe2}». Είσαι εκεί, με χρώμα, ασφαλής.`,`Now step INSIDE the last, safe picture, "${v.safe2}". You're there, in colour, safe.`),secs:6},
  {id:"rw",kind:"cinema",mode:"rew",min:5,s:v=>t(`Τρέξε όλη την ταινία ΑΝΑΠΟΔΑ, πολύ γρήγορα, σε ένα-δύο δευτερόλεπτα, με χρώμα και μουσική τσίρκου, μέχρι το «${v.safe1}». Οι άνθρωποι περπατούν ανάποδα, τα λόγια ακούγονται ανάποδα. Μετά άνοιξε τα μάτια. Πέντε φορές, όλο και πιο γρήγορα.`,`Run the whole film BACKWARDS, very fast, in one or two seconds, in colour with circus music, back to "${v.safe1}". People walk backwards, words sound backwards. Then open your eyes. Five times, faster each time.`)},
  {s:v=>t(`Δοκιμή. Σκέψου τώρα το «${v.topic}». Προσπάθησε να νιώσεις όπως πριν.`,`Test. Think of "${v.topic}" now. Try to feel the way you used to.`),secs:10},
  {rate:"a",s:Q("Πόσο έντονο είναι τώρα;","How intense is it now?"),again:{if:v=>v.a>3,to:"rw",max:1,s:Q("Ας το περάσουμε άλλες πέντε φορές ανάποδα, ακόμα πιο γρήγορα.","Let's rewind it five more times, even faster.")}},
  FUTURE(v=>({el:`να συναντήσεις αυτό που φοβόσουν`,en:`to face what you used to fear`}))
 ]});

add({id:"voice",ic:"🗣️",cat:"self",n:{el:"Ο Εσωτερικός Κριτής",en:"The Inner Critic"},by:"Bandler (auditory submodalities)",min:6,
 when:{el:"Όταν μια φωνή μέσα σου σε κατακρίνει, σε φοβίζει ή σε σαμποτάρει.",en:"When a voice inside criticises, scares or sabotages you."},
 intro:{el:"Δεν διαφωνείς με τη φωνή· αλλάζεις <b>τον τόνο, την ταχύτητα και τη θέση</b> της. Μια απειλητική φράση με φωνή καρτούν χάνει τη δύναμή της. Μετά βρίσκεις τι καλό προσπαθεί να κάνει για σένα.",en:"You don't argue with the voice; you change its <b>tone, speed and location</b>. A threatening phrase in a cartoon voice loses its power. Then you find what good it is trying to do for you."},
 next:["belief","levels"],
 steps:[
  {inp:"topic",s:Q("Τι λέει η επικριτική φωνή; Γράψε τη φράση όπως ακριβώς την ακούς.","What does the critical voice say? Write the phrase exactly as you hear it."),ph:Q("π.χ. «Θα τα κάνεις πάλι θάλασσα»","e.g. 'You'll mess it up again'")},
  {rate:"b",s:Q("Πόσο σε επηρεάζει όταν την ακούς;","How much does it affect you when you hear it?")},
  {s:Q("Άκουσέ τη μία φορά. Από πού έρχεται; Μέσα στο κεφάλι, από πίσω, από το πλάι; Πόσο δυνατά; Ποιανού φωνή θυμίζει;","Hear it once. Where does it come from? Inside your head, behind, to the side? How loud? Whose voice does it sound like?"),secs:10},
  {pick:"style",s:Q("Διάλεξε νέα φωνή για αυτή τη φράση:","Pick a new voice for that phrase:"),opts:()=>[["mouse",t("Ποντικάκι καρτούν, ψιλή και γρήγορη","Cartoon mouse, squeaky and fast")],["slow",t("Πολύ αργή, σαν κασέτα που κολλάει","Very slow, like a tape running down")],["opera",t("Τραγουδιστή, σαν όπερα","Sung, like opera")],["whisper",t("Ψίθυρος από πολύ μακριά","A whisper from far away")]]},
  {s:v=>t(`Άκου τη φράση «${v.topic}» με τη νέα φωνή: ${styleName(v.style)}. Πες τη μέσα σου τρεις φορές.`,`Hear the phrase "${v.topic}" in the new voice: ${styleName(v.style)}. Say it inside three times.`),secs:15},
  {s:Q("Τώρα μετακίνησε την πηγή της φωνής: βγάλ' τη έξω από το κεφάλι, στην άκρη του μικρού σου δαχτύλου, και άπλωσε το χέρι μακριά. Χαμήλωσε την ένταση σαν κουμπί ραδιοφώνου.","Now move the source of the voice: take it out of your head to the tip of your little finger, and stretch your arm out. Turn the volume down like a radio knob."),secs:12},
  {inp:"intent",s:Q("Κάθε φωνή έχει μια θετική πρόθεση, ακόμα κι αν ο τρόπος της πονάει. Τι προσπαθεί να κάνει για σένα;","Every voice has a positive intention, even if its way hurts. What is it trying to do for you?"),ph:Q("π.χ. να με προστατέψει από την απόρριψη","e.g. to protect me from rejection")},
  {inp:"newv",s:v=>t(`Γράψε μια νέα φράση που εξυπηρετεί την ίδια πρόθεση («${v.intent}»), αλλά σε ενθαρρύνει.`,`Write a new phrase that serves the same intention ("${v.intent}") but encourages you.`),ph:Q("π.χ. «Προετοιμάσου καλά, μπορείς»","e.g. 'Prepare well, you can do this'"),chk:negChk},
  {s:v=>t(`Άκου τη φράση «${v.newv}» με τη φωνή κάποιου που σε αγαπά και σε πιστεύει. Να έρχεται από μπροστά σου, ζεστή, καθαρή. Τρεις φορές.`,`Hear "${v.newv}" in the voice of someone who loves and believes in you. Coming from in front of you, warm and clear. Three times.`),secs:15},
  {rate:"a",s:Q("Πόσο σε επηρεάζει τώρα η παλιά φράση;","How much does the old phrase affect you now?")}
 ]});

add({id:"positions",ic:"🪑",cat:"people",n:{el:"Τρεις Θέσεις (Σύγκρουση)",en:"Three Positions (Conflict)"},by:"Grinder & DeLozier · Dilts (Meta-Mirror)",min:12,
 when:{el:"Σύγκρουση ή παρεξήγηση με σύντροφο, συνάδελφο, προϊστάμενο, παιδί. Πριν από μια δύσκολη κουβέντα.",en:"Conflict or misunderstanding with a partner, colleague, boss, child. Before a difficult conversation."},
 intro:{el:"Βλέπεις την κατάσταση από τρεις θέσεις: τη <b>δική σου</b>, του <b>άλλου</b> και ενός <b>ουδέτερου παρατηρητή</b>. Καλύτερα με τρεις καρέκλες ή τρία σημεία στο πάτωμα, και αλλάζεις θέση σε κάθε βήμα.",en:"You see the situation from three positions: <b>yours</b>, the <b>other person's</b>, and a <b>neutral observer's</b>. Best with three chairs or three spots on the floor, moving at each step."},
 next:["mirror","outcome"],
 steps:[
  {inp:"topic",s:Q("Με ποιον, και για τι;","With whom, and about what?"),ph:Q("π.χ. με τον αδερφό μου για την κληρονομιά","e.g. with my brother about money")},
  TOPIC_RATE_B,
  {kind:"pos",p:1,inp2:"p1",s:Q("Θέση 1, ΕΣΥ. Κάθισε στη θέση σου και φαντάσου τον άλλον απέναντι. Τι βλέπεις, τι ακούς, τι νιώθεις; Τι θέλεις να του πεις; Γράψ' το.","Position 1, YOU. Sit in your place and imagine the other person opposite. What do you see, hear, feel? What do you want to tell them? Write it."),ph:Q("Γράψε σε πρώτο πρόσωπο, ελεύθερα","Write in first person, freely")},
  {s:Q("Σήκω, κουνήσου, τίναξε τον εαυτό σου. Άφησε τον «Εσύ» στην καρέκλα.","Stand up, move, shake off. Leave 'You' in the chair."),secs:6},
  {kind:"pos",p:2,inp2:"p2",s:Q("Θέση 2, Ο ΑΛΛΟΣ. Κάθισε στη θέση του. Πάρε τη στάση του, την ανάσα του, τον τόνο του. Γίνε αυτός για λίγο. Κοίτα εσένα με τα δικά του μάτια. Τι βλέπει; Τι νιώθει; Τι χρειάζεται; Γράψε σαν να είσαι εκείνος, λέγοντας «εγώ».","Position 2, THE OTHER. Sit in their place. Take their posture, their breath, their tone. Be them for a while. Look at yourself through their eyes. What do they see? Feel? Need? Write as them, saying 'I'."),ph:Q("«Εγώ νιώθω ότι…»","'I feel that…'")},
  {s:Q("Σήκω ξανά, τίναξε τον ρόλο. Γίνε πάλι ο εαυτός σου.","Stand again, shake off the role. Be yourself again."),secs:6},
  {kind:"pos",p:3,inp2:"p3",s:Q("Θέση 3, Ο ΠΑΡΑΤΗΡΗΤΗΣ. Στάσου πιο μακριά, σαν σοφός και ουδέτερος παρατηρητής που βλέπει και τους δύο. Τι παρατηρείς σε αυτούς τους δύο ανθρώπους; Τι χρειάζεται ο καθένας; Τι συμβουλή θα έδινες στον «Εσύ»;","Position 3, THE OBSERVER. Stand further away, like a wise, neutral observer who sees both. What do you notice about these two people? What does each need? What advice would you give 'You'?"),ph:Q("«Αυτός ο άνθρωπος θα μπορούσε…»","'That person could…'")},
  {kind:"pos",p:1,inp2:"step",s:Q("Γύρνα στη Θέση 1, κουβαλώντας ό,τι έμαθες. Πώς βλέπεις τώρα τον άλλον; Τι κάνεις διαφορετικά; Ποιο είναι ένα πρώτο βήμα;","Return to Position 1, bringing what you learned. How do you see the other person now? What will you do differently? What's one first step?"),ph:Q("Το πρώτο μου βήμα…","My first step…")},
  {s:v=>t(`Αυτά που είπες:\n\n🧑 Εσύ: ${v.p1}\n\n👤 Ο άλλος: ${v.p2}\n\n🦉 Ο παρατηρητής: ${v.p3}\n\n➡️ Βήμα: ${v.step}`,`What you said:\n\n🧑 You: ${v.p1}\n\n👤 The other: ${v.p2}\n\n🦉 Observer: ${v.p3}\n\n➡️ Step: ${v.step}`)},
  {rate:"a",s:Q("Πόσο σε ενοχλεί τώρα η κατάσταση;","How much does the situation bother you now?")}
 ]});

add({id:"disney",ic:"🎨",cat:"goals",n:{el:"Στρατηγική Disney",en:"Disney Strategy"},by:"Robert Dilts (μοντέλο του Walt Disney)",min:12,
 when:{el:"Νέο σχέδιο, ιδέα, επιχείρηση, βιβλίο, ταξίδι. Όταν κολλάς ανάμεσα σε όνειρο και φόβο.",en:"A new plan, idea, business, book, trip. When you're stuck between dream and fear."},
 intro:{el:"Ο Walt Disney δούλευε σαν τρεις διαφορετικοί άνθρωποι, ο καθένας με τη σειρά του: ο <b>Ονειροπόλος</b>, ο <b>Ρεαλιστής</b>, ο <b>Κριτικός</b>. Το μυστικό: δεν τους αφήνεις να μιλούν ταυτόχρονα.",en:"Walt Disney worked as three different people, one at a time: the <b>Dreamer</b>, the <b>Realist</b>, the <b>Critic</b>. The secret: never let them talk at the same time."},
 next:["outcome"],
 steps:[
  {inp:"topic",s:Q("Ποιο σχέδιο ή ιδέα θα δουλέψουμε;","Which plan or idea shall we work on?"),ph:Q("π.χ. να ανοίξω δική μου επιχείρηση","e.g. start my own business")},
  {id:"dr",inp:"d",multi:true,s:Q("🌈 Ο ΟΝΕΙΡΟΠΟΛΟΣ. Κοίτα λίγο ψηλά. Χωρίς όρια, χωρίς κριτική: πώς είναι η καλύτερη εκδοχή του; Τι βλέπεις όταν έχει γίνει; Γράψε ελεύθερα.","🌈 THE DREAMER. Look up a little. No limits, no criticism: what is the best version of it? What do you see when it's done? Write freely."),ph:Q("Όλα επιτρέπονται εδώ","Anything goes here")},
  {inp:"r",multi:true,s:Q("🛠️ Ο ΡΕΑΛΙΣΤΗΣ. Κοίτα ευθεία. Πώς θα γίνει στην πράξη; Ποια βήματα, με ποια σειρά, ποιος, πότε, τι χρειάζεται;","🛠️ THE REALIST. Look straight ahead. How will it happen in practice? Which steps, in what order, who, when, what's needed?"),ph:Q("1) … 2) … 3) …","1) … 2) … 3) …")},
  {inp:"c",multi:true,s:Q("🔍 Ο ΚΡΙΤΙΚΟΣ. Κάνε ένα βήμα πίσω. Κριτική στο ΣΧΕΔΙΟ, όχι στον Ονειροπόλο. Τι λείπει; Τι μπορεί να πάει στραβά; Ποιος θα έχει αντίρρηση και γιατί;","🔍 THE CRITIC. Step back. Criticise the PLAN, not the Dreamer. What's missing? What could go wrong? Who would object and why?"),ph:Q("Τι μπορεί να πάει στραβά…","What could go wrong…")},
  {inp:"q",multi:true,s:Q("Κάνε κάθε κριτική ερώτηση «Πώς θα…;». Για παράδειγμα, «δεν έχω χρήματα» γίνεται «Πώς θα βρω τα χρήματα;».","Turn each criticism into a 'How will I…?' question. For example, 'I have no money' becomes 'How will I find the money?'"),ph:Q("Πώς θα…;","How will I…?")},
  {inp:"d2",multi:true,s:v=>t(`🌈 Πίσω στον Ονειροπόλο, με αυτές τις ερωτήσεις: ${v.q}. Τι νέες ιδέες έρχονται;`,`🌈 Back to the Dreamer, with these questions: ${v.q}. What new ideas come?`)},
  {pick:"ready",s:Q("Ρώτα πάλι τον Κριτικό: υπάρχει σοβαρή ένσταση ακόμα;","Ask the Critic again: is there still a serious objection?"),opts:()=>[["ok",t("Όχι, το σχέδιο στέκει","No, the plan holds")],["no",t("Ναι, ας κάνουμε άλλον έναν κύκλο","Yes, let's do another round")]],again:{if:v=>v.ready==="no",to:"dr",max:2,s:Q("Νέος κύκλος. Ο Ονειροπόλος ξεκινά, με όλα όσα ξέρεις τώρα.","New round. The Dreamer starts, with everything you know now.")}},
  {inp:"act",s:Q("Τι θα κάνεις μέσα στις επόμενες 48 ώρες για να ξεκινήσει;","What will you do in the next 48 hours to get it started?"),ph:Q("Ένα μικρό, συγκεκριμένο βήμα","One small, concrete step")},
  {s:v=>t(`Το σχέδιό σου:\n\n🌈 ${v.d}${v.d2?"\n+ "+v.d2:""}\n\n🛠️ ${v.r}\n\n🔍→❓ ${v.q}\n\n➡️ 48 ώρες: ${v.act}`,`Your plan:\n\n🌈 ${v.d}${v.d2?"\n+ "+v.d2:""}\n\n🛠️ ${v.r}\n\n🔍→❓ ${v.q}\n\n➡️ 48 hours: ${v.act}`)}
 ]});

add({id:"outcome",ic:"🎯",cat:"goals",n:{el:"Καλοδιατυπωμένος Στόχος",en:"Well-Formed Outcome"},by:"Bandler & Grinder",min:10,
 when:{el:"Όταν θες κάτι αλλά δεν ξέρεις πώς να το ξεκινήσεις, ή ξεκινάς και τα παρατάς.",en:"When you want something but don't know how to start, or you keep starting and quitting."},
 intro:{el:"Ένας στόχος γίνεται πραγματικός όταν περνάει 7 ελέγχους: <b>θετικός, δικός σου, με αισθητηριακές αποδείξεις, σε πλαίσιο, με πόρους, οικολογικός, με πρώτο βήμα</b>. Στο τέλος τον «βλέπεις» ήδη πετυχημένο.",en:"A goal becomes real when it passes 7 checks: <b>positive, yours, with sensory evidence, in context, resourced, ecological, with a first step</b>. At the end you 'see' it already achieved."},
 next:["disney","circle"],
 steps:[
  {inp:"goal",s:Q("Τι θέλεις; Γράψε τι ΘΕΛΕΙΣ, όχι τι δεν θέλεις.","What do you want? Write what you DO want, not what you don't."),ph:Q("π.χ. να τρέχω 5 χλμ άνετα","e.g. to run 5 km comfortably"),chk:negChk},
  {inp:"ctrl",s:Q("Ποιο κομμάτι του μπορείς να ξεκινήσεις και να ελέγξεις ΕΣΥ;","Which part of it can YOU start and control?")},
  {inp:"evid",multi:true,s:Q("Πώς θα ξέρεις ότι το πέτυχες; Τι θα ΒΛΕΠΕΙΣ, τι θα ΑΚΟΥΣ, τι θα ΝΙΩΘΕΙΣ;","How will you know you've got it? What will you SEE, HEAR and FEEL?")},
  {inp:"ctx",s:Q("Πού, πότε και με ποιον το θέλεις; Υπάρχει πλαίσιο όπου ΔΕΝ το θέλεις;","Where, when and with whom do you want it? Is there a context where you DON'T want it?")},
  {inp:"res2",multi:true,s:Q("Ποιους πόρους έχεις ήδη; Ικανότητες, ανθρώπους, χρόνο, χρήματα, παλιές επιτυχίες. Ποιους χρειάζεσαι;","Which resources do you already have? Skills, people, time, money, past successes. Which do you need?")},
  {inp:"loss",s:Q("Οικολογία: τι θα χάσεις αν το πετύχεις; Τι καλό σού δίνει η σημερινή κατάσταση που θέλεις να κρατήσεις;","Ecology: what would you lose if you got it? What good does the current situation give you that you want to keep?")},
  {inp:"why",s:Q("Και τι θα σου δώσει αυτό; Για ποιο μεγαλύτερο σκοπό το θέλεις;","And what will that give you? For what bigger purpose do you want it?")},
  {inp:"first",s:Q("Ποιο είναι το πρώτο, μικρό, συγκεκριμένο βήμα, και πότε ακριβώς; Γράψ' το ως «Όταν… τότε θα…».","What's the first, small, concrete step, and exactly when? Write it as 'When… then I will…'."),ph:Q("π.χ. Όταν ξυπνήσω την Τρίτη, θα φορέσω τα αθλητικά και θα περπατήσω 15′","e.g. When I wake on Tuesday, I'll put on my trainers and walk 15′")},
  {inp:"obst",s:Q("Ποιο είναι το πιθανότερο εμπόδιο μέσα σου; (π.χ. κούραση, αναβολή) Και τι θα κάνεις όταν εμφανιστεί;","What's the most likely obstacle inside you (e.g. tiredness, procrastination)? And what will you do when it shows up?"),ph:Q("Αν… τότε θα…","If… then I will…")},
  {s:v=>t(`Κλείσε τα μάτια. Ταξίδεψε στη μέρα που το έχεις πετύχει. Δες, άκου, νιώσε: ${v.evid}. Μείνε εκεί λίγο. Μετά κοίτα πίσω προς το σήμερα, και δες τα βήματα που σε έφεραν εκεί, ξεκινώντας από το πρώτο.`,`Close your eyes. Travel to the day you've achieved it. See, hear, feel: ${v.evid}. Stay a while. Then look back towards today and see the steps that got you there, starting with the first.`),secs:30},
  {rate:"a",s:Q("Πόσο σίγουρος νιώθεις ότι θα το κάνεις το πρώτο βήμα;","How sure do you feel you'll take the first step?")}
 ],
 higher:true,
 onEnd:v=>{const G=LS.get("nlp_goals",[]);G.unshift({id:Date.now().toString(36),d:Date.now(),goal:v.goal,evid:v.evid,first:v.first,obst:v.obst,why:v.why,done:0});LS.set("nlp_goals",G.slice(0,100));
  return`<div class="tip"><b>🎯 ${esc(v.goal)}</b><br>👀 ${esc(v.evid)}<br>➡️ ${esc(v.first)}<br>🧱 ${esc(v.obst)}<br>💛 ${esc(v.why)}</div><p class="muted">${t("Αποθηκεύτηκε στους Στόχους (Ημερολόγιο).","Saved in Goals (Journal).")}</p>`}});

add({id:"reframe6",ic:"🔄",cat:"habit",n:{el:"Αναπλαισίωση 6 Βημάτων",en:"Six-Step Reframe"},by:"Bandler & Grinder",min:12,
 when:{el:"Μια συμπεριφορά ή ένα σύμπτωμα που «δεν μπορείς να σταματήσεις», αναβλητικότητα, υπερφαγία, έκρηξη θυμού.",en:"A behaviour you 'can't stop': procrastination, overeating, angry outbursts."},
 intro:{el:"Βασική ιδέα: <b>κάθε συμπεριφορά έχει μια θετική πρόθεση</b>. Κρατάς την πρόθεση, αλλάζεις τον τρόπο. Μιλάς με το «κομμάτι» σου που κάνει τη συμπεριφορά, με σεβασμό.",en:"Core idea: <b>every behaviour has a positive intention</b>. Keep the intention, change the method. You talk respectfully with the 'part' of you that runs the behaviour."},
 next:["swish","squash"],
 steps:[
  {inp:"topic",s:Q("Ποια συμπεριφορά θέλεις να αλλάξεις; Θα τη λέμε Χ.","Which behaviour do you want to change? We'll call it X."),ph:Q("π.χ. αναβάλλω τις σημαντικές δουλειές","e.g. putting off important tasks")},
  R("b","Πόσο δυνατή είναι η τάση για Χ, 0 έως 10;","How strong is the pull toward X, 0 to 10?"),
  {s:v=>t(`Κλείσε τα μάτια και ρώτα μέσα σου: «Θα επικοινωνήσει μαζί μου το κομμάτι μου που κάνει το ${v.topic};» Πρόσεξε οποιαδήποτε απάντηση: ένα συναίσθημα, μια εικόνα, έναν ήχο, ένα σφίξιμο, ζέστη. Ευχαρίστησέ το.`,`Close your eyes and ask inside: 'Will the part of me that does ${v.topic} communicate with me?' Notice any response: a feeling, an image, a sound, a tightening, warmth. Thank it.`),secs:20},
  {inp:"sig",opt:true,s:Q("Ποιο ήταν το σήμα; Αν δεν κατάλαβες κάτι, γράψε «τίποτα ακόμα», είναι εντάξει.","What was the signal? If you noticed nothing, write 'nothing yet'; that's fine.")},
  {s:Q("Ρώτα το κομμάτι: «Τι θετικό προσπαθείς να κάνεις για μένα με αυτό;» Περίμενε, χωρίς βιασύνη.","Ask the part: 'What positive thing are you trying to do for me with this?' Wait, unhurried."),secs:20},
  {inp:"intent",s:Q("Ποια είναι η θετική πρόθεση;","What is the positive intention?"),ph:Q("π.χ. να με προστατέψει από την αποτυχία","e.g. to protect me from failure")},
  {id:"alt",inp:"alts",multi:true,s:v=>t(`Πήγαινε στο δημιουργικό σου κομμάτι και ζήτα τρεις ΝΕΟΥΣ τρόπους να πετυχαίνεις το ίδιο, «${v.intent}», που να είναι τουλάχιστον τόσο καλοί όσο το Χ.`,`Go to your creative part and ask for three NEW ways to achieve the same thing, "${v.intent}", that are at least as good as X.`),ph:Q("1) … 2) … 3) …","1) … 2) … 3) …")},
  {s:Q("Ρώτα το αρχικό κομμάτι: «Θα αναλάβεις να χρησιμοποιείς αυτούς τους νέους τρόπους τις επόμενες εβδομάδες;» Πρόσεξε το σήμα.","Ask the original part: 'Will you take responsibility for using these new ways in the coming weeks?' Notice the signal."),secs:15},
  {pick:"agree",s:Q("Τι απάντησε;","What did it answer?"),opts:()=>[["yes",t("Ναι","Yes")],["no",t("Όχι / δεν είμαι σίγουρος","No / not sure")]],again:{if:v=>v.agree==="no",to:"alt",max:2,s:Q("Εντάξει. Βρες πιο ταιριαστούς τρόπους, που το κομμάτι θα δεχτεί.","OK. Find ways that fit better, that the part will accept.")}},
  {inp:"obj",opt:true,s:Q("Οικολογία: ρώτα «Υπάρχει άλλο κομμάτι μου που έχει αντίρρηση στους νέους τρόπους;» Αν ναι, ποια είναι η πρόθεσή του; (Προαιρετικό)","Ecology: ask 'Is there another part of me that objects to the new ways?' If so, what is its intention? (Optional)")},
  FUTURE(v=>({el:`να διαλέξεις έναν νέο τρόπο αντί για το Χ`,en:`to choose a new way instead of X`})),
  {rate:"a",s:Q("Πόσο δυνατή νιώθεις τώρα την τάση για Χ;","How strong does the pull toward X feel now?")}
 ]});

add({id:"squash",ic:"🤲",cat:"self",n:{el:"Ενοποίηση Κομματιών",en:"Parts Integration (Visual Squash)"},by:"Bandler & Grinder",min:10,
 when:{el:"Εσωτερική σύγκρουση: «ένα κομμάτι μου θέλει… αλλά ένα άλλο…». Αναποφασιστικότητα, αυτοσαμποτάζ.",en:"Inner conflict: 'part of me wants… but another part…'. Indecision, self-sabotage."},
 intro:{el:"Δίνεις στα δύο «κομμάτια» από ένα χέρι, βρίσκεις τι καλό θέλει το καθένα, και τα αφήνεις να ενωθούν σε ένα νέο σύνολο.",en:"You give each 'part' a hand, find what good each one wants, and let them unite into a new whole."},
 next:["levels","outcome"],
 steps:[
  {inp:"topic",s:Q("Γράψε τη σύγκρουση: «Ένα κομμάτι μου θέλει… ένα άλλο…».","Write the conflict: 'Part of me wants… another part…'."),ph:Q("π.χ. θέλω να αλλάξω δουλειά αλλά θέλω και σιγουριά","e.g. I want to change jobs but I also want security")},
  TOPIC_RATE_B,
  {inp:"pA",s:Q("Τι θέλει το Κομμάτι Α;","What does Part A want?")},{inp:"pB",s:Q("Τι θέλει το Κομμάτι Β;","What does Part B want?")},
  {s:v=>t(`Άπλωσε τα χέρια μπροστά σου, παλάμες προς τα πάνω. Άφησε το κομμάτι που θέλει «${v.pA}» να έρθει στο δεξί σου χέρι. Αν είχε μορφή, πώς θα ήταν; Χρώμα, βάρος, θερμοκρασία;`,`Hold your hands out, palms up. Let the part that wants "${v.pA}" come into your right hand. If it had a form, what would it be? Colour, weight, temperature?`),secs:15},
  {s:v=>t(`Τώρα το κομμάτι που θέλει «${v.pB}» στο αριστερό χέρι. Πώς είναι αυτό;`,`Now the part that wants "${v.pB}" in your left hand. What is it like?`),secs:15},
  {inp:"iA",s:v=>t(`Ρώτα το δεξί χέρι: «Τι θετικό θέλεις για μένα;» και μετά «Και τι μου δίνει αυτό;» ξανά και ξανά, μέχρι να φτάσεις σε κάτι βαθύ.`,`Ask the right hand: 'What positive thing do you want for me?' then 'And what does that give me?' again and again, until you reach something deep.`),ph:Q("π.χ. ελευθερία → χαρά → ολοκλήρωση","e.g. freedom → joy → fulfilment")},
  {inp:"iB",s:Q("Το ίδιο με το αριστερό χέρι. Μέχρι πού φτάνει;","The same with the left hand. How deep does it go?"),ph:Q("π.χ. σιγουριά → ηρεμία → ασφάλεια","e.g. security → calm → safety")},
  {s:v=>t(`Πρόσεξε: και τα δύο θέλουν κάτι καλό για σένα, «${v.iA}» και «${v.iB}». Συχνά, στο βάθος, θέλουν το ίδιο. Άφησε το καθένα να κοιτάξει το άλλο και να δει τι πόρους έχει, που θα του ήταν χρήσιμοι.`,`Notice: both want something good for you, "${v.iA}" and "${v.iB}". Often, deep down, they want the same thing. Let each look at the other and see what resources it has that would be useful.`),secs:20},
  {s:Q("Τώρα, μόνο όσο γρήγορα θέλουν τα κομμάτια, άφησε τα χέρια να πλησιάζουν, και όταν ακουμπήσουν να γίνουν ένα νέο σύνολο με τα καλά και των δύο. Πώς μοιάζει;","Now, only as fast as the parts want, let your hands come together, and when they touch let them become a new whole with the best of both. What does it look like?"),secs:30},
  {s:Q("Φέρε τα ενωμένα χέρια στο στήθος σου και άφησε το νέο σύνολο να μπει μέσα σου. Πάρε μια βαθιά ανάσα.","Bring your joined hands to your chest and let the new whole come inside you. Take a deep breath."),secs:12},
  {rate:"a",s:Q("Πόσο έντονη είναι τώρα η σύγκρουση;","How strong is the conflict now?")}
 ]});

add({id:"levels",ic:"🪜",cat:"self",n:{el:"Λογικά Επίπεδα (Ευθυγράμμιση)",en:"Logical Levels Alignment"},by:"Robert Dilts (από G. Bateson)",min:12,
 when:{el:"Όταν νιώθεις χαμένος, χωρίς νόημα, ή πριν από μεγάλη απόφαση ζωής ή νέο ρόλο.",en:"When you feel lost or without meaning, or before a big life decision or new role."},
 intro:{el:"Έξι επίπεδα: <b>Περιβάλλον → Συμπεριφορά → Ικανότητες → Πεποιθήσεις & Αξίες → Ταυτότητα → Σκοπός</b>. Ανεβαίνεις σκαλί-σκαλί και κατεβαίνεις κουβαλώντας τον σκοπό σε κάθε επίπεδο. Μπορείς να κάνεις ένα βήμα μπροστά στο πάτωμα σε κάθε επίπεδο.",en:"Six levels: <b>Environment → Behaviour → Capabilities → Beliefs & Values → Identity → Purpose</b>. You climb step by step and come back down carrying purpose into each level. You can take a step forward on the floor for each level."},
 next:["outcome","belief"],
 steps:[
  {inp:"topic",s:Q("Για ποιον τομέα της ζωής σου;","Which area of your life?"),ph:Q("π.χ. η δουλειά μου, ως γονιός, η υγεία μου","e.g. my work, as a parent, my health")},
  {inp:"e",s:Q("1 · ΠΕΡΙΒΑΛΛΟΝ. Πού και πότε; Τι σε περιβάλλει, με ποιους είσαι;","1 · ENVIRONMENT. Where and when? What surrounds you, who are you with?")},
  {inp:"bh",s:Q("2 · ΣΥΜΠΕΡΙΦΟΡΑ. Κάνε ένα βήμα. Τι κάνεις εκεί;","2 · BEHAVIOUR. Take a step. What do you do there?")},
  {inp:"cap",s:Q("3 · ΙΚΑΝΟΤΗΤΕΣ. Βήμα. Πώς το κάνεις; Ποιες ικανότητες χρησιμοποιείς;","3 · CAPABILITIES. Step. How do you do it? Which skills do you use?")},
  {inp:"bv",s:Q("4 · ΠΕΠΟΙΘΗΣΕΙΣ & ΑΞΙΕΣ. Βήμα. Γιατί το κάνεις; Τι είναι σημαντικό για σένα; Τι πιστεύεις;","4 · BELIEFS & VALUES. Step. Why do you do it? What matters to you? What do you believe?")},
  {inp:"id",s:Q("5 · ΤΑΥΤΟΤΗΤΑ. Βήμα. Ποιος είσαι όταν το κάνεις; «Είμαι ένας άνθρωπος που…» ή μια εικόνα: «Είμαι σαν…».","5 · IDENTITY. Step. Who are you when you do it? 'I am someone who…' or a metaphor: 'I am like…'.")},
  {inp:"pur",s:Q("6 · ΣΚΟΠΟΣ. Τελευταίο βήμα. Για ποιο μεγαλύτερο σύνολο; Σε ποιους, σε τι υπηρετείς πέρα από σένα;","6 · PURPOSE. Last step. For what larger whole? Whom or what do you serve beyond yourself?")},
  {s:v=>t(`Νιώσε αυτή την αίσθηση σκοπού: «${v.pur}». Κράτησέ τη και κατέβα αργά, ένα βήμα πίσω τη φορά. Φέρ' τη στην ταυτότητά σου… στις αξίες σου… στις ικανότητές σου… στις πράξεις σου… στο περιβάλλον σου. Πρόσεξε τι αλλάζει σε καθένα.`,`Feel this sense of purpose: "${v.pur}". Hold it and walk slowly back down, one step at a time. Bring it into your identity… your values… your skills… your actions… your environment. Notice what changes at each.`),secs:45},
  {inp:"chg",s:Q("Τι θα κάνεις διαφορετικά από αύριο;","What will you do differently from tomorrow?")},
  {s:v=>t(`Η ευθυγράμμισή σου:\n\n🌍 ${v.e}\n🏃 ${v.bh}\n🧰 ${v.cap}\n💎 ${v.bv}\n🪪 ${v.id}\n✨ ${v.pur}\n\n➡️ ${v.chg}`,`Your alignment:\n\n🌍 ${v.e}\n🏃 ${v.bh}\n🧰 ${v.cap}\n💎 ${v.bv}\n🪪 ${v.id}\n✨ ${v.pur}\n\n➡️ ${v.chg}`)}
 ]});

add({id:"belief",ic:"🧱",cat:"self",n:{el:"Αλλαγή Περιοριστικής Πεποίθησης",en:"Change a Limiting Belief"},by:"Bandler (mapping across) · Dilts",min:10,
 when:{el:"«Δεν είμαι αρκετά καλός», «Δεν είμαι για τέτοια», «Είναι αδύνατο για μένα».",en:"'I'm not good enough', 'That's not for people like me', 'It's impossible for me'."},
 intro:{el:"Ο εγκέφαλος «αρχειοθετεί» τις πεποιθήσεις με διαφορετικό τρόπο από τις αμφιβολίες: σε άλλο σημείο, μέγεθος, φως. Μεταφέρεις την παλιά πεποίθηση στη θέση της αμφιβολίας και τη νέα στη θέση της βεβαιότητας. Μετά βρίσκεις αποδείξεις για τη νέα.",en:"Your brain files beliefs differently from doubts: in a different place, size, brightness. You move the old belief to where doubt lives, and the new one to where certainty lives. Then you find evidence for the new one."},
 next:["reframer","levels"],
 steps:[
  {inp:"topic",s:Q("Ποια πεποίθηση σε περιορίζει;","Which belief limits you?"),ph:Q("π.χ. «Δεν είμαι καλός στα μαθηματικά»","e.g. 'I'm not good with numbers'")},
  R("b","Πόσο την πιστεύεις τώρα, 0 έως 10;","How much do you believe it now, 0 to 10?"),
  {inp:"newb",s:Q("Ποια νέα πεποίθηση θα σε εξυπηρετούσε; Θετική, στο παρόν, ρεαλιστική.","Which new belief would serve you? Positive, present tense, realistic."),ph:Q("π.χ. «Μαθαίνω και βελτιώνομαι με εξάσκηση»","e.g. 'I learn and improve with practice'"),chk:negChk},
  {inp:"doubt",s:Q("Σκέψου κάτι για το οποίο έχεις ΑΜΦΙΒΟΛΙΑ, μπορεί ναι, μπορεί όχι.","Think of something you DOUBT, maybe yes, maybe no."),ph:Q("π.χ. «Θα βρέξει την Πέμπτη;»","e.g. 'Will it rain on Thursday?'")},
  {inp:"dloc",s:Q("Πού «βλέπεις» αυτή την αμφιβολία; Αριστερά, δεξιά, πάνω; Μέγεθος, απόσταση, φως;","Where do you 'see' that doubt? Left, right, up? Size, distance, brightness?"),ph:Q("π.χ. μικρή, αριστερά, θολή","e.g. small, to the left, hazy")},
  {inp:"sure",s:Q("Σκέψου κάτι που ΞΕΡΕΙΣ σίγουρα ότι ισχύει.","Think of something you KNOW for sure is true."),ph:Q("π.χ. ότι αύριο θα ξημερώσει","e.g. that the sun will rise tomorrow")},
  {inp:"sloc",s:Q("Πού «βλέπεις» αυτή τη βεβαιότητα; Μέγεθος, απόσταση, φως;","Where do you 'see' that certainty? Size, distance, brightness?"),ph:Q("π.χ. μεγάλη, μπροστά, φωτεινή","e.g. big, in front, bright")},
  {s:v=>t(`Πάρε την παλιά πεποίθηση, «${v.topic}», και μετακίνησέ τη εκεί όπου ζει η αμφιβολία: ${v.dloc}. Δώσε της το ίδιο μέγεθος, φως, απόσταση. Νιώσε τη να γίνεται «ίσως».`,`Take the old belief, "${v.topic}", and move it to where doubt lives: ${v.dloc}. Give it the same size, brightness, distance. Feel it become a 'maybe'.`),secs:20},
  {s:v=>t(`Τώρα πάρε τη νέα πεποίθηση, «${v.newb}», και βάλε τη εκεί όπου ζει η βεβαιότητα: ${v.sloc}. Ίδιο μέγεθος, φως, απόσταση. Κλείδωσέ τη εκεί.`,`Now take the new belief, "${v.newb}", and put it where certainty lives: ${v.sloc}. Same size, brightness, distance. Lock it in.`),secs:20},
  {inp:"proof",multi:true,s:v=>t(`Βρες τρεις αποδείξεις από τη ζωή σου που στηρίζουν το «${v.newb}», όσο μικρές κι αν είναι.`,`Find three pieces of evidence from your life that support "${v.newb}", however small.`)},
  {rate:"a",s:v=>t(`Πόσο πιστεύεις τώρα την παλιά, «${v.topic}»;`,`How much do you believe the old one now, "${v.topic}"?`)},
  {rate:"a2",s:v=>t(`Και πόσο τη νέα, «${v.newb}»;`,`And the new one, "${v.newb}"?`)},
  FUTURE(v=>({el:`να ζήσεις με τη νέα πεποίθηση`,en:`to live by the new belief`}))
 ]});

add({id:"timeline",ic:"🕊️",cat:"memory",n:{el:"Πάνω από τη Χρονογραμμή",en:"Above the Timeline"},by:"Tad James (Time Line)",min:7,
 when:{el:"Άγχος για κάτι που έρχεται: εξετάσεις, ιατρικό ραντεβού, ταξίδι, συνέντευξη.",en:"Anxiety about something coming: exams, a medical appointment, a trip, an interview."},
 intro:{el:"Το άγχος ζει στο «πριν». Ανεβαίνεις νοερά πάνω από τη γραμμή της ζωής σου και πας λίγο <b>μετά</b> το επιτυχημένο τέλος του γεγονότος. Από εκεί, το άγχος συνήθως δεν βρίσκει πού να σταθεί.",en:"Anxiety lives in the 'before'. You float above the line of your life and go a little <b>after</b> the successful end of the event. From there, anxiety usually has nowhere to stand."},
 next:["circle","anchor"],
 steps:[
  {inp:"topic",s:Q("Ποιο μελλοντικό γεγονός σε αγχώνει;","Which future event makes you anxious?"),ph:Q("π.χ. η εξέταση της Δευτέρας","e.g. Monday's exam")},
  TOPIC_RATE_B,
  {s:Q("Φαντάσου τη ζωή σου σαν μια γραμμή: το παρελθόν από τη μία μεριά, το μέλλον από την άλλη. Πρόσεξε πού τη «βλέπεις».","Imagine your life as a line: the past on one side, the future on the other. Notice where you 'see' it."),secs:10},
  {s:Q("Ανέβα νοερά ψηλά, πάνω από τη γραμμή, τόσο ψηλά που να βλέπεις όλη σου τη ζωή από κάτω, σαν από αεροπλάνο. Ήρεμα.","Float up high, above the line, so high you can see your whole life below, like from a plane. Calmly."),secs:12},
  {s:v=>t(`Ταξίδεψε πάνω από τη γραμμή προς το μέλλον, μέχρι να βρεθείς ακριβώς πάνω από το «${v.topic}».`,`Travel above the line into the future until you're right above "${v.topic}".`),secs:10},
  {s:Q("Συνέχισε λίγο ακόμα, μέχρι δεκαπέντε λεπτά ΜΕΤΑ το επιτυχημένο τέλος του γεγονότος. Γύρνα και κοίτα προς το γεγονός. Είναι πλέον πίσω σου, στο παρελθόν.","Keep going a little further, to fifteen minutes AFTER the successful end of the event. Turn and look back toward it. It's now behind you, in the past."),secs:14},
  {s:Q("Από εδώ, πού είναι το άγχος; Ψάξ' το. Πρόσεξε πώς διαλύεται, αφού όλα έχουν ήδη πάει καλά.","From here, where is the anxiety? Look for it. Notice how it dissolves, since everything has already gone well."),secs:15},
  {inp:"learn",s:Q("Τι ξέρεις από εδώ που θα σε βοηθήσει εκείνη τη μέρα;","What do you know from here that will help you on that day?")},
  {s:Q("Τώρα ταξίδεψε πίσω πάνω από τη γραμμή μέχρι το σήμερα, κουβαλώντας αυτή την ηρεμία, και κατέβα απαλά στο παρόν. Νιώσε τα πόδια στο πάτωμα.","Now travel back above the line to today, carrying that calm, and come gently down into the present. Feel your feet on the floor."),secs:12},
  {rate:"a",s:v=>t(`Σκέψου το «${v.topic}». Πόσο άγχος υπάρχει τώρα;`,`Think about "${v.topic}". How much anxiety is there now?`)}
 ]});

add({id:"newbeh",ic:"🎞️",cat:"goals",n:{el:"Γεννήτρια Νέας Συμπεριφοράς",en:"New Behaviour Generator"},by:"John Grinder · Dilts",min:8,higher:true,
 when:{el:"Θες να μάθεις να αντιδράς διαφορετικά: να μιλάς ήρεμα, να λες «όχι», να παρουσιάζεις με άνεση.",en:"You want to learn to respond differently: speak calmly, say 'no', present with ease."},
 intro:{el:"Πρόβα στο μυαλό: βλέπεις ένα πρότυπο, μετά τον εαυτό σου απ' έξω, μετά μπαίνεις μέσα και το ζεις. Η νοητική πρόβα χρησιμοποιείται ευρέως από αθλητές και μουσικούς.",en:"Mental rehearsal: you watch a model, then yourself from outside, then step in and live it. Mental rehearsal is widely used by athletes and musicians."},
 next:["circle","modeling"],
 steps:[
  {inp:"topic",s:Q("Ποια νέα συμπεριφορά θέλεις;","Which new behaviour do you want?"),ph:Q("π.χ. να λέω ήρεμα «όχι» στον προϊστάμενο","e.g. calmly saying 'no' to my boss")},
  {inp:"model",opt:true,s:Q("Ποιος το κάνει εξαιρετικά; Πραγματικό πρόσωπο, ήρωας ταινίας, ή φανταστικός. (Προαιρετικό)","Who does this brilliantly? A real person, a film hero, or imagined. (Optional)")},
  {when:v=>!!v.model,s:v=>t(`Δες τον/την ${v.model} να το κάνει, σαν σε ταινία. Πρόσεξε τη στάση, τη φωνή, τον ρυθμό, το βλέμμα.`,`Watch ${v.model} do it, like a film. Notice posture, voice, rhythm, gaze.`),secs:20},
  {id:"out",s:Q("Τώρα βάλε ΕΣΕΝΑ στην ταινία. Δες τον εαυτό σου απ' έξω να το κάνει. Διόρθωσε ό,τι δεν σου φαίνεται σωστό, μέχρι να σου αρέσει πολύ.","Now put YOURSELF in the film. Watch yourself from outside doing it. Adjust anything that doesn't look right until you really like it."),secs:25},
  {s:Q("Μπες μέσα στην ταινία, στο σώμα σου. Κάν' το τώρα με τα δικά σου μάτια: δες, άκου, νιώσε. Πώς είναι;","Step into the film, into your body. Do it now through your own eyes: see, hear, feel. How is it?"),secs:25},
  {pick:"fit",s:Q("Ένιωσε φυσικό και άνετο;","Did it feel natural and comfortable?"),opts:()=>[["yes",t("Ναι","Yes")],["no",t("Όχι ακόμα","Not yet")]]},
  {when:v=>v.fit==="no",inp:"fix",s:Q("Τι θέλει διόρθωση; Ο τόνος; Η στάση; Μια λέξη;","What needs adjusting? Tone? Posture? A word?"),again:{if:v=>v.fit==="no",to:"out",max:2,s:Q("Ξανά απ' έξω, με τη διόρθωση.","Again from the outside, with the adjustment.")}},
  {inp:"cue",s:Q("Πότε θα το χρειαστείς; Τι θα δεις ή θα ακούσεις ακριβώς πριν; Αυτό γίνεται η σκανδάλη σου.","When will you need it? What will you see or hear just before? That becomes your trigger.")},
  {s:v=>t(`Φαντάσου τη σκανδάλη, «${v.cue}», και άφησε τη νέα ταινία να παίξει αυτόματα. Τρεις φορές.`,`Imagine the trigger, "${v.cue}", and let the new film play automatically. Three times.`),secs:20},
  {rate:"a",s:Q("Πόσο σίγουρος νιώθεις ότι θα το κάνεις;","How confident do you feel you'll do it?")}
 ]});

add({id:"modeling",ic:"🔬",cat:"goals",n:{el:"Μοντελοποίηση Αριστείας",en:"Modelling Excellence"},by:"Bandler & Grinder · Dilts",min:10,higher:true,
 when:{el:"Κάποιος κάνει κάτι εξαιρετικά και θες να το μάθεις: πωλήσεις, ηρεμία σε κρίση, γράψιμο, αθλητισμός.",en:"Someone does something brilliantly and you want to learn it: sales, calm in a crisis, writing, sport."},
 intro:{el:"Η καρδιά του NLP: «Αν κάποιος μπορεί, μπορεί να μαθευτεί». Βρίσκεις τις <b>πεποιθήσεις</b>, τη <b>στρατηγική</b> (σειρά βημάτων), το <b>σώμα</b> και την <b>εστίαση</b> του προτύπου, και τα δοκιμάζεις.",en:"The heart of NLP: 'If someone can do it, it can be learned.' You find the model's <b>beliefs</b>, <b>strategy</b> (sequence of steps), <b>body</b> and <b>focus</b>, and try them on."},
 next:["newbeh"],
 steps:[
  {inp:"topic",s:Q("Ποια ικανότητα θέλεις να «αντιγράψεις»;","Which skill do you want to model?")},
  {inp:"model",s:Q("Ποιος την έχει; Ιδανικά κάποιος που μπορείς να παρατηρήσεις ή να ρωτήσεις.","Who has it? Ideally someone you can watch or ask.")},
  {inp:"mb",s:v=>t(`ΠΕΠΟΙΘΗΣΕΙΣ: Τι πιστεύει ο/η ${v.model} για τον εαυτό του και γι' αυτό που κάνει; (Ρώτα: «Τι πιστεύεις που σε βοηθάει;»)`,`BELIEFS: What does ${v.model} believe about themselves and what they do? (Ask: 'What do you believe that helps you?')`)},
  {inp:"ms",multi:true,s:Q("ΣΤΡΑΤΗΓΙΚΗ: Τι κάνει πρώτα, μετά, στο τέλος; Τι βλέπει ή λέει στον εαυτό του; Πώς ξέρει ότι τελείωσε;","STRATEGY: What do they do first, next, last? What do they picture or say to themselves? How do they know they're done?"),ph:Q("1) … 2) … 3) …","1) … 2) … 3) …")},
  {inp:"mp",s:Q("ΣΩΜΑ: στάση, ανάσα, ρυθμός, βλέμμα, φωνή.","BODY: posture, breath, pace, gaze, voice.")},
  {inp:"mf",s:Q("ΕΣΤΙΑΣΗ: σε τι δίνει προσοχή; Τι αγνοεί;","FOCUS: what do they pay attention to? What do they ignore?")},
  {inp:"key",s:Q("Ποια είναι «η διαφορά που κάνει τη διαφορά»; Αν του αφαιρούσες ένα στοιχείο, ποιο θα χαλούσε την επίδοση;","What's 'the difference that makes the difference'? If you removed one element, which would break the performance?")},
  {s:v=>t(`Δοκίμασέ το τώρα: πάρε τη στάση (${v.mp}), σκέψου «${v.mb}», δώσε προσοχή σε «${v.mf}» και κάνε τα βήματα με τη σειρά, σε μια μικρή άσκηση ή στη φαντασία σου.`,`Try it now: take the posture (${v.mp}), think "${v.mb}", focus on "${v.mf}" and run the steps in order, in a small exercise or in your imagination.`),secs:30},
  {inp:"plan",s:Q("Πότε θα εξασκηθείς; Μικρές, συχνές δόσεις δουλεύουν καλύτερα.","When will you practise? Small, frequent doses work best.")},
  {rate:"a",s:Q("Πόσο σίγουρος νιώθεις ότι μπορείς να το μάθεις;","How confident do you feel you can learn it?")}
 ]});

add({id:"collapse",ic:"💥",cat:"state",n:{el:"Κατάρρευση Αγκυρών",en:"Collapsing Anchors"},by:"Bandler & Grinder",min:10,
 when:{el:"Ένα αρνητικό συναίσθημα που «κολλάει» σε μια κατάσταση: αμηχανία, θυμός, άγχος σε κάτι συγκεκριμένο.",en:"A negative feeling that gets stuck to a situation: awkwardness, anger, anxiety about something specific."},
 intro:{el:"Φτιάχνεις μια ΔΥΝΑΤΗ θετική άγκυρα στο ένα γόνατο και μια ελαφριά αρνητική στο άλλο. Όταν τις «πυροδοτείς» μαζί, ο εγκέφαλος δεν μπορεί να κρατήσει και τις δύο, και η θετική υπερισχύει.",en:"You set a STRONG positive anchor on one knee and a mild negative one on the other. When you fire them together, the brain can't hold both, and the positive one wins."},
 caution:{el:"Η θετική άγκυρα πρέπει να είναι πιο δυνατή από την αρνητική. Μην ανεβάσεις την αρνητική πάνω από 4/10.",en:"The positive anchor must be stronger than the negative. Don't let the negative go above 4/10."},
 next:["anchor","swish"],
 steps:[
  {inp:"topic",s:Q("Ποια αρνητική κατάσταση θέλεις να εξουδετερώσεις;","Which negative state do you want to neutralise?"),ph:Q("π.χ. αμηχανία όταν μιλάω σε κόσμο","e.g. awkwardness when speaking to groups")},
  TOPIC_RATE_B,
  {inp:"res",s:Q("Ποια θετική κατάσταση είναι το αντίδοτο;","Which positive state is the antidote?"),ph:Q("π.χ. ασφάλεια και χιούμορ","e.g. safety and humour")},
  {kind:"anchor",min:3,key:"posR",label:()=>t("Δεξί γόνατο","Right knee"),s:v=>t(`Θυμήσου έντονα στιγμές με «${v.res}». Στην κορυφή, πάτα τον κύκλο και άγγιξε ταυτόχρονα το ΔΕΞΙ σου γόνατο. Τρεις γύροι, με διαφορετικές αναμνήσεις αν μπορείς. Πρέπει να είναι δυνατή.`,`Vividly recall moments of "${v.res}". At the peak, press the circle and touch your RIGHT knee at the same time. Three rounds, with different memories if you can. It must be strong.`)},
  BREAK(),
  {s:v=>t(`Τώρα θυμήσου ελαφρά το «${v.topic}», μόνο μέχρι 4 στα 10. Άγγιξε το ΑΡΙΣΤΕΡΟ γόνατο για δύο-τρία δευτερόλεπτα και άφησε.`,`Now lightly recall "${v.topic}", only up to 4 out of 10. Touch your LEFT knee for two or three seconds and let go.`),secs:10},
  BREAK(),
  {s:Q("Κατάρρευση: άγγιξε ΤΑΥΤΟΧΡΟΝΑ και τα δύο γόνατα. Κράτα, όσο νιώθεις ανάμειξη, σύγχυση ή ένα κύμα. Πρώτα άφησε το αριστερό. Μετά από πέντε δευτερόλεπτα, άφησε το δεξί.","Collapse: touch BOTH knees at the same time. Hold while you feel mixing, confusion or a wave. Release the left first. After five seconds, release the right."),secs:25},
  BREAK(),
  {s:Q("Δοκιμή: άγγιξε μόνο το αριστερό γόνατο και σκέψου την κατάσταση. Τι συμβαίνει;","Test: touch only the left knee and think of the situation. What happens?"),secs:8},
  {rate:"a",s:v=>t(`Πόσο έντονο είναι τώρα το «${v.topic}»;`,`How strong is "${v.topic}" now?`)},
  FUTURE(v=>({el:`να βρεθείς σε αυτή την κατάσταση`,en:`to be in that situation`}))
 ]});

/* daily rituals */
add({id:"morning",ic:"🌅",cat:"daily",n:{el:"Πρωινό Ν.Λ.Π. 4′",en:"Morning NLP 4′"},by:"",min:4,higher:true,
 intro:{el:"Τέσσερα λεπτά για να ξεκινήσεις τη μέρα στην κατάσταση που θέλεις: σώμα, ανάσα, άγκυρα, πρόθεση, πρόβα.",en:"Four minutes to start your day in the state you want: body, breath, anchor, intention, rehearsal."},
 steps:[
  {s:Q("Καλημέρα. Στάσου όρθιος, τέντωσε τα χέρια ψηλά, πάρε τη στάση του ανθρώπου που θέλεις να είσαι σήμερα.","Good morning. Stand, stretch your arms up, take the posture of the person you want to be today."),secs:10},
  {kind:"breath",secs:30,s:Q("Τρεις αργές ανάσες: εισπνοή 4, εκπνοή 6.","A few slow breaths: in for 4, out for 6.")},
  {inp:"want",s:Q("Πώς θέλεις να νιώθεις σήμερα; Μία λέξη.","How do you want to feel today? One word."),ph:Q("π.χ. ήρεμος, εστιασμένος","e.g. calm, focused")},
  {s:v=>{const A=LS.get("nlp_anchors",[]);return A.length?t(`Ενεργοποίησε την άγκυρά σου «${A[0].name}» (${A[0].trig}) και άφησε το συναίσθημα να γεμίσει το σώμα, με προσθήκη: ${v.want}.`,`Fire your anchor "${A[0].name}" (${A[0].trig}) and let the feeling fill your body, adding: ${v.want}.`):t(`Θυμήσου μια στιγμή που ένιωσες ${v.want}. Μπες μέσα της για λίγο.`,`Remember a time you felt ${v.want}. Step into it for a moment.`)},secs:15},
  {inp:"goal",s:Q("Ποιο είναι το ΕΝΑ πράγμα που, αν το κάνεις σήμερα, η μέρα θα αξίζει;","What's the ONE thing that, if you do it today, makes the day worth it?"),chk:negChk},
  {s:v=>t(`Δες τον εαυτό σου απόψε, έχοντας κάνει «${v.goal}». Πώς νιώθεις; Τώρα δες πότε και πώς θα το κάνεις μέσα στη μέρα.`,`See yourself tonight, having done "${v.goal}". How do you feel? Now see when and how you'll do it during the day.`),secs:15},
  {rate:"a",s:Q("Πόση ενέργεια νιώθεις τώρα;","How much energy do you feel now?")}
 ]});
add({id:"evening",ic:"🌙",cat:"daily",n:{el:"Βραδινό Ν.Λ.Π. 4′",en:"Evening NLP 4′"},by:"",min:4,higher:true,
 intro:{el:"Κλείσε τη μέρα: τρεις επιτυχίες, μία αναπλαισίωση, μία ευγνωμοσύνη. Ο εγκέφαλος ενισχύει ό,τι επαναλαμβάνεις πριν τον ύπνο.",en:"Close the day: three wins, one reframe, one thank-you. Your brain reinforces what you repeat before sleep."},
 steps:[
  {inp:"wins",multi:true,s:Q("Τρία πράγματα που πήγαν καλά σήμερα, όσο μικρά κι αν είναι, και τι ρόλο έπαιξες εσύ.","Three things that went well today, however small, and what part you played."),ph:Q("1) … 2) … 3) …","1) … 2) … 3) …")},
  {inp:"bad",opt:true,s:Q("Κάτι που σε δυσκόλεψε; (Προαιρετικό)","Something that was hard? (Optional)")},
  {when:v=>!!v.bad,inp:"lesson",s:v=>t(`Αναπλαισίωση: τι ΑΛΛΟ θα μπορούσε να σημαίνει το «${v.bad}»; Τι μου έμαθε; Πού θα μπορούσε να μου φανεί χρήσιμο;`,`Reframe: what ELSE could "${v.bad}" mean? What did it teach me? Where could it be useful?`)},
  {inp:"thanks",s:Q("Για ποιον ή τι νιώθεις ευγνωμοσύνη σήμερα;","Who or what are you grateful for today?")},
  {s:v=>t(`Κλείσε τα μάτια. Ξαναδές για λίγο τις στιγμές: ${v.wins}. Άφησε την ευγνωμοσύνη να ζεστάνει το στήθος. Καληνύχτα.`,`Close your eyes. Briefly replay the moments: ${v.wins}. Let gratitude warm your chest. Good night.`),secs:20},
  {rate:"a",s:Q("Πώς θα βαθμολογούσες τη μέρα σου;","How would you rate your day?")}
 ]});

/* helpers used by techniques */
function trigName(k){return({tm:t("αντίχειρας με μέσο, αριστερό χέρι","thumb to middle finger, left hand"),kn:t("πίεση στην άρθρωση του δείκτη","press on the index knuckle"),wr:t("σφίξιμο του καρπού","squeeze of the wrist"),ea:t("τράβηγμα του λοβού του αυτιού","pull of the earlobe")})[k]||k||""}
function styleName(k){return({mouse:t("ποντικάκι καρτούν","a cartoon mouse"),slow:t("πολύ αργή κασέτα","a very slow tape"),opera:t("τραγουδιστή όπερα","opera singing"),whisper:t("ψίθυρος από μακριά","a far-away whisper")})[k]||""}
function saveAnchor(o){const A=LS.get("nlp_anchors",[]);A.unshift(Object.assign({id:Date.now().toString(36),d:Date.now(),uses:0,last:Date.now()},o));LS.set("nlp_anchors",A.slice(0,50))}

/* what-do-you-want chooser */
const NEEDS=[
 {ic:"😰",n:{el:"Αγχώνομαι για κάτι που έρχεται",en:"Anxious about something coming"},go:["timeline","circle","state"]},
 {ic:"⚡",n:{el:"Θέλω να αλλάξω διάθεση ΤΩΡΑ",en:"I want to change my mood NOW"},go:["state","anchor"]},
 {ic:"💪",n:{el:"Αυτοπεποίθηση κατά παραγγελία",en:"Confidence on demand"},go:["anchor","circle","newbeh"]},
 {ic:"🕳️",n:{el:"Μια ανάμνηση με βαραίνει",en:"A memory weighs on me"},go:["submod","phobia"]},
 {ic:"😨",n:{el:"Έχω μια φοβία",en:"I have a phobia"},go:["phobia","collapse"]},
 {ic:"🚬",n:{el:"Θέλω να κόψω μια συνήθεια",en:"I want to break a habit"},go:["swish","reframe6"]},
 {ic:"🗣️",n:{el:"Η φωνή μέσα μου με κατακρίνει",en:"My inner voice criticises me"},go:["voice","mirror"]},
 {ic:"🧱",n:{el:"«Δεν είμαι αρκετά…»",en:"'I'm not enough…'"},go:["belief","reframer","levels"]},
 {ic:"🤝",n:{el:"Σύγκρουση με κάποιον",en:"Conflict with someone"},go:["positions","mirror"]},
 {ic:"⚖️",n:{el:"Μέρος μου θέλει, μέρος μου όχι",en:"Part of me wants, part doesn't"},go:["squash","reframe6"]},
 {ic:"🎯",n:{el:"Θέλω να πετύχω έναν στόχο",en:"I want to reach a goal"},go:["outcome","disney"]},
 {ic:"🧭",n:{el:"Νιώθω χαμένος / χωρίς νόημα",en:"I feel lost / no meaning"},go:["levels","outcome"]},
 {ic:"🎓",n:{el:"Θέλω να μάθω κάτι που κάνει άλλος",en:"I want to learn what someone else does"},go:["modeling","newbeh"]},
 {ic:"💬",n:{el:"Θέλω να δω αλλιώς ένα πρόβλημα",en:"I want to see a problem differently"},go:["reframer","mirror"]}
];

/* extra techniques (from research) */
add({id:"spin",ic:"🌀",cat:"quick",n:{el:"Γύρισε το Συναίσθημα",en:"Spin the Feeling"},by:"Richard Bandler",min:4,
 when:{el:"Ένα δυσάρεστο σωματικό συναίσθημα τώρα: σφίξιμο, κόμπος, ανησυχία στο στομάχι.",en:"An unpleasant body feeling right now: tightness, a knot, a churning stomach."},
 intro:{el:"Τα συναισθήματα «κινούνται» στο σώμα. Αν βρεις προς τα πού γυρίζουν και τα γυρίσεις ανάποδα, συχνά χαλαρώνουν.",en:"Feelings 'move' in the body. If you find which way they spin and reverse it, they often ease."},
 next:["state","anchor"],
 steps:[
  {inp:"topic",s:Q("Ποιο συναίσθημα νιώθεις τώρα;","What feeling do you have right now?"),ph:Q("π.χ. κόμπος στο στομάχι","e.g. a knot in my stomach")},
  TOPIC_RATE_B,
  {s:Q("Πού ξεκινά στο σώμα; Προς τα πού κινείται; Αν γύριζε σαν τροχός, προς ποια μεριά θα γύριζε;","Where does it start in your body? Which way does it move? If it spun like a wheel, which way would it turn?"),secs:15},
  {s:Q("Τράβηξέ το νοερά λίγο έξω από το σώμα, μπροστά σου, και γύρισέ το ΑΝΑΠΟΔΑ. Πιο αργά στην αρχή, μετά πιο γρήγορα.","Pull it slightly out of your body in front of you, and spin it the OPPOSITE way. Slowly at first, then faster."),secs:15},
  {s:Q("Δώσε του ένα χρώμα που σε ηρεμεί, και άφησέ το να γυρίζει ανάποδα με αυτό το χρώμα. Ξανάβαλέ το μέσα σου, γυρίζοντας έτσι.","Give it a colour that calms you, and let it spin backwards in that colour. Put it back inside, still spinning that way."),secs:20},
  {rate:"a",s:Q("Πόσο έντονο είναι τώρα;","How intense is it now?")}
 ]});
add({id:"godiva",ic:"🍫",cat:"habit",n:{el:"Κίνητρο Godiva",en:"Godiva Motivation"},by:"Richard Bandler",min:6,higher:true,
 when:{el:"Αναβολή: μια δουλειά που πρέπει να γίνει αλλά δεν έχεις καμία όρεξη.",en:"Procrastination: a task that needs doing but you have zero desire."},
 intro:{el:"Δανείζεσαι την «όρεξη» από κάτι που λατρεύεις και τη μεταφέρεις στη δουλειά που αναβάλλεις, με ένα γρήγορο οπτικό τρικ.",en:"You borrow the 'craving' from something you love and transfer it to the task you're putting off, with a quick visual trick."},
 next:["outcome","swish"],
 steps:[
  {inp:"topic",s:Q("Ποια δουλειά αναβάλλεις;","Which task are you putting off?"),ph:Q("π.χ. η φορολογική δήλωση","e.g. my tax return")},
  R("b","Πόση όρεξη έχεις τώρα να την κάνεις, 0 έως 10;","How much do you feel like doing it now, 0 to 10?"),
  {inp:"love",s:Q("Τι λατρεύεις τόσο που σχεδόν δεν αντιστέκεσαι; Ένα φαγητό, μια δραστηριότητα.","What do you love so much you can hardly resist? A food, an activity."),ph:Q("π.χ. μια σοκολάτα, το ψάρεμα","e.g. a chocolate, fishing")},
  {s:v=>t(`Δες το «${v.love}» μπροστά σου: μεγάλο, φωτεινό, κοντά. Νιώσε την όρεξη να ανεβαίνει. Πρόσεξε πού είναι η εικόνα και πώς είναι.`,`See "${v.love}" in front of you: big, bright, close. Feel the desire rise. Notice where the picture is and how it looks.`),secs:12},
  {s:v=>t(`Τώρα βάλε την εικόνα της δουλειάς, «${v.topic}», ΠΙΣΩ από το «${v.love}». Άνοιξε μια τρύπα στο «${v.love}», και μέσα από αυτήν δες τη δουλειά, που παίρνει την ίδια λάμψη και την ίδια όρεξη. Κλείσε την τρύπα πίσω της.`,`Now place the image of the task, "${v.topic}", BEHIND "${v.love}". Open a hole in "${v.love}", and through it see the task, taking on the same glow and the same desire. Seal the hole behind it.`),secs:15},
  {s:Q("Κάν' το πέντε φορές, όλο και πιο γρήγορα: η αγαπημένη εικόνα, η τρύπα, η δουλειά να λάμπει, σφράγισμα. Μετά άδειασε την οθόνη.","Do it five times, faster each time: the loved image, the hole, the task glowing, seal. Then blank the screen."),secs:20},
  {rate:"a",s:v=>t(`Σκέψου το «${v.topic}». Πόση όρεξη έχεις τώρα;`,`Think of "${v.topic}". How much do you feel like it now?`)},
  {inp:"first",s:Q("Ποιο είναι το πρώτο 2λεπτο βήμα; Κάν' το αμέσως μόλις κλείσεις την εφαρμογή.","What's the first 2-minute step? Do it as soon as you close the app.")}
 ]});
add({id:"core",ic:"💠",cat:"self",n:{el:"Πυρηνική Μεταμόρφωση",en:"Core Transformation"},by:"Connirae Andreas",min:15,
 when:{el:"Ένα συναίσθημα ή μια συμπεριφορά που σε δυσκολεύει χρόνια: ζήλια, θυμός, ανάγκη για έλεγχο, αυτοκριτική.",en:"A feeling or behaviour that has troubled you for years: jealousy, anger, need for control, self-criticism."},
 intro:{el:"Μια από τις πιο απαλές τεχνικές του NLP. Ρωτάς ένα «κομμάτι» σου τι θέλει, και μετά «τι θέλεις ακόμα πιο βαθιά;», μέχρι να φτάσεις σε μια <b>πυρηνική κατάσταση</b>: γαλήνη, αγάπη, ύπαρξη, ενότητα. Μετά αφήνεις αυτή την κατάσταση να μεταμορφώσει τα πάντα από μέσα.",en:"One of NLP's gentlest techniques. You ask a 'part' of you what it wants, then 'what do you want even more deeply?', until you reach a <b>core state</b>: peace, love, being, oneness. Then you let that state transform everything from within."},
 caution:{el:"Αν το κομμάτι σχετίζεται με κακοποίηση ή τραύμα, κάν' το με επαγγελματία.",en:"If the part is linked to abuse or trauma, do this with a professional."},
 next:["squash","levels"],
 steps:[
  {inp:"topic",s:Q("Ποιο συναίσθημα ή συμπεριφορά θέλεις να δουλέψεις;","Which feeling or behaviour do you want to work with?")},
  TOPIC_RATE_B,
  {s:v=>t(`Θυμήσου μια συγκεκριμένη στιγμή με «${v.topic}». Πού το νιώθεις στο σώμα; Καλωσόρισε αυτό το κομμάτι σου, με περιέργεια, χωρίς να το κρίνεις.`,`Recall a specific moment of "${v.topic}". Where do you feel it in your body? Welcome this part of you, with curiosity, without judging it.`),secs:20},
  {inp:"w1",s:Q("Ρώτα το κομμάτι: «Τι θέλεις;» Γράψε την πρώτη απάντηση που έρχεται.","Ask the part: 'What do you want?' Write the first answer that comes.")},
  {inp:"w2",s:v=>t(`Ρώτα: «Αν είχες πλήρως το «${v.w1}», τι θα ήθελες μέσα από αυτό, που είναι ακόμα πιο σημαντικό;»`,`Ask: 'If you fully had "${v.w1}", what would you want through having it that's even more important?'`)},
  {inp:"w3",s:v=>t(`Και αν είχες πλήρως το «${v.w2}», τι θα ήθελες ακόμα πιο βαθιά;`,`And if you fully had "${v.w2}", what would you want even more deeply?`)},
  {inp:"w4",opt:true,s:v=>t(`Ακόμα πιο βαθιά από το «${v.w3}»; (Αν νιώθεις ότι έφτασες σε κάτι σαν γαλήνη, αγάπη, «απλώς είμαι», γράψ' το αυτό.)`,`Even deeper than "${v.w3}"? (If you've reached something like peace, love, 'just being', write that.)`)},
  {inp:"cs",s:Q("Ποια είναι η πυρηνική κατάσταση; Μία λέξη.","What is the core state? One word."),ph:Q("π.χ. γαλήνη, αγάπη, ενότητα","e.g. peace, love, oneness")},
  {s:v=>t(`Νιώσε το «${v.cs}» πλήρως, σαν να είναι ήδη ο τρόπος που υπάρχεις. Άφησέ το να απλωθεί σε όλο το σώμα.`,`Feel "${v.cs}" fully, as if it's already your way of being. Let it spread through your whole body.`),secs:25},
  {s:v=>t(`Τώρα, ξεκινώντας από το «${v.cs}» ως τρόπο ύπαρξης: πώς αλλάζει αυτό το ${v.w3}… το ${v.w2}… το ${v.w1}… και τελικά τη στιγμή με «${v.topic}»; Άφησε το «${v.cs}» να τα μεταμορφώσει, χωρίς προσπάθεια.`,`Now, starting from "${v.cs}" as a way of being: how does it change ${v.w3}… ${v.w2}… ${v.w1}… and finally the moment of "${v.topic}"? Let "${v.cs}" transform them, effortlessly.`),secs:35},
  {s:v=>t(`Ταξίδεψε απαλά πίσω στον χρόνο, κουβαλώντας το «${v.cs}», και άφησέ το να χρωματίσει παλιές στιγμές. Μετά έλα στο τώρα, και προχώρα στο μέλλον, με το «${v.cs}» ήδη εκεί.`,`Travel gently back in time, carrying "${v.cs}", and let it colour earlier moments. Then come to now, and on into the future, with "${v.cs}" already there.`),secs:30},
  {rate:"a",s:v=>t(`Σκέψου το «${v.topic}». Πόσο έντονο είναι τώρα;`,`Think of "${v.topic}". How intense is it now?`)}
 ]});
NEEDS.splice(1,0,{ic:"🌀",n:{el:"Ένα άσχημο συναίσθημα στο σώμα",en:"A bad feeling in my body"},go:["spin","state"]},{ic:"🍫",n:{el:"Αναβάλλω κάτι",en:"I'm procrastinating"},go:["godiva","outcome"]},{ic:"💠",n:{el:"Ένα παλιό μοτίβο χρόνων",en:"An old pattern of years"},go:["core","reframe6"]});

/* evidence cards: [level 1..3, closest researched method] */
const EV={state:[3,{el:"Αργή αναπνοή με μεγάλη εκπνοή, στάση σώματος",en:"Slow breathing with a long exhale, posture"}],spin:[1,{el:"Ενσυνείδητη παρατήρηση σωματικών αισθήσεων",en:"Mindful noticing of body sensations"}],
 anchor:[2,{el:"Ρουτίνες προετοιμασίας αθλητών, εξαρτημένη μάθηση",en:"Athletes' pre-performance routines, conditioning"}],circle:[2,{el:"Νοητική πρόβα",en:"Mental rehearsal"}],collapse:[1,{el:"Αντεξάρτηση (counter-conditioning)",en:"Counter-conditioning"}],
 swish:[2,{el:"Νοητική πρόβα, εικόνα του «μελλοντικού εαυτού»",en:"Mental rehearsal, 'future self' imagery"}],godiva:[1,{el:"Νοερή απεικόνιση ανταμοιβής",en:"Reward imagery"}],reframe6:[2,{el:"Γνωστική επαναξιολόγηση",en:"Cognitive reappraisal"}],
 submod:[2,{el:"Αυτο-αποστασιοποίηση, επανεγγραφή εικόνων",en:"Self-distancing, imagery rescripting"}],phobia:[2,{el:"Τεχνική Rewind (κλινικές μελέτες για PTSD, με θεραπευτή) και επανεγγραφή εικόνων",en:"Rewind technique (clinical trials for PTSD, therapist-led) and imagery rescripting"}],timeline:[1,{el:"Καθοδηγούμενη φαντασία",en:"Guided imagery"}],
 voice:[3,{el:"Γνωστική αποστασιοποίηση (ACT)",en:"Cognitive defusion (ACT)"}],belief:[2,{el:"Γνωστική αναδόμηση (CBT)",en:"Cognitive restructuring (CBT)"}],squash:[1,{el:"Εργασία με κομμάτια, αυτοσυμπόνια",en:"Parts work, self-compassion"}],core:[1,{el:"Θεραπεία εστιασμένη στη συμπόνια",en:"Compassion-focused approaches"}],levels:[2,{el:"Αποσαφήνιση αξιών (ACT)",en:"Values clarification (ACT)"}],
 positions:[3,{el:"Λήψη οπτικής, αυτο-αποστασιοποίηση (Kross)",en:"Perspective-taking, self-distancing (Kross)"}],disney:[2,{el:"Νοητική αντιπαραβολή, δομημένη επίλυση προβλημάτων",en:"Mental contrasting, structured problem-solving"}],
 outcome:[3,{el:"WOOP (Oettingen) και προθέσεις υλοποίησης «Αν… τότε…» (Gollwitzer)",en:"WOOP (Oettingen) and 'If… then…' implementation intentions (Gollwitzer)"}],newbeh:[3,{el:"Νοητική πρόβα (μετα-αναλύσεις)",en:"Mental practice (meta-analyses)"}],modeling:[3,{el:"Μάθηση μέσω παρατήρησης (Bandura)",en:"Observational learning (Bandura)"}],
 morning:[2,{el:"Πρωινό check-in, πρόθεση ημέρας",en:"Morning check-in, daily intention"}],evening:[3,{el:"«Τρία καλά πράγματα», ευγνωμοσύνη",en:"'Three good things', gratitude"}]};
function evCard(id){const e=EV[id];if(!e)return"";const lv=[t("Περιορισμένη","Limited"),t("Ενθαρρυντική","Promising"),t("Καλή","Good")][e[0]-1];
 return`<details class="tip" style="margin-top:8px"><summary>🔬 ${t("Τεκμηρίωση","Evidence")}: ${"●".repeat(e[0])}${"○".repeat(3-e[0])} ${lv}</summary><p style="font-size:14px;margin:6px 0 0">${t("Προέλευση: NLP. Η ίδια η τεχνική έχει λίγες μελέτες. Η πιο κοντινή ερευνημένη μέθοδος","Origin: NLP. The technique itself has few studies. Closest researched method")}: <b>${esc(tx(e[1]))}</b>. ${t("Η βαθμολογία αφορά τη συγγενή μέθοδο. Πολλοί τη βρίσκουν χρήσιμη· δεν είναι θεραπεία για καμία πάθηση.","The rating refers to the related method. Many people find it helpful; it is not a treatment for any condition.")}</p></details>`}
