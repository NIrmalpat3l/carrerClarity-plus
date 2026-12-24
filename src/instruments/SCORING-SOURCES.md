# Where the scoring rules come from

The counsellor's workbooks in `docs/` are the source of truth for scoring and report wording. `docs/` is git-ignored (copyrighted manuals), so the rules are copied into the repo by `scripts/import-report-config.py`:

| Workbook | Generates | Used for |
| --- | --- | --- |
| `docs/aptitude/Aptitude_Report_Backend_Final.xlsx` | `src/report/config/aptitude.json` | Aptitude page title, headings, closing note and the report footer (its DAT bands are no longer used) |
| `docs/interest/Interest_Report_Backend_Final.xlsx` | `src/report/config/interest.json` | Ranking, preferences, report text |
| `docs/personality/Personality_Report_Backend_Final_225.xlsx` | `src/report/config/personality.json`, `src/instruments/content/personality.json` | EPPS item key, bands, report text |
| `docs/Stream_Recommendation_Engine_v1.0.xlsx` | `src/report/config/stream.json` | Stream fit, gates, report lines, counsellor flags |

The Career Clarity Plus tests come from Word files, copied in by `scripts/import-cc-tests.py` and `scripts/import-cc-aptitude.py` (`pip install python-docx`):

| Word files | Generates | Used for |
| --- | --- | --- |
| `docs/RIASEC/…Inventory_Booklet.docx`, `…Answer_Sheet_and_Key.docx` | `src/instruments/content/riasec.json`, `src/report/config/riasec.json` | 60 activities, item → scale key, interest levels, streams and career tracks |
| `docs/personality preference/…Personal_Preference_Schedule-v5.docx`, `…PPS_Answer_Sheet_and_Key-v2.docx` | `src/instruments/content/pps.json`, `src/report/config/pps.json` | 105 pairs, option → trait key |
| `docs/Career_Clarity_Plus_Shuffled_Config_raisec60_epps.json` | `displayOrder` in `content/riasec.json` and `content/pps.json` | The fixed screen order of RIASEC-60 and PPS-105, and which PPS pairs are shown flipped |
| `docs/aptitude/Career_Clarity_Plus_Aptitude_Assessment_Booklet-v6.docx` | `src/instruments/content/aptitude.json`, `public/media/aptitude/q*.png` | 71 items in 5 timed sections, directions, examples, answer key, diagrams |

The script checks each booklet against its key (and the PPS key against its hand-scoring matrix) before writing anything. Wording the files don't give is written in the script and marked `DRAFTED`.

When a workbook changes, rerun the script, run `npm test`, and bump `SCORING_VERSION` in `scoring.ts` if item keys changed. Reports are rebuilt from stored answers every time they're opened, so the new rules reach every student.

## Per test

**Aptitude (Career Clarity Plus, 71 items).** Five timed sections: Perceptual Speed (Q1–Q17, 4 min), Numerical (Q18–Q29, 7.5 min), Verbal (Q30–Q41, 8 min), Spatial (Q42–Q53, 6.5 min), Abstract (Q54–Q71, 10.5 min). Never shuffled. Q1–Q16 (Same/Different) are scored right minus wrong with a floor of 0, plus 1 for Q17; every other item scores 1 if correct, 0 if wrong or blank. **No bands or norms yet** (they come from the 200-student norm study): the report shows raw scores only, and the stream recommendation is switched off, because the stream workbook's norms and weights are for the five DAT subtests the test replaced. The DAT tests were removed in December 2026.

**Interest (R. P. Singh).** Raw score = choices per area, 0–48 (168 items, each area appears 48 times). The report ranks areas with *dense* ranks (41, 41, 35 → 1, 1, 2). Ranks 1–3 get First/Second/Third Preference, and a score of 0 never gets one. The stream engine ranks the same scores with *competition* ranks (1, 1, 3), as its workbook specifies.

**Personality (EPPS, 225 items).** The item key, the 15 repeat items and the consistency pairs come from the workbook's `225-Item Long EPPS` and `Auto-Scoring Sheet`. 210 scored items give 28 per trait. Bands use the workbook's 28-point table (0–4, 5–10, 11–18, 19–24, 25–28), which is the short-form stanine bands doubled. Consistency = repeat items answered the same way as the original, out of 15.

The workbook differs from the key used before December 2026 in three ways:
- items 8 and 23 swap their B statements;
- item 80's wording;
- which item of five pairs is the repeat (151, 157, 163, 169 and 175 are now the repeats).

**Career Interest Schedule (RIASEC-60).** Each activity is rated 0–4; a type's score is the sum of its ten ratings (0–40, ×2.5 for a percentage). Levels follow the key: 0–8 Very Low, 9–16 Low, 17–24 Moderate, 25–32 High, 33–40 Very High. The Holland code is the three highest types. On equal scores the key says to decide with the aptitude results, so the report keeps R-I-A-S-E-C order and tells the counsellor about any tie at the third letter. Type descriptions and the student-facing level texts are drafted (see the script).

**Personal Preference Schedule (PPS-105).** Each of the 15 traits meets every other once, so each scores 0–14 and the 15 scores add up to 105. Fourteen traits match the EPPS and reuse its report text; Assertiveness (ASS) replaces Aggression and has drafted text. The key gives no bands, so the report scales the EPPS bands to 14 points (0–2, 3–5, 6–9, 10–12, 13–14) until the counsellor supplies PPS norms. It has no repeat items, so no consistency check.

Both are extra sections in the combined report.

Both are shown in the fixed order from the shuffled config, the same for every student. Answers are stored by booklet number and, for PPS, in booklet A/B terms: on the 53 flipped pairs the screen's option A is booklet B. The importer checks the config's texts and traits against the booklets (the config calls Assertiveness `AGG`).

**Stream recommendation.** Implemented in `src/report/build.ts` (`streamEngine`) step by step from the workbook's `DevNotes` and `Calc` sheets: band points, aptitude score, interest score, 60/40 fit, numerical gate, eligibility, ordering, Commerce tie-break, report lines and counsellor flags. Unit tests check one student worked through by hand.

**Work Values.** Still offered as a test, but not part of the combined report: no workbook covers it.

## Open items
1. The workbook's norms are marked **temporary**, to be replaced after the pilot.
2. The stream workbook mentions `Stream_Engine_Test_Cases.xlsx` (9 test students with expected results). It wasn't supplied. Once it is, add its cases to `src/report/build.test.ts`.
3. RIASEC and PPS: the counsellor should review the drafted wording and the PPS bands in `scripts/import-cc-tests.py`.
4. The sample report has a Career Guidance page, but no rules for choosing careers were supplied, so the report stops after the stream recommendation.
