import { CaseData, EvidenceDossier, Clue, Suspect } from '../types';
import { CASE_7_LEDGER_NAMES } from './case7Names';

// Official Evidence Dossiers for Case 7
export const CASE_7_DOSSIERS: EvidenceDossier[] = [
  {
    id: 'dossier-7-1',
    category: 'Forensic Report',
    title: 'Observation Dome Crime Scene: Professor Ambrose Thorne',
    author: 'Dr. Alistair Finch & Mountain Ranger Captain Marcus Holt',
    timestamp: '02:45 AM • Great Telescope Dome',
    summary:
      'Professor Ambrose Thorne was discovered dead beneath the 100-inch reflector telescope following the blackout caused by the avalanche. Charred star charts smolder in the cast iron grate.',
    details: [
      'Victim identity confirmed: Professor Ambrose Thorne, Director of Kestrel Peak Observatory.',
      'Time of death estimated at precisely 2:00 AM, coinciding with the tremors of the avalanche sealing the valley pass.',
      'Cause of death: Blunt force trauma to the occiput from a heavy brass counterweight rod from the telescope mounting.',
      'Remnants of charred star charts and astronomical calculations were found burned in the grate.',
      'The only road down the mountain was buried under twenty feet of snow. All 1,800 registered guests remain inside across 30 pages.'
    ],
    keyObservation: 'The killer struck during the blackout, burned the star charts, and blended back into the observatory guest book.',
    stamp: 'CORONER INQUEST SEAL'
  },
  {
    id: 'dossier-7-2',
    category: 'Witness Statement',
    title: 'Chief Caretaker Deposition: The Observatory Guest Book',
    author: 'Thaddeus Vance, Head Caretaker',
    timestamp: '03:10 AM • Great Hall Registry',
    summary:
      'The observatory guest book holds exactly 1,800 names recorded across 30 pages. The perpetrator is unquestionably inscribed upon the register.',
    details: [
      '“The blizzard intensified at midnight, and the avalanche sealed the pass at two o\'clock.”',
      '“Not a single soul could have arrived or departed the summit since the storm struck.”',
      '“Every person sheltering at the peak is accounted for in the 30-page guest book, sixty names to each page.”'
    ],
    keyObservation: 'The killer is listed under a verified guest name somewhere within the 30 pages of the ledger.',
    stamp: 'SWORN GUEST BOOK'
  },
  {
    id: 'dossier-7-3',
    category: 'Butler Log',
    title: 'Ranger Sweep: Perimeter & Summit Switchbacks',
    author: 'Deputy Ranger Selene Rowe',
    timestamp: '03:45 AM • East Observatory Gatehouse',
    summary:
      'Perimeter sweeps confirm the mountain switchbacks are completely blocked by twenty feet of snow with zero outbound tracks.',
    details: [
      'No footprints lead outside the observatory walls into the raging blizzard.',
      'Grease and frost marks matching the telescope dome ladder access latch were found in the secondary stairwell.',
      'Eliminating innocent guests using the 7 strict forensic clues is the only certain path to apprehend the killer.'
    ],
    keyObservation: 'The murderer remains trapped at Kestrel Peak among the 1,800 names in the ledger.',
    stamp: 'RANGER CORPS DISPATCH'
  },
  {
    id: 'dossier-7-4',
    category: 'Manor Wing Dispatch',
    title: 'High Bureau Legendary Directive',
    author: 'High Mountain Bureau of Criminal Investigation',
    timestamp: '04:15 AM • Emergency Directive',
    summary:
      'Legendary-tier investigation. Cross-reference the 1,800 names across all 30 guest book pages with the 7 strict clues to unmask the killer.',
    details: [
      'Guest book pages 1 through 30 contain exactly 60 guests per page (15 rows by 4 columns = 1,800 names).',
      'Cross out the innocent across all 30 pages using the 7 sequential deduction rules.',
      'Submit the official warrant containing the killer’s name and their exact registry page number.'
    ],
    keyObservation: 'Apply each of the 7 clues thoroughly to eliminate innocent guests and secure justice for Professor Ambrose Thorne.',
    stamp: 'BUREAU SPECIAL SEAL'
  }
];

// Sequential Clues for Case 7
export const CASE_7_CLUES: Clue[] = [
  {
    id: 701,
    number: 1,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Letters from SNOW',
    clueText: 'NAME CONTAINS AT LEAST ONE LETTER FROM THE WORD "SNOW" — S, N, O OR W (CROSS IF IT HAS NONE)',
    logicRule: 'NAME CONTAINS AT LEAST ONE LETTER FROM THE WORD "SNOW" — S, N, O OR W (CROSS IF IT HAS NONE)',
    evidenceType: 'forensic'
  },
  {
    id: 702,
    number: 2,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Name Length',
    clueText: 'NAME HAS 5, 6 OR 7 LETTERS (CROSS IF SHORTER OR LONGER)',
    logicRule: 'NAME HAS 5, 6 OR 7 LETTERS (CROSS IF SHORTER OR LONGER)',
    evidenceType: 'physical'
  },
  {
    id: 703,
    number: 3,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'First Letter Vowel',
    clueText: 'NAME DOES NOT START WITH A VOWEL — A, E, I, O, U (CROSS ANY NAME STARTING WITH ONE)',
    logicRule: 'NAME DOES NOT START WITH A VOWEL — A, E, I, O, U (CROSS ANY NAME STARTING WITH ONE)',
    evidenceType: 'forensic'
  },
  {
    id: 704,
    number: 4,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'No Repeated Letter',
    clueText: 'NO LETTER APPEARS TWICE IN THE NAME (E.G. MARK ✓ · ANNA ✗ · ROBERT ✗)',
    logicRule: 'NO LETTER APPEARS TWICE IN THE NAME (E.G. MARK ✓ · ANNA ✗ · ROBERT ✗)',
    evidenceType: 'physical'
  },
  {
    id: 705,
    number: 5,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Neighbour Above E',
    clueText: 'THE NAME DIRECTLY ABOVE CONTAINS AN "E" (ROW 1 = CROSS · CROSSED NAMES COUNT)',
    logicRule: 'THE NAME DIRECTLY ABOVE CONTAINS AN "E" (ROW 1 = CROSS · CROSSED NAMES COUNT)',
    evidenceType: 'timeline'
  },
  {
    id: 706,
    number: 6,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Unique Page Initial',
    clueText: 'CROSS OUT ANY NAME THAT IS THE ONLY ONE ON ITS PAGE STARTING WITH THAT LETTER (E.G. QUINCY IS THE ONLY "Q" → CROSS · LINDA & LIZ BOTH START WITH "L" → KEEP BOTH · CROSSED NAMES COUNT)',
    logicRule: 'CROSS OUT ANY NAME THAT IS THE ONLY ONE ON ITS PAGE STARTING WITH THAT LETTER (E.G. QUINCY IS THE ONLY "Q" → CROSS · LINDA & LIZ BOTH START WITH "L" → KEEP BOTH · CROSSED NAMES COUNT)',
    evidenceType: 'registry'
  },
  {
    id: 707,
    number: 7,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Ledger Duplicates',
    clueText: 'CROSS OUT ANY NAME THAT APPEARS MORE THAN ONCE IN THE WHOLE LEDGER — CROSS EVERY COPY (ALL 30 PAGES · CROSSED NAMES COUNT)',
    logicRule: 'CROSS OUT ANY NAME THAT APPEARS MORE THAN ONCE IN THE WHOLE LEDGER — CROSS EVERY COPY (ALL 30 PAGES · CROSSED NAMES COUNT)',
    evidenceType: 'registry'
  }
];

// Build 1,800 observatory guest suspects from CASE_7_LEDGER_NAMES (30 pages x 15 rows x 4 cols = 60 per page)
export const CASE_7_SUSPECTS: Suspect[] = CASE_7_LEDGER_NAMES.map((name, i) => {
  const pageNumber = Math.floor(i / 60) + 1;
  const row = Math.floor((i % 60) / 4) + 1;
  const col = (i % 4) + 1;
  const slot = (row - 1) * 4 + col;
  const id = `c7-p${pageNumber}-s${slot}-${name.toLowerCase()}`;
  return {
    id,
    name,
    firstName: name,
    lastName: '',
    pageNumber,
    row,
    col,
    role: 'Observatory Guest',
    traits: [`Page ${pageNumber}`],
    isGuest: true,
  };
});

export const CASE_7_DATA: CaseData = {
  id: 'case-007',
  code: 'Case 7',
  title: 'The Avalanche at Kestrel Peak',
  tagline: 'An observatory buried in snow, a professor dead beneath the telescope, and 1,800 names in the guest book',
  difficulty: 'Legendary',
  estimatedTime: '20–22 hours',
  dateAdded: 'Legendary Case',
  victim: 'Professor Ambrose Thorne (Observatory Director)',
  setting:
    'The Great Telescope and Observation Dome at Kestrel Peak Observatory. Exactly 1,800 guests are recorded across a 30-page guest book.',
  scene: 'Great Telescope & Observation Dome, Kestrel Peak',
  timeOfCrime: '2:00 AM (When the Avalanche Sealed the Mountain)',
  briefing:
    'At 2:00 a.m. an avalanche sealed the Kestrel Peak Observatory off from the valley below. When the lights came back on, Professor Ambrose Thorne lay dead beneath the great telescope, his star charts burned in the grate. The only road down was buried under twenty feet of snow. No one could have left the mountain. The observatory guest book holds 1,800 names across 30 pages, and one of them silenced the professor. Use the 7 clues, cross out the innocent across all 30 pages, and submit the warrant for the killer!',
  dossiers: CASE_7_DOSSIERS,
  clues: CASE_7_CLUES,
  totalPages: 30,
  namesPerPage: 60,
  suspects: CASE_7_SUSPECTS,
  solution: {
    killerName: 'Gideon',
    killerPage: 23,
    row: 11,
    col: 3,
    motive:
      'Gideon silenced Professor Ambrose Thorne beneath the great telescope at 2:00 AM, burned the professor\'s star charts in the grate, and concealed himself within the 30-page observatory guest book while the avalanche sealed Kestrel Peak.',
    gridLocation: 'Page 23, Row 11, Column 3 (R11:C3)'
  },
  solutionBrief:
    'Gideon struck down Professor Ambrose Thorne beneath the great telescope at 2:00 AM just as the avalanche cut off Kestrel Peak. He incinerated the star charts in the grate and blended back into the 1,800-name observatory guest book across 30 pages, counting on the mountain blizzard to hide his identity until the 7 deduction rules isolated his position at Page 23, Row 11, Column 3.',
  imageUrl: '/assets/aistudio/Gemini_Generated_Image_s3dyxes3dyxes3dy_8165f266.jpg',
  releasedAt: '2026-12-13T00:00:00.000Z'
};
