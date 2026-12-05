# Scoring keys extraction report

Workspace: `C:\Users\Nirmal\AppData\Local\Temp\claude\s\637084059416\scratchpad\keys\`. Nothing in the repo was modified.
Scripts: `dump.py` (text extraction), `dumpqb.mjs` (questionBanks.js -> qb.json), `e1.py`-`e5.py` (EPPS), `d1.py`/`d2.py` (DAT), `i1.py` (interest), `build*.py` (outputs). Extracted text is in `txt/` and rendered pages of the scanned interest manual are in `img/`.

## 1. EPPS (epps_key.json)

**Sources available:** `docs/personality/` contains three PDFs: the 225-item booklet (OCR), a generic summary from arabpsychology.com, and online-test instructions. **None of them has the answer sheet, the scoring template or norm tables.** The manual-layout route (priority a) was therefore impossible, and the key was built from statement content plus the design constraints (priority b), then checked against the standard EPPS 15x15 layout.

**Method**
1. Grouped the 450 statement slots into 138 distinct texts (135 statements plus 3 near-verbatim wording variants: "own way" x2, "persuade and influence" x2, "complete a single job" x2). Assigned each one to the need it describes (9 statements per scale).
2. Script checks, all of which passed with zero exceptions:
   - every one of the 15x14 = 210 ordered pairs (A-scale, B-scale) of distinct scales occurs exactly once among the non-repeat items;
   - no item pairs a scale with itself;
   - the only ordered pairs that occur twice are exactly the 15 verbatim-repeat items;
   - each scale is A 14 times and B 14 times among scored items, so the range is 0-28 and the total is 210.
3. Layout check: the standard EPPS answer-sheet arrangement is k=n-1, g=k div 75, m=k mod 75; A = S[5g + m mod 5], B = S[m div 5], with S in standard order ACH DEF ORD EXH AUT AFF INT SUC DOM ABA NUR CHG END HET AGG. It reproduces the content-derived key for **223/225 items**. Its 15 diagonal cells (row = column) are exactly the 15 repeat items.
4. Cross-check with the statement text: item 1 B "do my very best" = ACH; item 1 A "help my friends when in trouble" = NUR, giving {"A":"NUR","B":"ACH"} as expected.

**Disagreements between sources (only 2):**
| Item | Text says (key uses) | Regular layout predicts |
|---|---|---|
| 8 | A ORD (plan details), B AUT (independent of others) | ORD / DEF |
| 23 | A ORD (letters, bills), B DEF (follow instructions) | ORD / AUT |

The booklet PDF and the app text agree for both items. Each B statement is used consistently elsewhere: "independent" at 15A and 60A, both AUT cells; "follow instructions" at 6B and 27A, both DEF cells. The two items are swapped relative to the regular pattern, and pair coverage is still complete. The key scores them by content.

**Consistency pairs** (verbatim repeats, verified by exact text match): [1,151] [7,157] [13,163] [19,169] [25,175] [26,101] [32,107] [38,113] [44,119] [50,125] [51,201] [57,207] [63,213] [69,219] [75,225].
The diagonal (repeat) items 1, 7, 13, 19, 25, 101, 107, 113, 119, 125, 201, 207, 213, 219, 225 are marked `scored:false`. Need scores come from the other 210 items. The repeat items feed only the consistency score, which is the count of identical answers out of 15. **No consistency cut-off is given in the documents.**

**Item text check:** the app's 225 items were fuzzy-matched against the booklet OCR. 186 matched automatically. The rest failed only because of OCR noise and two-column interleaving, and occurrence counts checked for several of those agreed. The perfect design-constraint result is itself strong evidence that the app's item order and A/B orientation are correct: a single mis-ordered or flipped item would break pair coverage.

**Norms:** none in the documents, so `norms: null`. Only raw scores (0-28 per need) can be reported. Percentiles would need the EPPS manual's norm tables (e.g. college male/female, general adult).

**Confidence: high.** The residual risk is only how the official answer sheet scores items 8 and 23, because the sheet is not available.

Item grid (item:A/B, `*` = unscored repeat) is in `grid.txt`.

## 2. DAT (dat_norms.json)

- **Scoring table.docx** has one table mapping raw-score bands to 5 levels (Low / Below Average / Average / Above Average / High) for each subtest. **There are no percentiles or stanine numbers, and no sex or grade groups.** The column is headed "Stanine Score" but holds labels.
  - Verbal, Numerical, Abstract: 1-2, 3-6, 7-14, 15-18, 18-20. **Raw 18 is in two bands** (typo).
  - Mechanical: 1-3, 4-8, 9-21, 22-26, 27-30.
  - Spatial: 1-2, 3-6, 7-19, 20-23, 24-25.
  - Raw 0 is not covered in any subtest.
  - The table's maximums (20/20/20/30/25) **match the app item counts** (verbal 20, numerical 20, abstract 20, spatial 25, mechanical 30).
- **DAT manual:** the US percentile norms (Form A, male N=3400, female N=3650, grade not stated) were extracted to `manualNorms_referenceOnly` with OCR caveats. **They are not applicable:** they assume full-length tests (max 50/40/50/100/68, with correction-for-guessing formulas such as C - I/4). That matches neither the answer-key edition (40/40/40/50/60) nor the app subsets.
- **Answer key:** all 115 app answers match DAT-Answer-Key.pdf exactly (verbal 1-20, numerical 1-20, abstract 1-20, Space Relations 1-25, mechanical 1-30). `answerKeyMismatches: []`.
  - Side issue: verbal item 20 and numerical item 20 have a stray markdown "## Answer Key" table appended to their `explanation` field.

## 3. Interest Record and Work Values (interest_values_norms.json)

- **Interest:**
  - All 336 option factor symbols in the app were verified against the letters printed in the inventory PDF, with 0 mismatches (far beyond the requested 20-item spot check).
  - Each factor appears 48 times, and each of the 21 factor pairs appears 8 times.
  - The manual (a scanned PDF, read visually) gives: score = count per factor, range 0-48, total 168; profile in stanines; "high" = above Stanine VI; interpretation by one, two or no high scores; occupation lists for each factor and each factor pair.
  - **The raw->stanine norm table page is missing from the supplied manual excerpt**, so `norms: null`.
- **Work Values:**
  - All 40 items match the PDF.
  - The instrument has **no numeric scoring or norms**. The user rates each value Always / Sort Of / Not Important, then picks and ranks their top 5 "Always Important" values, noting each one's section.

## Open problems
1. The EPPS answer sheet and norms are not in docs. Items 8 and 23 are content-scored; confirm against an official answer sheet if one can be obtained. A consistency cut-off is needed from the EPPS manual.
2. The DAT scoring table has a band overlap at raw 18 and no band for raw 0. It has no percentiles or groups. Manual norms are for a different test length.
3. The Interest Record stanine conversion table is missing (full manual needed).
4. Work Values has no scoring beyond ranking the top 5.
