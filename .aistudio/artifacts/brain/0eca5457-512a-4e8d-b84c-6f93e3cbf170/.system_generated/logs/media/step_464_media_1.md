# CASE 8 — CURTAIN CALL AT THE HOLLOWMERE OPERA

**Case ID:** `case-008` · **Difficulty:** Legendary · **Names:** 1,860 · **Pages:** 31 (4 columns × 15 rows)
**Estimated time:** 22–24 hours

## CARD TEXT

**Tagline:** A masked opening night, a soprano poisoned mid-aria, and 1,860 names in the box-office ledger
**Footer:** 1,860 TICKET HOLDERS • 7 CLUES • 31 PAGES
**Stats:** Suspects 1,860 Names · Clues 7 Clues · Est. Time 22–24 hours

**Briefing:**
"Opening night of the winter season at the Hollowmere Opera House was a masked gala. As the final aria began, the chandeliers went dark. When the lights returned, prima donna Isolde Valentin lay dead at centre stage, poisoned. The fire marshal had already locked every door. No one left the building. The box-office ledger holds 1,860 names across 31 pages, and one of them poisoned the soprano. Use the 7 clues, cross out the innocent across all 31 pages, and submit the warrant for the killer!"

## CLUES (app text)

| # | Clue | Removes (in order) | Left | Removes if done first |
|---|---|---|---|---|
| #1 | NAME CONTAINS AT LEAST ONE LETTER FROM THE WORD "MASK" — M, A, S OR K (CROSS IF IT HAS NONE) | 329 | 1,531 | 329 |
| #2 | NAME HAS 4 TO 7 LETTERS (CROSS IF SHORTER OR LONGER) | 338 | 1,193 | 389 |
| #3 | NAME DOES NOT END IN "A" (CROSS ANY NAME ENDING IN A) | 277 | 916 | 345 |
| #4 | NAME HAS MORE CONSONANTS THAN VOWELS — VOWELS ARE A E I O U (E.G. ROBERT ✓ 4 vs 2 · LIDIA ✗ 2 vs 3 · DANA ✗ 2 vs 2) | 202 | 714 | 409 |
| #5 | THE NAME DIRECTLY BELOW CONTAINS AN "N" (ROW 15 = CROSS · CROSSED NAMES COUNT) | 251 | 463 | 456 |
| #6 | CROSS OUT ANY NAME THAT IS THE ONLY ONE ON ITS PAGE STARTING WITH THAT LETTER (E.G. QUINCY IS THE ONLY "Q" → CROSS · LINDA & LIZ BOTH START WITH "L" → KEEP BOTH · CROSSED NAMES COUNT) | 205 | 258 | 368 |
| #7 | CROSS OUT ANY NAME THAT APPEARS MORE THAN ONCE IN THE WHOLE LEDGER — CROSS EVERY COPY (ALL 31 PAGES · CROSSED NAMES COUNT) | 257 | **1** | 391 |

Warrant: submit killer's name + registry page.

## WHAT EACH CLUE MEANS (for support / FAQ)

- **#1:** Look for any M, A, S or K. One is enough to keep the name.
- **#2:** Count the letters. Only 4, 5, 6 or 7 letters stays.
- **#3:** If the last letter is A, cross the name out.
- **#4:** Count consonants and vowels (A E I O U; Y is a consonant). Consonants must win. A tie is crossed.
- **#5:** Look at the name in the row directly below, same column. If it has no N, cross out the name above it. Row 15 has nothing below, so it is crossed.
- **#6:** Scan the whole page. If no other name on that page starts with the same letter, cross it out.
- **#7:** Search all 31 pages. If the same name appears anywhere else, cross out every copy.

## ANSWER

**Simon — Page 19**, Row 6, Column 2. Corinna is directly below him.
Simon appears once in the ledger. Portal hash: SHA-256 of `simon|19`.
The victim (Isolde Valentin) doesn't appear in the ledger.

## DECOYS

1,278 names fail only one clue.

| Fails only | Count | Examples |
|---|---|---|
| #1 | 127 | Robyn, Lindy, Jenell |
| #2 | 160 | Benjamin, Jacquelynn, Mitchell |
| #3 | 159 | Renetta, Rayna, Librada |
| #4 | 156 | Sandie, Sean, Mitsue |
| #5 | 221 | Lamont, Janyce, Delilah |
| #6 | 198 | Emery, Katelin, Pilar |
| #7 | 257 | Lindsay, Simonne, Janette |

## VERIFICATION

- Exactly one answer. All 5,040 clue orders give the same result.
- Checked again from `case-008-pages.txt` by a separate script.
- Likely misreadings never produce one wrong answer:

| Misreading | Result |
|---|---|
| #1 needs ALL of M,A,S,K | 0 survivors |
| #1 only M or K | Simon (same answer) |
| #2 read as 4–8 letters | 93 survivors |
| #2 read as 5–7 letters | Simon (same answer) |
| #3 read as does not START with A | 160 survivors |
| #3 read as does not end in ANY vowel | Simon (same answer) |
| #4 counting Y as a vowel | Simon (same answer) |
| #4 read as at least as many | 109 survivors |
| #5 read as name ABOVE | 162 survivors |
| #5 read as THIS name | 175 survivors |
| #5 read as name to the LEFT | 131 survivors |
| #6 same row only | 0 survivors |
| #6 same column only | Simon (same answer) |
| #6 flipped (cross shared letters) | 198 survivors |
| #7 once per page | 252 survivors |
| #7 once among names still standing | 17 survivors |

## TIME

About **23.1 hours** in the listed order; the fastest possible order still takes about **22.5 hours**. Most of it is #6 (scanning the page for 463 names) and #7 (searching all 1,860 names for each of 258 finalists). Confirm with timed playtests.

## DEV NOTES

- The app must support 31 pages for this case.
- Use `case-008.json` / `case-008-pages.txt`.
- Show the full clue text, including the brackets.
- Show row numbers 1–15 down the left of every page.
- Keep the 4-column grid fixed on phones.
- Crossed names must stay readable; #5, #6 and #7 all read them.
- No name search, and don't show how many names are left.
- Progress must save on every tap.
