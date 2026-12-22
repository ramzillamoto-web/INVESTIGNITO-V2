import { CaseData, EvidenceDossier, Clue, Suspect } from '../types';
import { CASE_10_LEDGER_NAMES } from './case10Names';

// Official Evidence Dossiers for Case 10: The Final Act of the Meridian Circus
export const CASE_10_DOSSIERS: EvidenceDossier[] = [
  {
    id: 'dossier-10-1',
    category: 'Forensic Report',
    title: 'Big Top Inquest: Ringmaster Barnabus Vane',
    author: 'Dr. Helena Marsh & Inspector Arthur Vale',
    timestamp: '10:45 PM • Meridian Circus Main Tent',
    summary:
      'Ringmaster Barnabus Vane fell from the high platform during the closing act when the spotlight swung away and the drums stopped. Forensic inspection confirmed the trapeze rope had been cut clean through.',
    details: [
      'Victim identity confirmed: Barnabus Vane, Ringmaster of the Meridian Circus.',
      'Time of crime: Closing act of the final sold-out performance.',
      'The severed trapeze rope showed a clean blade cut made prior to the finale.',
      'Security sealed the circus grounds immediately before the crowd could exit.'
    ],
    keyObservation: 'The killer severed the trapeze rope and disappeared back among the 2,100 spectators listed in the ticket ledger.',
    stamp: 'CORONER INQUEST SEAL'
  },
  {
    id: 'dossier-10-2',
    category: 'Witness Statement',
    title: 'Box Office Deposition: The Ticket Ledger',
    author: 'Mabel Hawthorne, Head Box Office Clerk',
    timestamp: '11:10 PM • Meridian Main Gate Booth',
    summary:
      'Every spectator attending the final night of the Meridian Circus was logged into the official 35-page ticket ledger. Exactly 2,100 names are recorded across 35 pages.',
    details: [
      '“Every ticket holder entered through the main ring gate and was recorded across the 35 ledger pages.”',
      '“When the spotlight swung away and Barnabus fell, security locked every exit within seconds.”',
      '“No one left the grounds—all 2,100 names stand sixty per page across all 35 pages.”'
    ],
    keyObservation: 'The person who cut the rope appears among the 2,100 names across the 35 pages of the ticket ledger.',
    stamp: 'SWORN TICKET LEDGER'
  },
  {
    id: 'dossier-10-3',
    category: 'Butler Log',
    title: 'Grounds Lockdown: Rigging & Exit Sweep',
    author: 'Chief of Security Victor Hale',
    timestamp: '11:40 PM • Meridian Fairgrounds Perimeter',
    summary:
      'Security teams confirmed all outer gates were bolted immediately after the drums stopped, with zero departures from the sold-out grounds.',
    details: [
      'Frayed hemp fibers and rigging chalk were traced near the rear platform ladder.',
      'The victim, Barnabus Vane, does not appear in the spectator ticket ledger.',
      'Applying all 7 forensic clues across the 2,100 ledger entries is the only certain way to isolate the culprit.'
    ],
    keyObservation: 'The saboteur remains inside the sealed grounds among the 2,100 spectators.',
    stamp: 'GROUNDS LOCKDOWN LOG'
  },
  {
    id: 'dossier-10-4',
    category: 'Manor Wing Dispatch',
    title: 'High Bureau Legendary Directive',
    author: 'High Bureau of Criminal Investigation',
    timestamp: '12:05 AM • Emergency Directive',
    summary:
      'Legendary-tier investigation. Cross-reference all 2,100 spectators across 35 ticket ledger pages using the 7 strict clues to unmask the killer.',
    details: [
      'Ticket ledger pages 1 through 35 contain exactly 60 spectators per page (15 rows by 4 columns = 2,100 names).',
      'Cross out the innocent across all 35 pages using the 7 sequential deduction rules.',
      'Submit the official warrant containing the killer’s name and their exact registry page number.'
    ],
    keyObservation: 'Apply each of the 7 clues systematically to eliminate innocent spectators and secure justice for Barnabus Vane.',
    stamp: 'BUREAU SPECIAL SEAL'
  }
];

// Sequential Clues for Case 10 (The Final Act of the Meridian Circus)
export const CASE_10_CLUES: Clue[] = [
  {
    id: 1001,
    number: 1,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Letters from CIRCUS',
    clueText: 'NAME CONTAINS AT LEAST ONE LETTER FROM THE WORD "CIRCUS" — C, I, R, U OR S (CROSS IF IT HAS NONE)',
    logicRule: 'NAME CONTAINS AT LEAST ONE LETTER FROM THE WORD "CIRCUS" — C, I, R, U OR S (CROSS IF IT HAS NONE)',
    evidenceType: 'forensic'
  },
  {
    id: 1002,
    number: 2,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Name Length',
    clueText: 'NAME HAS 5 TO 8 LETTERS (CROSS IF SHORTER OR LONGER)',
    logicRule: 'NAME HAS 5 TO 8 LETTERS (CROSS IF SHORTER OR LONGER)',
    evidenceType: 'physical'
  },
  {
    id: 1003,
    number: 3,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Unique Last Letter',
    clueText: 'THE LAST LETTER OF THE NAME APPEARS NOWHERE ELSE IN THE NAME (E.G. MARK ✓ · ANNA ✗)',
    logicRule: 'THE LAST LETTER OF THE NAME APPEARS NOWHERE ELSE IN THE NAME (E.G. MARK ✓ · ANNA ✗)',
    evidenceType: 'forensic'
  },
  {
    id: 1004,
    number: 4,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'No Double Letter',
    clueText: 'NAME HAS NO DOUBLE LETTER — THE SAME LETTER TWICE IN A ROW (E.G. ANNA ✗ · MATTHEW ✗ · DANIEL ✓)',
    logicRule: 'NAME HAS NO DOUBLE LETTER — THE SAME LETTER TWICE IN A ROW (E.G. ANNA ✗ · MATTHEW ✗ · DANIEL ✓)',
    evidenceType: 'physical'
  },
  {
    id: 1005,
    number: 5,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Neighbour Below A',
    clueText: 'THE NAME DIRECTLY BELOW CONTAINS AN "A" (ROW 15 = CROSS · CROSSED NAMES COUNT)',
    logicRule: 'THE NAME DIRECTLY BELOW CONTAINS AN "A" (ROW 15 = CROSS · CROSSED NAMES COUNT)',
    evidenceType: 'timeline'
  },
  {
    id: 1006,
    number: 6,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Unique Page Initial',
    clueText: 'CROSS OUT ANY NAME THAT IS THE ONLY ONE ON ITS PAGE STARTING WITH THAT LETTER (E.G. QUINCY IS THE ONLY "Q" → CROSS · LINDA & LIZ BOTH START WITH "L" → KEEP BOTH · CROSSED NAMES COUNT)',
    logicRule: 'CROSS OUT ANY NAME THAT IS THE ONLY ONE ON ITS PAGE STARTING WITH THAT LETTER (E.G. QUINCY IS THE ONLY "Q" → CROSS · LINDA & LIZ BOTH START WITH "L" → KEEP BOTH · CROSSED NAMES COUNT)',
    evidenceType: 'registry'
  },
  {
    id: 1007,
    number: 7,
    phase: 'Phase 1: Elimination (Cross)',
    toolType: 'X',
    title: 'Ledger Duplicates',
    clueText: 'CROSS OUT ANY NAME THAT APPEARS MORE THAN ONCE IN THE WHOLE LEDGER — CROSS EVERY COPY (ALL 35 PAGES · CROSSED NAMES COUNT)',
    logicRule: 'CROSS OUT ANY NAME THAT APPEARS MORE THAN ONCE IN THE WHOLE LEDGER — CROSS EVERY COPY (ALL 35 PAGES · CROSSED NAMES COUNT)',
    evidenceType: 'registry'
  }
];

// Build 2,100 ticket ledger spectators from CASE_10_LEDGER_NAMES (35 pages x 15 rows x 4 cols = 60 per page)
export const CASE_10_SUSPECTS: Suspect[] = CASE_10_LEDGER_NAMES.map((name, i) => {
  const pageNumber = Math.floor(i / 60) + 1;
  const row = Math.floor((i % 60) / 4) + 1;
  const col = (i % 4) + 1;
  const slot = (row - 1) * 4 + col;
  const id = `c10-p${pageNumber}-s${slot}-${name.toLowerCase()}`;
  return {
    id,
    name,
    firstName: name,
    lastName: '',
    pageNumber,
    row,
    col,
    role: 'Spectator',
    traits: [`Page ${pageNumber}`],
    isGuest: true,
  };
});

export const CASE_10_DATA: CaseData = {
  id: 'case-010',
  code: 'Case 10',
  title: 'The Final Act of the Meridian Circus',
  tagline: 'A sold-out big top, a ringmaster dead beneath the trapeze, and 2,100 names in the ticket ledger',
  difficulty: 'Legendary',
  estimatedTime: '26–28 hours',
  dateAdded: 'Legendary Case',
  victim: 'Barnabus Vane (Ringmaster)',
  setting:
    'The Meridian Circus main tent on its final sold-out night. Exactly 2,100 names are recorded across the 35-page ticket ledger.',
  scene: 'Beneath the High Trapeze, Meridian Circus Big Top',
  timeOfCrime: 'Closing Act (Final Night)',
  briefing:
    'The Meridian Circus played its final night to a sold-out tent. During the closing act the spotlight swung away, the drums stopped, and ringmaster Barnabus Vane fell from the high platform. The trapeze rope had been cut clean through. Security sealed the grounds before the crowd could leave. The ticket ledger holds 2,100 names across 35 pages, and one of them cut the rope. Use the 7 clues, cross out the innocent across all 35 pages, and submit the warrant for the killer!',
  dossiers: CASE_10_DOSSIERS,
  clues: CASE_10_CLUES,
  totalPages: 35,
  namesPerPage: 60,
  suspects: CASE_10_SUSPECTS,
  solution: {
    killerName: 'Ignatius',
    killerPage: 31,
    row: 8,
    col: 4,
    motive:
      'Ignatius cut the trapeze rope clean through before the closing act of the Meridian Circus, causing ringmaster Barnabus Vane to fall from the high platform before security sealed the grounds.',
    gridLocation: 'Page 31, Row 8, Column 4 (R8:C4)'
  },
  solutionBrief:
    'During the closing act of the Meridian Circus, the spotlight swung away, the drums stopped, and ringmaster Barnabus Vane fell from the high platform after the trapeze rope was cut clean through. Security sealed the grounds, and the 7 clues isolated Ignatius in the 35-page ticket ledger on Page 31, Row 8, Column 4.',
  imageUrl: '/assets/aistudio/case10cover_763dfb1a.webp',
  releasedAt: '2026-12-21T17:20:00.000Z'
};
