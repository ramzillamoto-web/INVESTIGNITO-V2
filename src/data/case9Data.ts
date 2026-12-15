import { CaseData, EvidenceDossier, Clue, Suspect } from '../types';
import { CASE_9_LEDGER_NAMES } from './case9Names';

// Official Evidence Dossiers for Case 9: The Lighthouse at Gannet Point
export const CASE_9_DOSSIERS: EvidenceDossier[] = [
  {
    id: 'dossier-9-1',
    category: 'Forensic Report',
    title: 'Lamp-Room Inquest: Keeper Morwenna Penhallow',
    author: 'Dr. Alistair Finch & Harbourmaster Callum Reid',
    timestamp: '06:30 AM • Gannet Point Lighthouse',
    summary:
      'Lighthouse keeper Morwenna Penhallow was discovered at dawn at the foot of the lamp-room stairs. The main Fresnel lamp mechanism had been deliberately jammed at midnight during the Gannet Point Regatta, sending three vessels onto the rocks.',
    details: [
      'Victim identity confirmed: Morwenna Penhallow, Head Keeper of Gannet Point Lighthouse.',
      'Time of sabotage: Midnight, when the rotating beacon went dark and three regatta boats struck the reef.',
      'Inspection of the lantern housing revealed heavy brass gearing wedged with an iron marlinspike to prevent relighting.',
      'A coastal gale washed out the causeway before dawn; all 1,980 visitors remained inside Gannet Point.'
    ],
    keyObservation: 'The saboteur extinguished the lighthouse beacon at midnight and slipped back among the 1,980 visitors in the harbour register.',
    stamp: 'CORONER INQUEST SEAL'
  },
  {
    id: 'dossier-9-2',
    category: 'Witness Statement',
    title: 'Harbour Clerk Deposition: The Harbour Register',
    author: 'Ewan Trelawney, Senior Harbour Clerk',
    timestamp: '07:00 AM • Gannet Point Pier Office',
    summary:
      'Every visitor attending the Gannet Point Regatta signed the official 33-page harbour register. Exactly 1,980 names are recorded across 33 pages.',
    details: [
      '“By order of the Port Authority, all regatta attendees were logged upon arrival into the 33-page register.”',
      '“The storm flooded and closed the coastal causeway shortly after eleven; nobody could drive or sail out.”',
      '“Every single person on the headland appears among the 1,980 names—sixty names per page across all 33 pages.”'
    ],
    keyObservation: 'The perpetrator is listed under a verified visitor name somewhere across the 33 pages of the harbour register.',
    stamp: 'SWORN PORT REGISTER'
  },
  {
    id: 'dossier-9-3',
    category: 'Butler Log',
    title: 'Coastguard Sweep: Headland Causeway & Boathouse',
    author: 'Coastguard Chief Inspector Nora Vance',
    timestamp: '07:45 AM • Headland Approach Road',
    summary:
      'Coastguard patrols confirm the causeway road was completely submerged by storm surge with zero outbound departures.',
    details: [
      'Lamp oil smudges and iron rust consistent with the lamp-room rail were found near the cliffside steps.',
      'All three stranded regatta crews were accounted for at the harbour shelter by 1:15 AM.',
      'Applying the 7 strict forensic clues to all 1,980 names in the harbour register is the only certain way to isolate the killer.'
    ],
    keyObservation: 'The killer remains on the headland among the 1,980 names in the harbour register.',
    stamp: 'COASTGUARD DISPATCH'
  },
  {
    id: 'dossier-9-4',
    category: 'Manor Wing Dispatch',
    title: 'High Bureau Legendary Directive',
    author: 'High Maritime Bureau of Criminal Investigation',
    timestamp: '08:15 AM • Emergency Directive',
    summary:
      'Legendary-tier investigation. Cross-reference the 1,980 visitors across all 33 harbour register pages using the 7 strict clues to unmask the saboteur.',
    details: [
      'Harbour register pages 1 through 33 contain exactly 60 visitors per page (15 rows by 4 columns = 1,980 names).',
      'Cross out the innocent across all 33 pages using the 7 sequential deduction rules.',
      'Submit the official warrant containing the killer’s name and their exact registry page number.'
    ],
    keyObservation: 'Apply each of the 7 clues systematically to eliminate innocent visitors and secure justice for Morwenna Penhallow.',
    stamp: 'BUREAU SPECIAL SEAL'
  }
];

// Sequential Clues for Case 9 (The Lighthouse at Gannet Point)
export const CASE_9_CLUES: Clue[] = [
  {
    id: 901,
    number: 1,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Letters from LIGHT',
    clueText: 'NAME CONTAINS AT LEAST ONE LETTER FROM THE WORD "LIGHT" — L, I, G, H OR T (CROSS IF IT HAS NONE)',
    logicRule: 'NAME CONTAINS AT LEAST ONE LETTER FROM THE WORD "LIGHT" — L, I, G, H OR T (CROSS IF IT HAS NONE)',
    evidenceType: 'forensic'
  },
  {
    id: 902,
    number: 2,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Name Length',
    clueText: 'NAME HAS 6, 7 OR 8 LETTERS (CROSS IF SHORTER OR LONGER)',
    logicRule: 'NAME HAS 6, 7 OR 8 LETTERS (CROSS IF SHORTER OR LONGER)',
    evidenceType: 'physical'
  },
  {
    id: 903,
    number: 3,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Unique First Letter',
    clueText: 'THE FIRST LETTER OF THE NAME APPEARS NOWHERE ELSE IN THE NAME (E.G. MARK ✓ · ANNA ✗ · ROBERT ✗)',
    logicRule: 'THE FIRST LETTER OF THE NAME APPEARS NOWHERE ELSE IN THE NAME (E.G. MARK ✓ · ANNA ✗ · ROBERT ✗)',
    evidenceType: 'forensic'
  },
  {
    id: 904,
    number: 4,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Two Different Vowels',
    clueText: 'NAME CONTAINS AT LEAST TWO DIFFERENT VOWELS — A E I O U (E.G. MARIE ✓ · ANNA ✗)',
    logicRule: 'NAME CONTAINS AT LEAST TWO DIFFERENT VOWELS — A E I O U (E.G. MARIE ✓ · ANNA ✗)',
    evidenceType: 'physical'
  },
  {
    id: 905,
    number: 5,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Neighbour Above R',
    clueText: 'THE NAME DIRECTLY ABOVE CONTAINS AN "R" (ROW 1 = CROSS · CROSSED NAMES COUNT)',
    logicRule: 'THE NAME DIRECTLY ABOVE CONTAINS AN "R" (ROW 1 = CROSS · CROSSED NAMES COUNT)',
    evidenceType: 'timeline'
  },
  {
    id: 906,
    number: 6,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Unique Page Initial',
    clueText: 'CROSS OUT ANY NAME THAT IS THE ONLY ONE ON ITS PAGE STARTING WITH THAT LETTER (E.G. QUINCY IS THE ONLY "Q" → CROSS · LINDA & LIZ BOTH START WITH "L" → KEEP BOTH · CROSSED NAMES COUNT)',
    logicRule: 'CROSS OUT ANY NAME THAT IS THE ONLY ONE ON ITS PAGE STARTING WITH THAT LETTER (E.G. QUINCY IS THE ONLY "Q" → CROSS · LINDA & LIZ BOTH START WITH "L" → KEEP BOTH · CROSSED NAMES COUNT)',
    evidenceType: 'registry'
  },
  {
    id: 907,
    number: 7,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Ledger Duplicates',
    clueText: 'CROSS OUT ANY NAME THAT APPEARS MORE THAN ONCE IN THE WHOLE LEDGER — CROSS EVERY COPY (ALL 33 PAGES · CROSSED NAMES COUNT)',
    logicRule: 'CROSS OUT ANY NAME THAT APPEARS MORE THAN ONCE IN THE WHOLE LEDGER — CROSS EVERY COPY (ALL 33 PAGES · CROSSED NAMES COUNT)',
    evidenceType: 'registry'
  }
];

// Build 1,980 harbour register visitors from CASE_9_LEDGER_NAMES (33 pages x 15 rows x 4 cols = 60 per page)
export const CASE_9_SUSPECTS: Suspect[] = CASE_9_LEDGER_NAMES.map((name, i) => {
  const pageNumber = Math.floor(i / 60) + 1;
  const row = Math.floor((i % 60) / 4) + 1;
  const col = (i % 4) + 1;
  const slot = (row - 1) * 4 + col;
  const id = `c9-p${pageNumber}-s${slot}-${name.toLowerCase()}`;
  return {
    id,
    name,
    firstName: name,
    lastName: '',
    pageNumber,
    row,
    col,
    role: 'Harbour Visitor',
    traits: [`Page ${pageNumber}`],
    isGuest: true,
  };
});

export const CASE_9_DATA: CaseData = {
  id: 'case-009',
  code: 'Case 9',
  title: 'The Lighthouse at Gannet Point',
  tagline: 'A regatta night, a lighthouse gone dark, and 1,980 names in the harbour register',
  difficulty: 'Legendary',
  estimatedTime: '24–26 hours',
  dateAdded: 'Legendary Case',
  victim: 'Morwenna Penhallow (Lighthouse Keeper)',
  setting:
    'Gannet Point Lighthouse during the regatta storm. Exactly 1,980 names are recorded across the 33-page harbour register.',
  scene: 'Lamp-Room Stairs, Gannet Point Lighthouse',
  timeOfCrime: 'Midnight (Gannet Point Regatta)',
  briefing:
    'On the night of the Gannet Point Regatta, the lighthouse went dark at exactly midnight. Three boats ran onto the rocks. At dawn, keeper Morwenna Penhallow was found at the foot of the lamp-room stairs, and the lamp\'s mechanism had been jammed. The storm closed the only road out. The harbour register holds 1,980 names across 33 pages, and one of them put out the light. Use the 7 clues, cross out the innocent across all 33 pages, and submit the warrant for the killer!',
  dossiers: CASE_9_DOSSIERS,
  clues: CASE_9_CLUES,
  totalPages: 33,
  namesPerPage: 60,
  suspects: CASE_9_SUSPECTS,
  solution: {
    killerName: 'Gilbert',
    killerPage: 27,
    row: 12,
    col: 1,
    motive:
      'Gilbert jammed the lighthouse lamp mechanism at midnight during the Gannet Point Regatta, leaving keeper Morwenna Penhallow at the foot of the lamp-room stairs while the storm trapped all 1,980 visitors on the headland.',
    gridLocation: 'Page 27, Row 12, Column 1 (R12:C1)'
  },
  solutionBrief:
    'Gilbert extinguished the Gannet Point Lighthouse at midnight during the regatta, causing three boats to strike the rocks while keeper Morwenna Penhallow lay at the foot of the lamp-room stairs. The storm closed the only road out, and the 7 clues isolated his name in the 33-page harbour register on Page 27, Row 12, Column 1.',
  imageUrl: '/images/case-9-scene.jpg',
  releasedAt: '2026-12-14T06:00:00.000Z'
};
