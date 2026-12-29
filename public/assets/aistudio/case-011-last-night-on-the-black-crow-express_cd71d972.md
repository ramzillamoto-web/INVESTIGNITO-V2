# CASE 11 — THE LAST NIGHT ON THE BLACK CROW EXPRESS

**Case ID:** `case-011` · **Difficulty:** Legendary · **Names:** 2,100 · **Pages:** 35 (4 columns × 15 rows)
**Estimated time:** 26–28 hours

## CARD TEXT

**Tagline:** A sleeper train snowed in at the pass, a magnate dead in his cabin, and 2,100 names on the passenger list
**Footer:** 2,100 PASSENGERS • 7 CLUES • 35 PAGES
**Stats:** Suspects 2,100 Names · Clues 7 Clues · Est. Time 26–28 hours

**Briefing:**
"The Black Crow Express left Wolfscar Station at 10 p.m. with every berth sold. Just after midnight, an avalanche closed the line ahead and behind, and the train ground to a halt in the dark pass. At dawn, railway magnate Cornelius Ashdown was found dead in his locked first-class cabin. No one could have left the train. The passenger list holds 2,100 names across 35 pages, and one of them opened that cabin door. Use the 7 clues, cross out the innocent across all 35 pages, and submit the warrant for the killer!"

## CLUES (app text)

| # | Clue | Removes (in order) | Left | Removes if done first |
|---|---|---|---|---|
| #1 | NAME CONTAINS AT LEAST ONE LETTER FROM THE WORD "CROW" — C, R, O OR W (CROSS IF IT HAS NONE) | 488 | 1,612 | 488 |
| #2 | NAME HAS 4, 5 OR 6 LETTERS (CROSS IF SHORTER OR LONGER) | 383 | 1,229 | 486 |
| #3 | NAME DOES NOT END IN "E" (CROSS ANY NAME ENDING IN E) | 112 | 1,117 | 193 |
| #4 | NAME DOES NOT START WITH A, B, C OR D (CROSS ANY NAME THAT DOES) | 266 | 851 | 445 |
| #5 | THE NAME DIRECTLY ABOVE CONTAINS AN "A" (ROW 1 = CROSS · CROSSED NAMES COUNT) | 308 | 543 | 529 |
| #6 | CROSS OUT ANY NAME THAT IS THE ONLY ONE ON ITS PAGE STARTING WITH THAT LETTER (E.G. QUINCY IS THE ONLY "Q" → CROSS · LINDA & LIZ BOTH START WITH "L" → KEEP BOTH · CROSSED NAMES COUNT) | 259 | 284 | 449 |
| #7 | CROSS OUT ANY NAME THAT APPEARS MORE THAN ONCE IN THE WHOLE LEDGER — CROSS EVERY COPY (ALL 35 PAGES · CROSSED NAMES COUNT) | 283 | **1** | 450 |

Warrant: submit killer's name + registry page.

## WHAT EACH CLUE MEANS (for support / FAQ)

- **#1:** Look for any C, R, O or W. One is enough to keep the name.
- **#2:** Count the letters. Only 4, 5 or 6 letters stays.
- **#3:** If the last letter is E, cross the name out.
- **#4:** Look at the first letter. If it is A, B, C or D, cross the name out.
- **#5:** Look at the name in the row directly above, same column. If it has no A, cross out the name below it. Row 1 has nothing above, so it is crossed.
- **#6:** Scan the whole page. If no other name on that page starts with the same letter, cross it out.
- **#7:** Search all 35 pages. If the same name appears anywhere else, cross out every copy.

## ANSWER

**Oscar — Page 22**, Row 10, Column 3. Jani is directly above Oscar.
Oscar appears once in the ledger. Portal hash: SHA-256 of `oscar|22`.
The victim (Cornelius Ashdown) doesn't appear in the ledger.

## DECOYS

1,436 names fail only one clue.

| Fails only | Count | Examples |
|---|---|---|
| #1 | 205 | Lynsey, Lisa, Kayla |
| #2 | 195 | Jacinda, Michell, Laurena |
| #3 | 55 | Jackie, Renae, Randee |
| #4 | 180 | Dona, Candis, Alecia |
| #5 | 271 | Kara, Raguel, Sonja |
| #6 | 247 | Rubin, Leonia, Lavon |
| #7 | 283 | Tonda, Karan, Joel |

## VERIFICATION

- Exactly one answer. All 5,040 clue orders give the same result.
- Checked again from `case-011-pages.txt` by a separate script.
- Likely misreadings never produce one wrong answer:

| Misreading | Result |
|---|---|
| #1 needs ALL of C,R,O,W | 0 survivors |
| #1 only C or W | Oscar (same answer) |
| #2 read as 4–7 letters | 117 survivors |
| #2 read as 5–6 letters | Oscar (same answer) |
| #3 read as does not START with E | 55 survivors |
| #3 read as no E anywhere | Oscar (same answer) |
| #4 read as A to D anywhere in name | 0 survivors |
| #4 read as A, B or C only | 48 survivors |
| #5 read as name BELOW | 204 survivors |
| #5 read as THIS name | 219 survivors |
| #5 read as name to the LEFT | 166 survivors |
| #6 same row only | 0 survivors |
| #6 same column only | 0 survivors |
| #6 flipped (cross shared letters) | 247 survivors |
| #7 once per page | 282 survivors |
| #7 once among names still standing | 25 survivors |

## TIME

About **26.5 hours** in the listed order; the fastest possible order still takes about **25.9 hours**. Most of it is #6 (scanning the page for 543 names) and #7 (searching all 2,100 names for each of 284 finalists). Confirm with timed playtests.

## DEV NOTES

- The app must support 35 pages for this case.
- Use `case-011.json` / `case-011-pages.txt`.
- Show the full clue text, including the brackets.
- Show row numbers 1–15 down the left of every page.
- Keep the 4-column grid fixed on phones.
- Crossed names must stay readable; #5, #6 and #7 all read them.
- No name search, and don't show how many names are left.
- Progress must save on every tap.
