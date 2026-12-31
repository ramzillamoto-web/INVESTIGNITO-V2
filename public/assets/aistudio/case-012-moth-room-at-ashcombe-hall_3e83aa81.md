# CASE 12 — THE MOTH ROOM AT ASHCOMBE HALL

**Case ID:** `case-012` · **Difficulty:** Legendary+ · **Names:** 2,280 · **Pages:** 38 (4 columns × 15 rows)
**Estimated time:** 29–31 hours

## CARD TEXT

**Tagline:** A charity open weekend, a collector dead among his pinned moths, and 2,280 names in the visitor book
**Footer:** 2,280 VISITORS • 7 CLUES • 38 PAGES
**Stats:** Suspects 2,280 Names · Clues 7 Clues · Est. Time 29–31 hours

**Briefing:**
"Ashcombe Hall opened its gates for a charity weekend, and by Saturday evening 2,280 visitors had signed the book. At closing time, collector Percival Hartwell was found dead in the Moth Room, surrounded by his pinned specimens, the rarest case smashed and empty. The flooded river had cut the only bridge, and the gates had been locked at six. No one left the estate. The visitor book holds 2,280 names across 38 pages, and one of them came for the moths. Use the 7 clues, cross out the innocent across all 38 pages, and submit the warrant for the killer!"

## CLUES (app text)

| # | Clue | Removes (in order) | Left | Removes if done first |
|---|---|---|---|---|
| #1 | NAME CONTAINS AT LEAST ONE LETTER FROM THE WORD "MOTH" — M, O, T OR H (CROSS IF IT HAS NONE) | 594 | 1,686 | 594 |
| #2 | NAME HAS 6 TO 9 LETTERS (CROSS IF SHORTER OR LONGER) | 170 | 1,516 | 232 |
| #3 | THE SECOND LETTER OF THE NAME IS A VOWEL — A, E, I, O OR U (E.G. MARK ✓ · BRIAN ✗) | 392 | 1,124 | 539 |
| #4 | NAME HAS AT LEAST 3 VOWELS — A E I O U, REPEATS COUNT (E.G. AMELIA ✓ · ROBERT ✗) | 267 | 857 | 539 |
| #5 | THE NAME DIRECTLY BELOW CONTAINS AN "E" (ROW 15 = CROSS · CROSSED NAMES COUNT) | 310 | 547 | 581 |
| #6 | CROSS OUT ANY NAME THAT IS THE ONLY ONE ON ITS PAGE STARTING WITH THAT LETTER (E.G. QUINCY IS THE ONLY "Q" → CROSS · LINDA & LIZ BOTH START WITH "L" → KEEP BOTH · CROSSED NAMES COUNT) | 246 | 301 | 480 |
| #7 | CROSS OUT ANY NAME THAT APPEARS MORE THAN ONCE IN THE WHOLE LEDGER — CROSS EVERY COPY (ALL 38 PAGES · CROSSED NAMES COUNT) | 300 | **1** | 528 |

Warrant: submit killer's name + registry page.

## WHAT EACH CLUE MEANS (for support / FAQ)

- **#1:** Look for any M, O, T or H. One is enough to keep the name.
- **#2:** Count the letters. Only 6, 7, 8 or 9 letters stays.
- **#3:** Look at the second letter only. If it is not A, E, I, O or U, cross the name out. Y is not a vowel.
- **#4:** Count every vowel (A E I O U), including repeats. Fewer than 3 is crossed. Amelia has 4 (A, E, I, A), so it stays; Robert has 2, so it goes.
- **#5:** Look at the name in the row directly below, same column. If it has no E, cross out the name above it. Row 15 has nothing below, so it is crossed.
- **#6:** Scan the whole page. If no other name on that page starts with the same letter, cross it out.
- **#7:** Search all 38 pages. If the same name appears anywhere else, cross out every copy.

## ANSWER

**Leopold — Page 33**, Row 7, Column 2. Juliet is directly below Leopold.
Leopold appears once in the ledger. Portal hash: SHA-256 of `leopold|33`.
The victim (Percival Hartwell) doesn't appear in the ledger.

## DECOYS

1,452 names fail only one clue.

| Fails only | Count | Examples |
|---|---|---|
| #1 | 223 | Despina, Jaleesa, Kayleen |
| #2 | 79 | Tobie, Leora, Sonia |
| #3 | 193 | Cherie, Shanae, Therese |
| #4 | 155 | Benton, Bobbye, Mardell |
| #5 | 270 | Jeanmarie, Katheleen, Dorthea |
| #6 | 232 | Teressa, Jaimie, Natalie |
| #7 | 300 | Reinaldo, Miquel, Malika |

## VERIFICATION

- Exactly one answer. All 5,040 clue orders give the same result.
- Checked again from `case-012-pages.txt` by a separate script.
- Likely misreadings never produce one wrong answer:

| Misreading | Result |
|---|---|
| #1 needs ALL of M,O,T,H | 0 survivors |
| #1 only M or H | 0 survivors |
| #2 read as 6–8 letters | Leopold (same answer) |
| #2 read as 5–9 letters | 70 survivors |
| #3 read as FIRST letter is a vowel | 73 survivors |
| #3 counting Y as a vowel | 3 survivors |
| #4 counting Y as a vowel | 44 survivors |
| #4 read as 3 DIFFERENT vowels | 0 survivors |
| #4 read as more than 3 | 0 survivors |
| #5 read as name ABOVE | 194 survivors |
| #5 read as THIS name | 208 survivors |
| #5 read as name to the LEFT | 149 survivors |
| #6 same row only | Leopold (same answer) |
| #6 same column only | Leopold (same answer) |
| #6 flipped (cross shared letters) | 232 survivors |
| #7 once per page | 300 survivors |
| #7 once among names still standing | 30 survivors |

## TIME

About **30.4 hours** in the listed order; the fastest possible order still takes about **29.6 hours**. Most of it is #6 (scanning the page for 547 names) and #7 (searching all 2,280 names for each of 301 finalists). Confirm with timed playtests.

## DEV NOTES

- The app must support 38 pages for this case.
- Use `case-012.json` / `case-012-pages.txt`.
- Show the full clue text, including the brackets.
- Show row numbers 1–15 down the left of every page.
- Keep the 4-column grid fixed on phones.
- Crossed names must stay readable; #5, #6 and #7 all read them.
- No name search, and don't show how many names are left.
- Progress must save on every tap.
