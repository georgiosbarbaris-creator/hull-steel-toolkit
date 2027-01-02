/* ===== Overland’s Habit · σχήμα Land Cruiser 120 για το κλισιόμετρο =====
   Κοινό για το κλισιόμετρο της εφαρμογής και για το calc/tilt. Έδαφος στο y=40.
   Πλάγια 1 μονάδα = 28 mm (μεταξόνιο 2790), πίσω όψη 1 μονάδα = 23,75 mm (ύψος 1900, πλάτος 1875). */
const LC120=(()=>{
 const B='#3a2a20',O='#d97757',D='#141312',T='#26231f',W='#f5f0e8',G='#a8a29e',R='#d9534f';
 const whl=x=>`<circle cx="${x}" cy="26.2" r="13.8" fill="${T}" stroke="${W}" stroke-width="2.4"/><circle cx="${x}" cy="26.2" r="7.6" fill="${G}"/>${[0,60,120].map(a=>`<line x1="${x-7.4}" y1="26.2" x2="${x+7.4}" y2="26.2" stroke="${T}" stroke-width="1.8" transform="rotate(${a} ${x} 26.2)"/>`).join('')}<circle cx="${x}" cy="26.2" r="2.2" fill="${W}"/>`;
 return{
  /* πλάγια όψη, το μπροστινό δεξιά */
  side:(top='')=>`${top}<rect x="-88" y="-9" width="8" height="25" rx="3" fill="${T}" stroke="${W}" stroke-width="1.6"/>
<path d="M-80 28 L-82 19 L-81 5 L-79 -4 L-75 -24 Q-74 -27 -69 -27.5 L-50 -29 L2 -29 Q9 -29 14 -25 L38 -4 L68 0 Q78 2 80 8 L83 20 L81 28 L67 28 A16 16 0 0 0 35 28 L-33 28 A16 16 0 0 0 -65 28 Z" fill="${B}" stroke="${O}" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-71 -5 L-67 -21 Q-66.5 -23 -64 -23.2 L-48 -24.2 L-48 -5 Z M-44 -24.3 L-17 -24.3 L-17 -5 L-39 -5 Q-44 -5 -44 -9 Z M-13 -24.3 L1 -24.3 Q6 -24.3 9 -21.5 L27 -5 L-13 -5 Z" fill="${D}"/>
<path d="M-15 -3 L-15 25 M29 -3 L31 12 M-46 -3 L-46 6 M-80 12 L-66 12 M-32 14 L34 14" fill="none" stroke="${O}" stroke-width="1.1" opacity=".65"/>
<path d="M-25 2 h6 M4 2 h6" stroke="${W}" stroke-width="1.8" stroke-linecap="round"/>
<path d="M-60 -31.5 L-2 -31.5 M-56 -29 v-2.5 M-30 -29 v-2.5 M-6 -29 v-2.5" stroke="${G}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
<path d="M25 -7 l6 0 l0 5 l-6 0 Z" fill="${O}"/><path d="M69 3 Q77 4 79 10 L69 9 Z" fill="${W}"/><path d="M-81 -2 l5 0 l-1 11 l-5 0 Z" fill="${R}"/><rect x="-31" y="29" width="64" height="3" rx="1.5" fill="${G}"/>${whl(-49)}${whl(51)}`,
  /* πίσω όψη: βλέπεις το αυτοκίνητο από πίσω, άρα δεξιά = δεξιά */
  rear:(top='')=>`${top}<rect x="-40" y="8" width="13" height="32" rx="3.5" fill="${T}" stroke="${W}" stroke-width="2"/><rect x="27" y="8" width="13" height="32" rx="3.5" fill="${T}" stroke="${W}" stroke-width="2"/><path d="M-27 28 H27" stroke="${G}" stroke-width="3"/><circle cx="6" cy="28" r="5" fill="${G}"/>
<path d="M-39 22 L-39.5 0 Q-39 -7 -37 -10 L-31 -34 Q-30 -39 -24 -39.5 Q0 -41 24 -39.5 Q30 -39 31 -34 L37 -10 Q39 -7 39.5 0 L39 22 Q39 25 36 25 L-36 25 Q-39 25 -39 22 Z" fill="${B}" stroke="${O}" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-26 -33 Q0 -34.5 26 -33 L30 -13 L-30 -13 Z" fill="${D}"/><path d="M-28 -36.5 Q0 -38.5 28 -36.5" stroke="${O}" stroke-width="1.6" fill="none"/>
<path d="M-37.5 -8 l5 0 l-1 18 l-5 0 Z M37.5 -8 l-5 0 l1 18 l5 0 Z" fill="${R}"/>
<path d="M-46 -12 h6 v6 h-6 Z M46 -12 h-6 v6 h6 Z" fill="${O}"/>
<path d="M-38 15 H38" stroke="${O}" stroke-width="1.4" opacity=".7"/><rect x="-28" y="4" width="14" height="6" rx="1" fill="${W}"/>
<circle cx="7" cy="1" r="15" fill="${T}" stroke="${W}" stroke-width="2"/><circle cx="7" cy="1" r="7.5" fill="${G}"/><circle cx="7" cy="1" r="2.4" fill="${T}"/>
<path d="M-26 -40 v-3 M26 -40 v-3" stroke="${G}" stroke-width="2.6" stroke-linecap="round"/>`}})();
