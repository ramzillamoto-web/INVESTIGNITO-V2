import { CaseData, EvidenceDossier, Clue, Suspect } from '../types';
import { CASE_8_LEDGER_NAMES } from './case8Names';

// Official Evidence Dossiers for Case 8: Curtain Call at the Hollowmere Opera
export const CASE_8_DOSSIERS: EvidenceDossier[] = [
  {
    id: 'dossier-8-1',
    category: 'Forensic Report',
    title: 'Autopsy & Toxicology: Prima Donna Isolde Valentin',
    author: 'Dr. Alistair Finch, Chief Medical Examiner',
    timestamp: '11:15 PM • Hollowmere Opera House Green Room',
    summary:
      'Prima donna Isolde Valentin collapsed on centre stage during the final aria of the masked winter gala as the grand chandeliers went dark. Rapid-acting cyanide was detected in her stage goblet.',
    details: [
      'Victim identity confirmed: Isolde Valentin, renowned soprano and prima donna of the Hollowmere Opera.',
      'Time of death estimated at approximately 10:45 PM, moments after the grand auditorium chandeliers were plunged into darkness.',
      'Cause of death: Acute cyanide poisoning introduced into her vintage prop goblet immediately prior to her final solo.',
      'No forced entry or exit tracks were found. All exterior doors were bolted from inside by order of the fire marshal.'
    ],
    keyObservation: 'The killer struck from within the masked crowd, poisoned the soprano, and blended seamlessly into the box-office register.',
    stamp: 'CORONER INQUEST SEAL'
  },
  {
    id: 'dossier-8-2',
    category: 'Witness Statement',
    title: 'Fire Marshal Deposition: The Box-Office Ledger',
    author: 'Gregory Vance, Chief Fire Marshal',
    timestamp: '11:40 PM • Grand Vestibule Box Office',
    summary:
      'The fire marshal locked every auditorium exit before curtain call. Exactly 1,860 ticket holders are inscribed across the 31-page box-office ledger.',
    details: [
      '“Every heavy brass exit door was chained and locked from the inside to enforce gala capacity rules.”',
      '“Not a single guest or patron has slipped past the foyer barricades since the performance began.”',
      '“The official box-office ledger accounts for all 1,860 ticket holders across exactly 31 pages, sixty names to each page.”'
    ],
    keyObservation: 'The perpetrator is inscribed as a verified ticket holder somewhere within the 31 pages of the ledger.',
    stamp: 'MARSHAL SEALED REGISTER'
  },
  {
    id: 'dossier-8-3',
    category: 'Butler Log',
    title: 'Stage Manager Log: Fly-Loft & Backstage Sweep',
    author: 'Claude Mercier, Stage Manager',
    timestamp: '12:05 AM • Backstage Electrical Fly-Loft',
    summary:
      'The electrical blackout was caused by a severed master conduit in the backstage fly-loft. Grease and theater dust confirm the saboteur was masked and registered among the audience.',
    details: [
      'The chandelier circuit breaker was severed using heavy stage shears at exactly 10:43 PM.',
      'A discarded velvet harlequin domino mask was recovered near the orchestra pit access stairs.',
      'Eliminating innocent patrons using the 7 forensic clues is the only certain method to apprehend the killer.'
    ],
    keyObservation: 'The poisoner remains trapped inside the Hollowmere Opera House among the 1,860 names in the ledger.',
    stamp: 'STAGE MASTER LOG'
  },
  {
    id: 'dossier-8-4',
    category: 'Manor Wing Dispatch',
    title: 'High Bureau Legendary Directive',
    author: 'High Bureau of Criminal Investigation — Special Division',
    timestamp: '12:30 AM • Emergency Directive',
    summary:
      'Legendary-tier investigation. Cross-reference the 1,860 ticket holders across all 31 box-office pages with the 7 strict clues to unmask the killer.',
    details: [
      'Box-office ledger pages 1 through 31 contain exactly 60 patrons per page (15 rows by 4 columns = 1,860 ticket holders).',
      'Cross out the innocent across all 31 pages using the 7 sequential deduction rules.',
      'Submit the official warrant containing the killer’s name and their exact registry page number.'
    ],
    keyObservation: 'Apply each of the 7 clues thoroughly to eliminate innocent ticket holders and bring justice for Isolde Valentin.',
    stamp: 'BUREAU SPECIAL SEAL'
  }
];

// Sequential Clues for Case 8 (Curtain Call at the Hollowmere Opera)
export const CASE_8_CLUES: Clue[] = [
  {
    id: 801,
    number: 1,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Letters from MASK',
    clueText: 'NAME CONTAINS AT LEAST ONE LETTER FROM THE WORD "MASK" — M, A, S OR K (CROSS IF IT HAS NONE)',
    logicRule: 'NAME CONTAINS AT LEAST ONE LETTER FROM THE WORD "MASK" — M, A, S OR K (CROSS IF IT HAS NONE)',
    evidenceType: 'forensic'
  },
  {
    id: 802,
    number: 2,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Name Length',
    clueText: 'NAME HAS 4 TO 7 LETTERS (CROSS IF SHORTER OR LONGER)',
    logicRule: 'NAME HAS 4 TO 7 LETTERS (CROSS IF SHORTER OR LONGER)',
    evidenceType: 'physical'
  },
  {
    id: 803,
    number: 3,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Ending Letter',
    clueText: 'NAME DOES NOT END IN "A" (CROSS ANY NAME ENDING IN A)',
    logicRule: 'NAME DOES NOT END IN "A" (CROSS ANY NAME ENDING IN A)',
    evidenceType: 'forensic'
  },
  {
    id: 804,
    number: 4,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Consonants vs Vowels',
    clueText: 'NAME HAS MORE CONSONANTS THAN VOWELS — VOWELS ARE A E I O U (E.G. ROBERT ✓ 4 vs 2 · LIDIA ✗ 2 vs 3 · DANA ✗ 2 vs 2)',
    logicRule: 'NAME HAS MORE CONSONANTS THAN VOWELS — VOWELS ARE A E I O U (E.G. ROBERT ✓ 4 vs 2 · LIDIA ✗ 2 vs 3 · DANA ✗ 2 vs 2)',
    evidenceType: 'physical'
  },
  {
    id: 805,
    number: 5,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Neighbour Below N',
    clueText: 'THE NAME DIRECTLY BELOW CONTAINS AN "N" (ROW 15 = CROSS · CROSSED NAMES COUNT)',
    logicRule: 'THE NAME DIRECTLY BELOW CONTAINS AN "N" (ROW 15 = CROSS · CROSSED NAMES COUNT)',
    evidenceType: 'timeline'
  },
  {
    id: 806,
    number: 6,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Unique Page Initial',
    clueText: 'CROSS OUT ANY NAME THAT IS THE ONLY ONE ON ITS PAGE STARTING WITH THAT LETTER (E.G. QUINCY IS THE ONLY "Q" → CROSS · LINDA & LIZ BOTH START WITH "L" → KEEP BOTH · CROSSED NAMES COUNT)',
    logicRule: 'CROSS OUT ANY NAME THAT IS THE ONLY ONE ON ITS PAGE STARTING WITH THAT LETTER (E.G. QUINCY IS THE ONLY "Q" → CROSS · LINDA & LIZ BOTH START WITH "L" → KEEP BOTH · CROSSED NAMES COUNT)',
    evidenceType: 'registry'
  },
  {
    id: 807,
    number: 7,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Ledger Duplicates',
    clueText: 'CROSS OUT ANY NAME THAT APPEARS MORE THAN ONCE IN THE WHOLE LEDGER — CROSS EVERY COPY (ALL 31 PAGES · CROSSED NAMES COUNT)',
    logicRule: 'CROSS OUT ANY NAME THAT APPEARS MORE THAN ONCE IN THE WHOLE LEDGER — CROSS EVERY COPY (ALL 31 PAGES · CROSSED NAMES COUNT)',
    evidenceType: 'registry'
  }
];

// Build 1,860 box-office suspects from CASE_8_LEDGER_NAMES (31 pages x 15 rows x 4 cols = 60 per page)
export const CASE_8_SUSPECTS: Suspect[] = CASE_8_LEDGER_NAMES.map((name, i) => {
  const pageNumber = Math.floor(i / 60) + 1;
  const row = Math.floor((i % 60) / 4) + 1;
  const col = (i % 4) + 1;
  const slot = (row - 1) * 4 + col;
  const id = `c8-p${pageNumber}-s${slot}-${name.toLowerCase()}`;
  return {
    id,
    name,
    firstName: name,
    lastName: '',
    pageNumber,
    row,
    col,
    role: 'Ticket Holder',
    traits: [`Page ${pageNumber}`],
    isGuest: true,
  };
});

export const CASE_8_DATA: CaseData = {
  id: 'case-008',
  code: 'Case 8',
  title: 'Curtain Call at the Hollowmere Opera',
  tagline: 'A masked opening night, a soprano poisoned mid-aria, and 1,860 names in the box-office ledger',
  difficulty: 'Legendary',
  estimatedTime: '22–24 hours',
  dateAdded: 'Legendary Case',
  victim: 'Isolde Valentin (Prima Donna)',
  setting:
    'The Hollowmere Opera House during opening night of the winter season masked gala. Exactly 1,860 names are recorded across the 31-page box-office ledger.',
  scene: 'Centre Stage, Hollowmere Opera House',
  timeOfCrime: 'Opening Night (Final Aria)',
  briefing:
    'Opening night of the winter season at the Hollowmere Opera House was a masked gala. As the final aria began, the chandeliers went dark. When the lights returned, prima donna Isolde Valentin lay dead at centre stage, poisoned. The fire marshal had already locked every door. No one left the building. The box-office ledger holds 1,860 names across 31 pages, and one of them poisoned the soprano. Use the 7 clues, cross out the innocent across all 31 pages, and submit the warrant for the killer!',
  dossiers: CASE_8_DOSSIERS,
  clues: CASE_8_CLUES,
  totalPages: 31,
  namesPerPage: 60,
  suspects: CASE_8_SUSPECTS,
  solution: {
    killerName: 'Simon',
    killerPage: 19,
    row: 6,
    col: 2,
    motive:
      'Simon poisoned prima donna Isolde Valentin at centre stage during the chandelier blackout, counting on the masked gala and 1,860 ticket holders in the box-office ledger to conceal his crime until eliminated by the 7 clues.',
    gridLocation: 'Page 19, Row 6, Column 2 (R6:C2)'
  },
  solutionBrief:
    'Simon poisoned prima donna Isolde Valentin on centre stage during the chandelier blackout at the Hollowmere Opera House. He slipped back into the masked throng across the 31 pages of the box-office ledger, but the 7 forensic clues uniquely identified his location on Page 19, Row 6, Column 2.',
  imageUrl: '/images/case-8-scene.webp',
  releasedAt: '2026-12-13T12:00:00.000Z'
};
