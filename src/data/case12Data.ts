import { CaseData, EvidenceDossier, Clue, Suspect } from '../types';
import { CASE_12_LEDGER_NAMES } from './case12Names';

// Official Evidence Dossiers for Case 12: The Moth Room at Ashcombe Hall (New Year Special Edition)
export const CASE_12_DOSSIERS: EvidenceDossier[] = [
  {
    id: 'dossier-12-1',
    category: 'Forensic Report',
    title: 'Moth Room Inquest: Percival Hartwell',
    author: 'Dr. Helena Marsh & Inspector Arthur Vale',
    timestamp: 'Closing Time • The Moth Room, Ashcombe Hall',
    summary:
      'At closing time on Saturday evening, collector Percival Hartwell was found dead inside the Moth Room surrounded by his pinned specimens, with the rarest specimen case smashed and empty.',
    details: [
      'Victim identity confirmed: Percival Hartwell, Collector.',
      'Scene: The Moth Room, Ashcombe Hall, during the charity open weekend.',
      'The rarest specimen case was shattered and emptied.',
      'No one left the estate after the flooded river cut the only bridge and the gates were locked at six.'
    ],
    keyObservation: 'One of the 2,280 visitors who signed the book across 38 pages came for the moths.',
    stamp: 'NEW YEAR SPECIAL SEAL'
  },
  {
    id: 'dossier-12-2',
    category: 'Witness Statement',
    title: 'Gatekeeper’s Statement: The Visitor Book',
    author: 'Walter Penn, Estate Gatekeeper',
    timestamp: '06:45 PM • Ashcombe Hall Main Gate',
    summary:
      'Ashcombe Hall opened its gates for a charity weekend, and by Saturday evening exactly 2,280 visitors had signed the visitor book across 38 numbered pages.',
    details: [
      '“Every single guest signed the visitor book upon entering the estate grounds.”',
      '“The flooded river cut the only bridge, and I locked the main gates strictly at six.”',
      '“Not a soul departed Ashcombe Hall—all 2,280 visitor entries stand sixty per page across 38 pages.”'
    ],
    keyObservation: 'The killer who entered the Moth Room is recorded among the 2,280 visitors across the 38-page visitor book.',
    stamp: 'SWORN VISITOR BOOK'
  },
  {
    id: 'dossier-12-3',
    category: 'Butler Log',
    title: 'Estate Lockdown: Bridge & Perimeter Check',
    author: 'Chief Constable Edwin Shaw',
    timestamp: '07:20 PM • Ashcombe Hall Perimeter',
    summary:
      'Constables confirmed the flooded river rendered the sole bridge impassable and all estate gates remained securely locked from six o’clock onward.',
    details: [
      'Zero vehicles or pedestrians exited across the flooded river bridge.',
      'The victim, Percival Hartwell, does not appear in the visitor book.',
      'Applying all 7 forensic clues across the 2,280 visitor names is required to isolate the culprit.'
    ],
    keyObservation: 'The culprit remains inside the sealed grounds among the 2,280 recorded visitors.',
    stamp: 'ESTATE LOCKDOWN LOG'
  },
  {
    id: 'dossier-12-4',
    category: 'Manor Wing Dispatch',
    title: 'New Year Special Edition Bureau Directive',
    author: 'High Bureau of Criminal Investigation',
    timestamp: '08:00 PM • Special Case Directive',
    summary:
      'New Year Special Edition case. Cross-reference all 2,280 visitors across 38 visitor book pages using the 7 strict clues to unmask the killer.',
    details: [
      'Visitor book pages 1 through 38 contain exactly 60 visitors per page (15 rows by 4 columns = 2,280 names).',
      'Cross out the innocent across all 38 pages using the 7 sequential deduction rules.',
      'Submit the official warrant containing the killer’s name and their exact visitor book page number.'
    ],
    keyObservation: 'Apply each of the 7 clues systematically to eliminate innocent visitors and recover the truth from Ashcombe Hall.',
    stamp: 'SPECIAL EDITION SEAL'
  }
];

// Sequential Clues for Case 12 (The Moth Room at Ashcombe Hall)
export const CASE_12_CLUES: Clue[] = [
  {
    id: 1201,
    number: 1,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Letters from MOTH',
    clueText: 'NAME CONTAINS AT LEAST ONE LETTER FROM THE WORD "MOTH" — M, O, T OR H (CROSS IF IT HAS NONE)',
    logicRule: 'NAME CONTAINS AT LEAST ONE LETTER FROM THE WORD "MOTH" — M, O, T OR H (CROSS IF IT HAS NONE)',
    evidenceType: 'forensic'
  },
  {
    id: 1202,
    number: 2,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Name Length',
    clueText: 'NAME HAS 6 TO 9 LETTERS (CROSS IF SHORTER OR LONGER)',
    logicRule: 'NAME HAS 6 TO 9 LETTERS (CROSS IF SHORTER OR LONGER)',
    evidenceType: 'physical'
  },
  {
    id: 1203,
    number: 3,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Second Letter Vowel',
    clueText: 'THE SECOND LETTER OF THE NAME IS A VOWEL — A, E, I, O OR U (E.G. MARK ✓ · BRIAN ✗)',
    logicRule: 'THE SECOND LETTER OF THE NAME IS A VOWEL — A, E, I, O OR U (E.G. MARK ✓ · BRIAN ✗)',
    evidenceType: 'forensic'
  },
  {
    id: 1204,
    number: 4,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'At Least 3 Vowels',
    clueText: 'NAME HAS AT LEAST 3 VOWELS — A E I O U, REPEATS COUNT (E.G. AMELIA ✓ · ROBERT ✗)',
    logicRule: 'NAME HAS AT LEAST 3 VOWELS — A E I O U, REPEATS COUNT (E.G. AMELIA ✓ · ROBERT ✗)',
    evidenceType: 'physical'
  },
  {
    id: 1205,
    number: 5,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Neighbour Below E',
    clueText: 'THE NAME DIRECTLY BELOW CONTAINS AN "E" (ROW 15 = CROSS · CROSSED NAMES COUNT)',
    logicRule: 'THE NAME DIRECTLY BELOW CONTAINS AN "E" (ROW 15 = CROSS · CROSSED NAMES COUNT)',
    evidenceType: 'timeline'
  },
  {
    id: 1206,
    number: 6,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Unique Page Initial',
    clueText: 'CROSS OUT ANY NAME THAT IS THE ONLY ONE ON ITS PAGE STARTING WITH THAT LETTER (E.G. QUINCY IS THE ONLY "Q" → CROSS · LINDA & LIZ BOTH START WITH "L" → KEEP BOTH · CROSSED NAMES COUNT)',
    logicRule: 'CROSS OUT ANY NAME THAT IS THE ONLY ONE ON ITS PAGE STARTING WITH THAT LETTER (E.G. QUINCY IS THE ONLY "Q" → CROSS · LINDA & LIZ BOTH START WITH "L" → KEEP BOTH · CROSSED NAMES COUNT)',
    evidenceType: 'registry'
  },
  {
    id: 1207,
    number: 7,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Ledger Duplicates',
    clueText: 'CROSS OUT ANY NAME THAT APPEARS MORE THAN ONCE IN THE WHOLE LEDGER — CROSS EVERY COPY (ALL 38 PAGES · CROSSED NAMES COUNT)',
    logicRule: 'CROSS OUT ANY NAME THAT APPEARS MORE THAN ONCE IN THE WHOLE LEDGER — CROSS EVERY COPY (ALL 38 PAGES · CROSSED NAMES COUNT)',
    evidenceType: 'registry'
  }
];

// Build 2,280 visitor book entries from CASE_12_LEDGER_NAMES (38 pages x 15 rows x 4 cols = 60 per page)
export const CASE_12_SUSPECTS: Suspect[] = CASE_12_LEDGER_NAMES.map((name, i) => {
  const pageNumber = Math.floor(i / 60) + 1;
  const row = Math.floor((i % 60) / 4) + 1;
  const col = (i % 4) + 1;
  const slot = (row - 1) * 4 + col;
  const id = `c12-p${pageNumber}-s${slot}-${name.toLowerCase()}`;
  return {
    id,
    name,
    firstName: name,
    lastName: '',
    pageNumber,
    row,
    col,
    role: 'Visitor',
    traits: [`Page ${pageNumber}`],
    isGuest: true,
  };
});

export const CASE_12_DATA: CaseData = {
  id: 'case-012',
  code: 'Case 12',
  title: 'The Moth Room at Ashcombe Hall',
  tagline: 'A charity open weekend, a collector dead among his pinned moths, and 2,280 names in the visitor book',
  difficulty: 'Legendary+',
  estimatedTime: '29–31 hours',
  dateAdded: 'New Year Special Case',
  victim: 'Percival Hartwell (Collector)',
  setting:
    'Ashcombe Hall during its charity open weekend, cut off by a flooded river and locked gates. Exactly 2,280 names are recorded across the 38-page visitor book.',
  scene: 'The Moth Room, Ashcombe Hall',
  timeOfCrime: 'Closing Time (Saturday Evening)',
  briefing:
    'Ashcombe Hall opened its gates for a charity weekend, and by Saturday evening 2,280 visitors had signed the book. At closing time, collector Percival Hartwell was found dead in the Moth Room, surrounded by his pinned specimens, the rarest case smashed and empty. The flooded river had cut the only bridge, and the gates had been locked at six. No one left the estate. The visitor book holds 2,280 names across 38 pages, and one of them came for the moths. Use the 7 clues, cross out the innocent across all 38 pages, and submit the warrant for the killer!',
  dossiers: CASE_12_DOSSIERS,
  clues: CASE_12_CLUES,
  totalPages: 38,
  namesPerPage: 60,
  suspects: CASE_12_SUSPECTS,
  solution: {
    killerName: 'Leopold',
    killerPage: 33,
    row: 7,
    col: 2,
    motive:
      'Leopold entered Ashcombe Hall during the charity weekend, smashed the rarest specimen case in the Moth Room, and murdered Percival Hartwell before the gates closed at six.',
    gridLocation: 'Page 33, Row 7, Column 2 (R7:C2)'
  },
  solutionBrief:
    'At closing time on Saturday evening, collector Percival Hartwell was found dead in the Moth Room at Ashcombe Hall beside his smashed rarest specimen case. Cut off by the flooded river and locked gates, no one left the estate—and the 7 clues isolated Leopold in the 38-page visitor book at Page 33, Row 7, Column 2.',
  imageUrl: '/assets/aistudio/case_12_cover_68e91d23.webp',
  releasedAt: '2026-12-30T02:12:00.000Z'
};
