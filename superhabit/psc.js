/* Superintendent's Habit — PSC readiness walk-round. Original text, Barbaris Maritime.
   What port state officers most often check first on a bulk carrier. [code,key,EN,EL,[checks]] */
const PSC=[
{a:"P1",ic:"📁",en:"Documents on arrival",el:"Έγγραφα στην άφιξη",i:[
["PSC-01",1,"All statutory and class certificates valid, originals on board, annual endorsements signed.","Όλα τα certificates σε ισχύ, πρωτότυπα, annual endorsements υπογεγραμμένα.",["Certificate list vs expiry","Endorsement windows"]],
["PSC-02",1,"Crew certificates, endorsements and medical certificates valid for every person on the crew list.","CoC, endorsements, medicals σε ισχύ για όλους.",["Check each rank","Medical expiry"]],
["PSC-03",1,"Hours of rest records match the log book and cargo/port activity.","Hours of rest ταιριάζουν με logbook και λιμάνι.",["Last 2 port calls"]],
["PSC-04",0,"Oil, garbage and ballast record books complete and consistent with receipts.","ORB, GRB, BWRB πλήρη και ταιριάζουν με receipts.",["Last entries signed"]],
["PSC-05",0,"Crew agreements, wage accounts and complaint procedure in order.","SEA, wage accounts, διαδικασία παραπόνων εντάξει.",["Random check"]],
["PSC-06",0,"Previous PSC deficiencies closed with evidence on board.","Παλιά PSC deficiencies κλεισμένα με αποδείξεις.",["Close-out file"]]]},
{a:"P2",ic:"🛟",en:"Life-saving & fire",el:"Σωστικά & πυρόσβεση",i:[
["PSC-07",1,"Lifeboat engine starts, release gear reset correctly, falls in date.","Lifeboat engine ξεκινά, release gear σωστό, falls σε ισχύ.",["Start engine","Hook indicator"]],
["PSC-08",1,"Emergency fire pump delivers two jets at good pressure within the drill.","Emergency fire pump δίνει πίεση στο drill.",["Start and hold pressure"]],
["PSC-09",1,"Fire and abandon ship drill carried out properly; crew know their duties.","Fire & abandon drill σωστό, το πλήρωμα ξέρει τα καθήκοντα.",["Muster list","Crew in correct PPE"]],
["PSC-10",1,"Fire doors close and latch, fire dampers close, quick-closing valves work.","Fire doors κλείνουν, dampers κλείνουν, quick closing valves λειτουργούν.",["Test a sample"]],
["PSC-11",0,"Breathing apparatus and firefighter outfits complete and charged.","SCBA & fireman's outfits πλήρη, γεμάτα.",["Cylinder pressure"]],
["PSC-12",0,"Liferafts, hydrostatic releases, lifebuoys, EPIRB and SART in date.","Liferafts, HRU, lifebuoys, EPIRB, SART σε ισχύ.",["Labels"]],
["PSC-13",0,"Fire detection panel free of faults, no isolated zones.","Fire panel χωρίς faults/isolated zones.",["Panel"]]]},
{a:"P3",ic:"🧭",en:"Bridge & radio",el:"Γέφυρα & ασύρματος",i:[
["PSC-14",1,"Charts/ENC and publications corrected for the intended voyage.","Charts/ENC και publications διορθωμένα για το ταξίδι.",["Latest updates"]],
["PSC-15",1,"Passage plan berth to berth, approved by the Master.","Passage plan berth to berth, εγκεκριμένο.",["Signatures"]],
["PSC-16",0,"Navigation lights, BNWAS, echo sounder and radars working.","Nav lights, BNWAS, echo sounder, radars λειτουργούν.",["Test"]],
["PSC-17",0,"Radio equipment tested, log kept, reserve batteries OK.","GMDSS tested, log, reserve batteries OK.",["Radio log"]],
["PSC-18",0,"AIS data correct.","AIS data σωστά.",["Draft, destination"]]]},
{a:"P4",ic:"⚙️",en:"Engine room & pollution",el:"Μηχανοστάσιο & ρύπανση",i:[
["PSC-19",1,"Oily water separator and 15 ppm alarm work; no bypass or flexible hoses to overboard.","OWS & 15ppm δουλεύουν, κανένα bypass/flexible προς overboard.",["Test","Look for hoses"]],
["PSC-20",1,"Emergency generator starts and takes load; emergency lighting works.","Emergency generator ξεκινά και παίρνει φορτίο, emergency lights.",["Blackout test"]],
["PSC-21",1,"No oil leaks, oily bilges or oil-soaked insulation; hot surfaces insulated.","Χωρίς διαρροές, λαδωμένες σεντίνες, μουσκεμένη μόνωση.",["Walk all flats"]],
["PSC-22",0,"Fuel sulphur compliance: changeover records, bunker delivery notes and samples.","Θείο καυσίμου: changeover, BDN, δείγματα.",["BDN file"]],
["PSC-23",0,"Sewage plant and incinerator operational.","Sewage plant και incinerator σε λειτουργία.",["Run"]]]},
{a:"P5",ic:"⚓",en:"Deck, hull & living",el:"Deck, hull & ενδιαίτηση",i:[
["PSC-24",1,"Weathertight closures, air pipe heads and vents in good condition and closing.","Weathertight closures, air pipe heads, vents κλείνουν.",["Sample check"]],
["PSC-25",1,"Hatch covers watertight; cleats and seals in good condition.","Hatch covers στεγανά, cleats & seals καλά.",["Visual"]],
["PSC-26",0,"Gangway and pilot ladder safe and correctly rigged.","Gangway & pilot ladder ασφαλή και σωστά.",["Net, lifebuoy"]],
["PSC-27",0,"Load line marks and draft marks clear.","Load line & draft marks καθαρά.",["From quay"]],
["PSC-28",0,"Galley, provisions, fridge rooms and drinking water hygienic.","Galley, τρόφιμα, ψυγεία, νερό υγιεινά.",["Temperatures","Water tests"]],
["PSC-29",0,"Accommodation clean, lighting and heating/air-conditioning working.","Ενδιαίτηση καθαρή, φωτισμός, κλιματισμός.",["Cabins"]],
["PSC-30",0,"Security: gangway watch, restricted areas, security level known.","Security: gangway watch, restricted areas, γνώση επιπέδου.",["Visitor log"]]]}
];
