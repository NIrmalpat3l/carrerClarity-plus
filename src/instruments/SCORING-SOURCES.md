# Where the scoring rules come from

The counsellor's workbooks in `docs/` are the source of truth for scoring and report wording. `docs/` is git-ignored (copyrighted manuals), so the rules are copied into the repo by `scripts/import-report-config.py`:

| Workbook | Generates | Used for |
| --- | --- | --- |
| `docs/aptitude/Aptitude_Report_Backend_Final.xlsx` | `src/report/config/aptitude.json` | DAT bands, bar lengths, report text |
| `docs/interest/Interest_Report_Backend_Final.xlsx` | `src/report/config/interest.json` | Ranking, preferences, report text |
| `docs/personality/Personality_Report_Backend_Final_225.xlsx` | `src/report/config/personality.json`, `src/instruments/content/personality.json` | EPPS item key, bands, report text |
| `docs/Stream_Recommendation_Engine_v1.0.xlsx` | `src/report/config/stream.json` | Stream fit, gates, report lines, counsellor flags |

When a workbook changes, rerun the script, run `npm test`, and bump `SCORING_VERSION` in `scoring.ts` if item keys changed. Reports are rebuilt from stored answers every time they're opened, so the new rules reach every student.

## Per test

**Aptitude (DAT).** Raw score = correct answers. Bands come from the workbook's scoring table (maxima 20/20/20/30/25). A raw score of 0 counts as Low. All 115 answers match `DAT-Answer-Key.pdf`.

**Interest (R. P. Singh).** Raw score = choices per area, 0–48 (168 items, each area appears 48 times). The report ranks areas with *dense* ranks (41, 41, 35 → 1, 1, 2). Ranks 1–3 get First/Second/Third Preference, and a score of 0 never gets one. The stream engine ranks the same scores with *competition* ranks (1, 1, 3), as its workbook specifies.

**Personality (EPPS, 225 items).** The item key, the 15 repeat items and the consistency pairs come from the workbook's `225-Item Long EPPS` and `Auto-Scoring Sheet`. 210 scored items give 28 per trait. Bands use the workbook's 28-point table (0–4, 5–10, 11–18, 19–24, 25–28), which is the short-form stanine bands doubled. Consistency = repeat items answered the same way as the original, out of 15.

The workbook differs from the key used before December 2026 in three ways:
- items 8 and 23 swap their B statements;
- item 80's wording;
- which item of five pairs is the repeat (151, 157, 163, 169 and 175 are now the repeats).

**Stream recommendation.** Implemented in `src/report/build.ts` (`streamEngine`) step by step from the workbook's `DevNotes` and `Calc` sheets: band points, aptitude score, interest score, 60/40 fit, numerical gate, eligibility, ordering, Commerce tie-break, report lines and counsellor flags. Unit tests check one student worked through by hand.

**Work Values.** Still offered as a test, but not part of the combined report: no workbook covers it.

## Open items
1. The workbook's norms are marked **temporary**, to be replaced after the pilot.
2. The stream workbook mentions `Stream_Engine_Test_Cases.xlsx` (9 test students with expected results). It wasn't supplied. Once it is, add its cases to `src/report/build.test.ts`.
3. The sample report has a Career Guidance page, but no rules for choosing careers were supplied, so the report stops after the stream recommendation.
