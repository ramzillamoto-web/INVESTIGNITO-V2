import { CaseData, EvidenceDossier, Clue, Suspect } from '../types';
import { CASE_11_LEDGER_NAMES } from './case11Names';

// Official Evidence Dossiers for Case 11: The Last Night on the Black Crow Express
export const CASE_11_DOSSIERS: EvidenceDossier[] = [
  {
    id: 'dossier-11-1',
    category: 'Forensic Report',
    title: 'Cabin Inquest: Cornelius Ashdown',
    author: 'Dr. Helena Marsh & Inspector Arthur Vale',
    timestamp: '06:30 AM • Locked First-Class Cabin, Black Crow Express',
    summary:
      'Railway magnate Cornelius Ashdown was found dead inside his locked first-class cabin at dawn while the Black Crow Express sat snowed in at the dark pass. No one could have left the train after the midnight avalanche.',
    details: [
      'Victim identity confirmed: Cornelius Ashdown, Railway Magnate.',
      'Departure: Wolfscar Station at 10 p.m. with every berth sold.',
      'Avalanche closed the line ahead and behind just after midnight.',
      'The locked cabin door confirms the killer remained aboard the halted train.'
    ],
    keyObservation: 'One of the 2,100 passengers listed across the 35-page passenger list opened that cabin door.',
    stamp: 'CORONER INQUEST SEAL'
  },
  {
    id: 'dossier-11-2',
    category: 'Witness Statement',
    title: 'Conductor’s Deposition: The Passenger List',
    author: 'Thomas Barrows, Head Sleeper Conductor',
    timestamp: '07:05 AM • Black Crow Express Dining Car',
    summary:
      'Every berth aboard the Black Crow Express was sold before departing Wolfscar Station. The official passenger list records exactly 2,100 names across 35 pages.',
    details: [
      '“Every passenger boarded at Wolfscar Station and was recorded across the 35 ledger pages.”',
      '“Just after midnight, an avalanche closed the line both ahead and behind us in the pass.”',
      '“No one stepped off into that snowstorm—all 2,100 names stand sixty per page across all 35 pages.”'
    ],
    keyObservation: 'The person who killed Cornelius Ashdown appears among the 2,100 names across the 35-page passenger list.',
    stamp: 'SWORN PASSENGER LIST'
  },
  {
    id: 'dossier-11-3',
    category: 'Butler Log',
    title: 'Train Lockdown: Vestibule & Berth Sweep',
    author: 'Chief Guard Victor Hale',
    timestamp: '07:45 AM • Black Crow Express Perimeter',
    summary:
      'Train guards verified every vestibule door remained sealed against the snowdrift since the avalanche stop, with zero departures from the carriages.',
    details: [
      'No footprints left the carriages into the deep snow blocking both ends of the pass.',
      'The victim, Cornelius Ashdown, does not appear on the passenger list.',
      'Applying all 7 forensic clues across the 2,100 passenger entries is the only certain way to isolate the culprit.'
    ],
    keyObservation: 'The killer remains trapped aboard the train among the 2,100 passengers.',
    stamp: 'TRAIN LOCKDOWN LOG'
  },
  {
    id: 'dossier-11-4',
    category: 'Manor Wing Dispatch',
    title: 'High Bureau Legendary Directive',
    author: 'High Bureau of Criminal Investigation',
    timestamp: '08:15 AM • Emergency Directive',
    summary:
      'Legendary-tier investigation. Cross-reference all 2,100 passengers across 35 ledger pages using the 7 strict clues to unmask the killer.',
    details: [
      'Passenger list pages 1 through 35 contain exactly 60 passengers per page (15 rows by 4 columns = 2,100 names).',
      'Cross out the innocent across all 35 pages using the 7 sequential deduction rules.',
      'Submit the official warrant containing the killer’s name and their exact registry page number.'
    ],
    keyObservation: 'Apply each of the 7 clues systematically to eliminate innocent passengers and secure justice for Cornelius Ashdown.',
    stamp: 'BUREAU SPECIAL SEAL'
  }
];

// Sequential Clues for Case 11 (The Last Night on the Black Crow Express)
export const CASE_11_CLUES: Clue[] = [
  {
    id: 1101,
    number: 1,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Letters from CROW',
    clueText: 'NAME CONTAINS AT LEAST ONE LETTER FROM THE WORD "CROW" — C, R, O OR W (CROSS IF IT HAS NONE)',
    logicRule: 'NAME CONTAINS AT LEAST ONE LETTER FROM THE WORD "CROW" — C, R, O OR W (CROSS IF IT HAS NONE)',
    evidenceType: 'forensic'
  },
  {
    id: 1102,
    number: 2,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Name Length',
    clueText: 'NAME HAS 4, 5 OR 6 LETTERS (CROSS IF SHORTER OR LONGER)',
    logicRule: 'NAME HAS 4, 5 OR 6 LETTERS (CROSS IF SHORTER OR LONGER)',
    evidenceType: 'physical'
  },
  {
    id: 1103,
    number: 3,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Does Not End in E',
    clueText: 'NAME DOES NOT END IN "E" (CROSS ANY NAME ENDING IN E)',
    logicRule: 'NAME DOES NOT END IN "E" (CROSS ANY NAME ENDING IN E)',
    evidenceType: 'forensic'
  },
  {
    id: 1104,
    number: 4,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Starting Letter Filter',
    clueText: 'NAME DOES NOT START WITH A, B, C OR D (CROSS ANY NAME THAT DOES)',
    logicRule: 'NAME DOES NOT START WITH A, B, C OR D (CROSS ANY NAME THAT DOES)',
    evidenceType: 'physical'
  },
  {
    id: 1105,
    number: 5,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Neighbour Above A',
    clueText: 'THE NAME DIRECTLY ABOVE CONTAINS AN "A" (ROW 1 = CROSS · CROSSED NAMES COUNT)',
    logicRule: 'THE NAME DIRECTLY ABOVE CONTAINS AN "A" (ROW 1 = CROSS · CROSSED NAMES COUNT)',
    evidenceType: 'timeline'
  },
  {
    id: 1106,
    number: 6,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Unique Page Initial',
    clueText: 'CROSS OUT ANY NAME THAT IS THE ONLY ONE ON ITS PAGE STARTING WITH THAT LETTER (E.G. QUINCY IS THE ONLY "Q" → CROSS · LINDA & LIZ BOTH START WITH "L" → KEEP BOTH · CROSSED NAMES COUNT)',
    logicRule: 'CROSS OUT ANY NAME THAT IS THE ONLY ONE ON ITS PAGE STARTING WITH THAT LETTER (E.G. QUINCY IS THE ONLY "Q" → CROSS · LINDA & LIZ BOTH START WITH "L" → KEEP BOTH · CROSSED NAMES COUNT)',
    evidenceType: 'registry'
  },
  {
    id: 1107,
    number: 7,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Ledger Duplicates',
    clueText: 'CROSS OUT ANY NAME THAT APPEARS MORE THAN ONCE IN THE WHOLE LEDGER — CROSS EVERY COPY (ALL 35 PAGES · CROSSED NAMES COUNT)',
    logicRule: 'CROSS OUT ANY NAME THAT APPEARS MORE THAN ONCE IN THE WHOLE LEDGER — CROSS EVERY COPY (ALL 35 PAGES · CROSSED NAMES COUNT)',
    evidenceType: 'registry'
  }
];

// Build 2,100 passenger list entries from CASE_11_LEDGER_NAMES (35 pages x 15 rows x 4 cols = 60 per page)
export const CASE_11_SUSPECTS: Suspect[] = CASE_11_LEDGER_NAMES.map((name, i) => {
  const pageNumber = Math.floor(i / 60) + 1;
  const row = Math.floor((i % 60) / 4) + 1;
  const col = (i % 4) + 1;
  const slot = (row - 1) * 4 + col;
  const id = `c11-p${pageNumber}-s${slot}-${name.toLowerCase()}`;
  return {
    id,
    name,
    firstName: name,
    lastName: '',
    pageNumber,
    row,
    col,
    role: 'Passenger',
    traits: [`Page ${pageNumber}`],
    isGuest: true,
  };
});

export const CASE_11_DATA: CaseData = {
  id: 'case-011',
  code: 'Case 11',
  title: 'The Last Night on the Black Crow Express',
  tagline: 'A sleeper train snowed in at the pass, a magnate dead in his cabin, and 2,100 names on the passenger list',
  difficulty: 'Legendary',
  estimatedTime: '26–28 hours',
  dateAdded: 'Legendary Case',
  victim: 'Cornelius Ashdown (Railway Magnate)',
  setting:
    'The Black Crow Express snowed in at the dark pass after departing Wolfscar Station. Exactly 2,100 names are recorded across the 35-page passenger list.',
  scene: 'Locked First-Class Cabin, Black Crow Express',
  timeOfCrime: 'Just after midnight (Avalanche Stop)',
  briefing:
    'The Black Crow Express left Wolfscar Station at 10 p.m. with every berth sold. Just after midnight, an avalanche closed the line ahead and behind, and the train ground to a halt in the dark pass. At dawn, railway magnate Cornelius Ashdown was found dead in his locked first-class cabin. No one could have left the train. The passenger list holds 2,100 names across 35 pages, and one of them opened that cabin door. Use the 7 clues, cross out the innocent across all 35 pages, and submit the warrant for the killer!',
  dossiers: CASE_11_DOSSIERS,
  clues: CASE_11_CLUES,
  totalPages: 35,
  namesPerPage: 60,
  suspects: CASE_11_SUSPECTS,
  solution: {
    killerName: 'Oscar',
    killerPage: 22,
    row: 10,
    col: 3,
    motive:
      'Oscar opened Cornelius Ashdown’s locked first-class cabin door while the Black Crow Express sat trapped in the dark pass after the midnight avalanche.',
    gridLocation: 'Page 22, Row 10, Column 3 (R10:C3)'
  },
  solutionBrief:
    'Just after midnight, an avalanche trapped the Black Crow Express in the dark pass, and at dawn railway magnate Cornelius Ashdown was found dead in his locked first-class cabin. No one could have left the train, and the 7 clues isolated Oscar on the 35-page passenger list at Page 22, Row 10, Column 3.',
  imageUrl: '/assets/aistudio/cover_case_11_6524f526.webp',
  releasedAt: '2026-12-28T23:55:00.000Z'
};
