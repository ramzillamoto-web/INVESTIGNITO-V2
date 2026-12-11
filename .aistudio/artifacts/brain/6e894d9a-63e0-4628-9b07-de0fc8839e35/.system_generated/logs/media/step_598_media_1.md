# CASE 7 — THE AVALANCHE AT KESTREL PEAK

**Case ID:** `case-007` · **Difficulty:** Legendary · **Names:** 1,800 · **Pages:** 30 (4 columns × 15 rows)
**Estimated time:** 20–22 hours (about twice Case 6)

## CARD TEXT

**Tagline:** An observatory buried in snow, a professor dead beneath the telescope, and 1,800 names in the guest book
**Footer:** 1,800 GUESTS • 7 CLUES • 30 PAGES
**Stats:** Suspects 1,800 Names · Clues 7 Clues · Est. Time 20–22 hours

**Briefing:**
"At 2:00 a.m. an avalanche sealed the Kestrel Peak Observatory off from the valley below. When the lights came back on, Professor Ambrose Thorne lay dead beneath the great telescope, his star charts burned in the grate. The only road down was buried under twenty feet of snow. No one could have left the mountain. The observatory guest book holds 1,800 names across 30 pages, and one of them silenced the professor. Use the 7 clues, cross out the innocent across all 30 pages, and submit the warrant for the killer!"

## CLUES (app text)

| # | Clue | Removes (in order) | Left | Removes if done first |
|---|---|---|---|---|
| #1 | NAME CONTAINS AT LEAST ONE LETTER FROM THE WORD "SNOW" — S, N, O OR W (CROSS IF IT HAS NONE) | 402 | 1,398 | 402 |
| #2 | NAME HAS 5, 6 OR 7 LETTERS (CROSS IF SHORTER OR LONGER) | 286 | 1,112 | 392 |
| #3 | NAME DOES NOT START WITH A VOWEL — A, E, I, O, U (CROSS ANY NAME STARTING WITH ONE) | 114 | 998 | 168 |
| #4 | NO LETTER APPEARS TWICE IN THE NAME (E.G. MARK ✓ · ANNA ✗ · ROBERT ✗) | 293 | 705 | 478 |
| #5 | THE NAME DIRECTLY ABOVE CONTAINS AN "E" (ROW 1 = CROSS · CROSSED NAMES COUNT) | 250 | 455 | 481 |
| #6 | CROSS OUT ANY NAME THAT IS THE ONLY ONE ON ITS PAGE STARTING WITH THAT LETTER (E.G. QUINCY IS THE ONLY "Q" → CROSS · LINDA & LIZ BOTH START WITH "L" → KEEP BOTH · CROSSED NAMES COUNT) | 207 | 248 | 387 |
| #7 | CROSS OUT ANY NAME THAT APPEARS MORE THAN ONCE IN THE WHOLE LEDGER — CROSS EVERY COPY (ALL 30 PAGES · CROSSED NAMES COUNT) | 247 | **1** | 427 |

Warrant: submit killer's name + registry page.

## WHAT EACH CLUE MEANS (for support / FAQ)

- **#1:** Look for any S, N, O or W. One is enough to keep the name.
- **#2:** Count the letters. Only 5, 6 or 7 letters stays.
- **#3:** Look at the first letter. If it's A, E, I, O or U, cross the name out. Y doesn't count as a vowel.
- **#4:** If any letter shows up twice anywhere in the name, cross it out. Capitals count as the same letter, so the A and a in Anna are a repeat.
- **#5:** Look at the name in the row directly above, in the same column. If it has no E, cross out the name below it. Row 1 names have nothing above them, so they're crossed.
- **#6:** Scan the whole page. If no other name on that page starts with the same letter, cross it out.
- **#7:** Search all 30 pages. If the same name appears anywhere else, cross out every copy.

## ANSWER

**Gideon — Page 23**, Row 11, Column 3. Buena is directly above him.
Gideon appears once in the ledger. Portal hash: SHA-256 of `gideon|23`.
The victim (Ambrose Thorne) and the place name (Kestrel) don't appear in the ledger.

## HOW IT COMPARES TO CASE 6

| | Case 6 | Case 7 |
|---|---|---|
| Names | 1,200 | 1,800 |
| Pages | 20 | 30 |
| Names that fail only one clue | 813 | 1,196 |
| Names left before the last clue | 129 | 248 (each searched across 1,800) |
| Estimated time | ~10.7 hrs | ~21.7 hrs (2.0×) |

## DECOYS

1,196 names fail only one clue.

| Fails only | Count | Examples |
|---|---|---|
| #1 | 149 | Darci, Tamie, Bradly |
| #2 | 104 | Rose, Stephany, Domenica |
| #3 | 46 | Astrid, Andres, Eloisa |
| #4 | 208 | Lowell, Season, Susie |
| #5 | 217 | Lovie, Jamison, Galen |
| #6 | 196 | Tiesha, Chasity, Calvin |
| #7 | 247 | Coral, Terisa (each appears 2–3 times) |

## VERIFICATION

- Exactly one answer. All 5,040 clue orders give the same result.
- Checked again from `case-007-pages.txt` by a separate script.
- Likely misreadings never produce one wrong answer:

| Misreading | Result |
|---|---|
| #1 needs all of S, N, O, W | 0 survivors |
| #1 counted only S or N | Gideon (same answer) |
| #2 read as 5–6 letters | Gideon (same answer) |
| #2 read as 4–7 / 5–8 letters | 54 / 35 survivors |
| #3 counting Y as a vowel | Gideon (same answer) |
| #3 read as does not END with a vowel | 26 survivors |
| #4 read as no double letter side by side | 102 survivors |
| #5 read as name below / to the left / this name | 154 / 131 / 165 survivors |
| #6 read as same row or same column only | 0 survivors |
| #6 flipped (cross names that share a letter) | 196 survivors |
| #7 read as once per page | 248 survivors |
| #7 read as once among names not crossed | 20 survivors |

## WHERE THE TIME GOES

| Step | Work | Time |
|---|---|---|
| #1 | Check 1,800 names for S/N/O/W | ~2 hrs |
| #2 | Count letters in 1,398 names | ~70 min |
| #3 | Check first letter of 1,112 names | ~35 min |
| #4 | Check 998 names for a repeated letter | ~85 min |
| #5 | Look above 705 names | ~60 min |
| #6 | Scan the page for 455 names | ~3 hrs |
| #7 | Search all 1,800 names for each of 248 finalists | ~12 hrs |

**Total: about 21.7 hours in the listed order.** The fastest possible order still takes about 21.5 hours. Confirm with timed playtests.

## DEV NOTES

- The app must support 30 pages for this case.
- Use `case-007.json` / `case-007-pages.txt`.
- Show the full clue text, including the brackets.
- Show row numbers 1–15 down the left of every page.
- Keep the 4-column grid fixed on phones.
- Crossed names must stay readable; #5, #6 and #7 all read them.
- No name search, and don't show how many names are left.
- Progress must save on every tap; this is a multi-day case.
