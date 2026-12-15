# CASE 9 — THE LIGHTHOUSE AT GANNET POINT

**Case ID:** `case-009` · **Difficulty:** Legendary · **Names:** 1,980 · **Pages:** 33 (4 columns × 15 rows)
**Estimated time:** 24–26 hours

## CARD TEXT

**Tagline:** A regatta night, a lighthouse gone dark, and 1,980 names in the harbour register
**Footer:** 1,980 VISITORS • 7 CLUES • 33 PAGES
**Stats:** Suspects 1,980 Names · Clues 7 Clues · Est. Time 24–26 hours

**Briefing:**
"On the night of the Gannet Point Regatta, the lighthouse went dark at exactly midnight. Three boats ran onto the rocks. At dawn, keeper Morwenna Penhallow was found at the foot of the lamp-room stairs, and the lamp's mechanism had been jammed. The storm closed the only road out. The harbour register holds 1,980 names across 33 pages, and one of them put out the light. Use the 7 clues, cross out the innocent across all 33 pages, and submit the warrant for the killer!"

## CLUES (app text)

| # | Clue | Removes (in order) | Left | Removes if done first |
|---|---|---|---|---|
| #1 | NAME CONTAINS AT LEAST ONE LETTER FROM THE WORD "LIGHT" — L, I, G, H OR T (CROSS IF IT HAS NONE) | 316 | 1,664 | 316 |
| #2 | NAME HAS 6, 7 OR 8 LETTERS (CROSS IF SHORTER OR LONGER) | 526 | 1,138 | 650 |
| #3 | THE FIRST LETTER OF THE NAME APPEARS NOWHERE ELSE IN THE NAME (E.G. MARK ✓ · ANNA ✗ · ROBERT ✗) | 121 | 1,017 | 159 |
| #4 | NAME CONTAINS AT LEAST TWO DIFFERENT VOWELS — A E I O U (E.G. MARIE ✓ · ANNA ✗) | 197 | 820 | 328 |
| #5 | THE NAME DIRECTLY ABOVE CONTAINS AN "R" (ROW 1 = CROSS · CROSSED NAMES COUNT) | 327 | 493 | 623 |
| #6 | CROSS OUT ANY NAME THAT IS THE ONLY ONE ON ITS PAGE STARTING WITH THAT LETTER (E.G. QUINCY IS THE ONLY "Q" → CROSS · LINDA & LIZ BOTH START WITH "L" → KEEP BOTH · CROSSED NAMES COUNT) | 238 | 255 | 468 |
| #7 | CROSS OUT ANY NAME THAT APPEARS MORE THAN ONCE IN THE WHOLE LEDGER — CROSS EVERY COPY (ALL 33 PAGES · CROSSED NAMES COUNT) | 254 | **1** | 467 |

Warrant: submit killer's name + registry page.

## WHAT EACH CLUE MEANS (for support / FAQ)

- **#1:** Look for any L, I, G, H or T. One is enough to keep the name.
- **#2:** Count the letters. Only 6, 7 or 8 letters stays.
- **#3:** Look at the first letter. If it shows up again anywhere in the name, cross it out. Capitals count as the same letter.
- **#4:** List the vowels in the name (A E I O U). There must be at least two different ones. Anna only has A, so it is crossed.
- **#5:** Look at the name in the row directly above, same column. If it has no R, cross out the name below it. Row 1 has nothing above, so it is crossed.
- **#6:** Scan the whole page. If no other name on that page starts with the same letter, cross it out.
- **#7:** Search all 33 pages. If the same name appears anywhere else, cross out every copy.

## ANSWER

**Gilbert — Page 27**, Row 12, Column 1. Willard is directly above him.
Gilbert appears once in the ledger. Portal hash: SHA-256 of `gilbert|27`.
The victim (Morwenna Penhallow) doesn't appear in the ledger.

## DECOYS

1,255 names fail only one clue.

| Fails only | Count | Examples |
|---|---|---|
| #1 | 114 | Romana, Deanne, Raymond |
| #2 | 211 | Dusti, Dacia, Bula |
| #3 | 80 | Catrice, Arianne, Candice |
| #4 | 117 | Jenelle, Mafalda, Charlyn |
| #5 | 261 | Majorie, Terrilyn, Marcia |
| #6 | 218 | Venetta, Grayce, Porsha |
| #7 | 254 | Mistie, Laurice, Carina |

## VERIFICATION

- Exactly one answer. All 5,040 clue orders give the same result.
- Checked again from `case-009-pages.txt` by a separate script.
- Likely misreadings never produce one wrong answer:

| Misreading | Result |
|---|---|
| #1 needs ALL of L,I,G,H,T | 0 survivors |
| #1 only L or T | Gilbert (same answer) |
| #2 read as 6–7 letters | Gilbert (same answer) |
| #2 read as 5–8 letters | 114 survivors |
| #3 read as LAST letter | 34 survivors |
| #4 counting Y as a vowel | 57 survivors |
| #4 read as two vowels total | 71 survivors |
| #5 read as name BELOW | 183 survivors |
| #5 read as THIS name | 196 survivors |
| #5 read as name to the LEFT | 142 survivors |
| #6 same row only | 0 survivors |
| #6 same column only | Gilbert (same answer) |
| #6 flipped (cross shared letters) | 218 survivors |
| #7 once per page | 251 survivors |
| #7 once among names still standing | 33 survivors |

## TIME

About **25.4 hours** in the listed order; the fastest possible order still takes about **23.9 hours**. Most of it is #6 (scanning the page for 493 names) and #7 (searching all 1,980 names for each of 255 finalists). Confirm with timed playtests.

## DEV NOTES

- The app must support 33 pages for this case.
- Use `case-009.json` / `case-009-pages.txt`.
- Show the full clue text, including the brackets.
- Show row numbers 1–15 down the left of every page.
- Keep the 4-column grid fixed on phones.
- Crossed names must stay readable; #5, #6 and #7 all read them.
- No name search, and don't show how many names are left.
- Progress must save on every tap.
