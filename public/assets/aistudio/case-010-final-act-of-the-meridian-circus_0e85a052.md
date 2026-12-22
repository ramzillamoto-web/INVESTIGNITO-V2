# CASE 10 — THE FINAL ACT OF THE MERIDIAN CIRCUS

**Case ID:** `case-010` · **Difficulty:** Legendary · **Names:** 2,100 · **Pages:** 35 (4 columns × 15 rows)
**Estimated time:** 26–28 hours

## CARD TEXT

**Tagline:** A sold-out big top, a ringmaster dead beneath the trapeze, and 2,100 names in the ticket ledger
**Footer:** 2,100 SPECTATORS • 7 CLUES • 35 PAGES
**Stats:** Suspects 2,100 Names · Clues 7 Clues · Est. Time 26–28 hours

**Briefing:**
"The Meridian Circus played its final night to a sold-out tent. During the closing act the spotlight swung away, the drums stopped, and ringmaster Barnabus Vane fell from the high platform. The trapeze rope had been cut clean through. Security sealed the grounds before the crowd could leave. The ticket ledger holds 2,100 names across 35 pages, and one of them cut the rope. Use the 7 clues, cross out the innocent across all 35 pages, and submit the warrant for the killer!"

## CLUES (app text)

| # | Clue | Removes (in order) | Left | Removes if done first |
|---|---|---|---|---|
| #1 | NAME CONTAINS AT LEAST ONE LETTER FROM THE WORD "CIRCUS" — C, I, R, U OR S (CROSS IF IT HAS NONE) | 422 | 1,678 | 422 |
| #2 | NAME HAS 5 TO 8 LETTERS (CROSS IF SHORTER OR LONGER) | 304 | 1,374 | 373 |
| #3 | THE LAST LETTER OF THE NAME APPEARS NOWHERE ELSE IN THE NAME (E.G. MARK ✓ · ANNA ✗) | 308 | 1,066 | 457 |
| #4 | NAME HAS NO DOUBLE LETTER — THE SAME LETTER TWICE IN A ROW (E.G. ANNA ✗ · MATTHEW ✗ · DANIEL ✓) | 267 | 799 | 415 |
| #5 | THE NAME DIRECTLY BELOW CONTAINS AN "A" (ROW 15 = CROSS · CROSSED NAMES COUNT) | 285 | 514 | 535 |
| #6 | CROSS OUT ANY NAME THAT IS THE ONLY ONE ON ITS PAGE STARTING WITH THAT LETTER (E.G. QUINCY IS THE ONLY "Q" → CROSS · LINDA & LIZ BOTH START WITH "L" → KEEP BOTH · CROSSED NAMES COUNT) | 243 | 271 | 452 |
| #7 | CROSS OUT ANY NAME THAT APPEARS MORE THAN ONCE IN THE WHOLE LEDGER — CROSS EVERY COPY (ALL 35 PAGES · CROSSED NAMES COUNT) | 270 | **1** | 469 |

Warrant: submit killer's name + registry page.

## WHAT EACH CLUE MEANS (for support / FAQ)

- **#1:** Look for any C, I, R, U or S. One is enough to keep the name.
- **#2:** Count the letters. Only 5, 6, 7 or 8 letters stays.
- **#3:** Look at the last letter. If it shows up earlier in the name, cross it out.
- **#4:** If the same letter sits twice side by side (nn, tt, ll), cross it out. Repeats that are apart are fine.
- **#5:** Look at the name in the row directly below, same column. If it has no A, cross out the name above it. Row 15 has nothing below, so it is crossed.
- **#6:** Scan the whole page. If no other name on that page starts with the same letter, cross it out.
- **#7:** Search all 35 pages. If the same name appears anywhere else, cross out every copy.

## ANSWER

**Ignatius — Page 31**, Row 8, Column 4. Teena is directly below him.
Ignatius appears once in the ledger. Portal hash: SHA-256 of `ignatius|31`.
The victim (Barnabus Vane) doesn't appear in the ledger.

## DECOYS

1,357 names fail only one clue.

| Fails only | Count | Examples |
|---|---|---|
| #1 | 117 | Jamel, Ladawn, Dawne |
| #2 | 163 | Tami, Kum, Liza |
| #3 | 163 | Maritza, Laquanda, Rolando |
| #4 | 163 | Brittany, Coletta, Bernetta |
| #5 | 250 | Caryl, Lizabeth, Magaret |
| #6 | 231 | Ashanti, Tenisha, Verda |
| #7 | 270 | Mariko, Kindra, Toshia |

## VERIFICATION

- Exactly one answer. All 5,040 clue orders give the same result.
- Checked again from `case-010-pages.txt` by a separate script.
- Likely misreadings never produce one wrong answer:

| Misreading | Result |
|---|---|
| #1 needs ALL of C,I,R,U,S | 0 survivors |
| #1 only C or S | Ignatius (same answer) |
| #2 read as 5–7 letters | 0 survivors |
| #2 read as 4–8 letters | 112 survivors |
| #3 read as FIRST letter | 142 survivors |
| #4 read as no letter repeated anywhere | 0 survivors |
| #5 read as name ABOVE | 180 survivors |
| #5 read as THIS name | 193 survivors |
| #5 read as name to the LEFT | 158 survivors |
| #6 same row only | Ignatius (same answer) |
| #6 same column only | 0 survivors |
| #6 flipped (cross shared letters) | 231 survivors |
| #7 once per page | 269 survivors |
| #7 once among names still standing | 24 survivors |

## TIME

About **27.2 hours** in the listed order; the fastest possible order still takes about **26.3 hours**. Most of it is #6 (scanning the page for 514 names) and #7 (searching all 2,100 names for each of 271 finalists). Confirm with timed playtests.

## DEV NOTES

- The app must support 35 pages for this case.
- Use `case-010.json` / `case-010-pages.txt`.
- Show the full clue text, including the brackets.
- Show row numbers 1–15 down the left of every page.
- Keep the 4-column grid fixed on phones.
- Crossed names must stay readable; #5, #6 and #7 all read them.
- No name search, and don't show how many names are left.
- Progress must save on every tap.
