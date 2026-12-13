"""
Builds the report configuration from the counsellor's workbooks in docs/.

    python scripts/import-report-config.py

Reads (values only, formulas are ignored):
    docs/aptitude/Aptitude_Report_Backend_Final.xlsx
    docs/interest/Interest_Report_Backend_Final.xlsx
    docs/personality/Personality_Report_Backend_Final_225.xlsx
    docs/Stream_Recommendation_Engine_v1.0.xlsx

Writes:
    src/report/config/{aptitude,interest,personality,stream}.json
    src/instruments/content/personality.json   (EPPS items, trait key, repeat items)

Every cell is read from a fixed position, and the header next to it is checked
first, so a moved table stops the import instead of producing wrong numbers.
Rerun after the counsellor edits a workbook, then run `npm test`.
Needs: pip install openpyxl
"""
import json
import re
import sys
from pathlib import Path

import openpyxl

ROOT = Path(__file__).resolve().parent.parent
DOCS = ROOT / 'docs'
OUT = ROOT / 'src' / 'report' / 'config'

BANDS = ['Low', 'Below Average', 'Average', 'Above Average', 'High']
APTITUDE_IDS = {
    'Verbal Reasoning': 'verbal',
    'Numerical Reasoning': 'numerical',
    'Abstract Reasoning': 'abstract',
    'Mechanical Reasoning': 'mechanical',
    'Spatial Reasoning': 'spatial',
}
# Interest areas keep the symbols used by the interest inventory's item key.
INTEREST_SYMBOLS = {
    'Mechanical': 'A', 'Business': 'B', 'Scientific': 'C', 'Aesthetic': 'D',
    'Social': 'E', 'Clerical': 'F', 'Outdoor': 'G',
}


def book(path):
    return openpyxl.load_workbook(DOCS / path, data_only=False)


def cell(ws, ref, expect=None):
    value = ws[ref].value
    if isinstance(value, str):
        value = value.strip()
    if expect is not None and value != expect:
        sys.exit(f'{ws.title}!{ref}: expected {expect!r}, found {value!r}. Has the workbook layout changed?')
    return value


def text(ws, ref, label=None):
    """A Report_Text value, without the trailing '(one item: ...)' style notes."""
    if label is not None:
        row = re.sub(r'\D', '', ref)
        cell(ws, f'A{row}', label)
    value = cell(ws, ref)
    return re.split(r'\s{3,}\(', value)[0].strip()


def rows(ws, first, last, cols):
    return [[cell(ws, f'{c}{r}') for c in cols] for r in range(first, last + 1)]


def write(name, data):
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / name).write_text(json.dumps(data, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')
    print('wrote', (OUT / name).relative_to(ROOT))


def footer(ws, ref):
    return cell(ws, ref)


# --------------------------------------------------------------------------- aptitude
def aptitude():
    wb = book('aptitude/Aptitude_Report_Backend_Final.xlsx')
    sc, am, sm, rt = wb['Scoring'], wb['Aptitude_Meaning'], wb['Score_Meaning'], wb['Report_Text']
    cell(sc, 'A2', 'Aptitude')
    maxima = {name: m for name, m in rows(sc, 3, 7, 'AB')}
    cell(sc, 'A10', 'Aptitude')
    bands = {}
    for name, band, lo, hi in rows(sc, 11, 35, 'ABCD'):
        bands.setdefault(name, []).append({'band': band, 'min': lo, 'max': hi})
    cell(sm, 'D1', 'For you')
    for_you = {}
    for _, name, band, line in rows(sm, 2, 26, 'ABCD'):
        for_you.setdefault(name, {})[band] = line
    cell(am, 'D1', 'What it means')
    subtests = []
    for order, letter, name, meaning in rows(am, 2, 6, 'ABCD'):
        assert [b['band'] for b in bands[name]] == BANDS, name
        subtests.append({
            'id': APTITUDE_IDS[name], 'name': name, 'letter': letter, 'max': maxima[name],
            'bands': bands[name], 'meaning': meaning, 'forYou': for_you[name],
        })
    write('aptitude.json', {
        'source': 'Aptitude_Report_Backend_Final.xlsx',
        'title': text(rt, 'B4', 'Title'),
        'howToRead': text(rt, 'B12'),
        'profileHeading': text(rt, 'B13'),
        'strengths': {
            'start': 'Your key strengths:',
            'none': text(rt, 'B19', 'Key strengths: if none'),
        },
        'build': {
            'start': 'Areas to build:',
            'end': text(rt, 'B21', 'Areas to build: sentence').split('{A}.', 1)[1].strip(),
            'none': text(rt, 'B22', 'Areas to build: if none'),
        },
        'cardsHeading': text(rt, 'B25'),
        'remember': text(rt, 'B28', 'Closing box (end of page 3)'),
        'footer': footer(rt, 'B30'),
        'subtests': subtests,
    })


# --------------------------------------------------------------------------- interest
def interest():
    wb = book('interest/Interest_Report_Backend_Final.xlsx')
    sc, im, sm, rt = wb['Scoring'], wb['Interest_Meaning'], wb['Score_Meaning'], wb['Report_Text']
    cell(sc, 'A2', 'Interest')
    maxima = {name: hi for name, lo, hi in rows(sc, 3, 9, 'ABC')}
    cell(sc, 'A12', 'Rank')
    preferences = [p for _, p in rows(sc, 13, 15, 'AB')]
    cell(sm, 'D1', 'For you')
    for_you = {}
    for _, name, pref, line in rows(sm, 2, 22, 'ABCD'):
        for_you.setdefault(name, {})[pref] = line
    cell(im, 'C1', 'What it means')
    areas = [
        {'symbol': INTEREST_SYMBOLS[name], 'name': name, 'max': maxima[name], 'meaning': meaning, 'forYou': for_you[name]}
        for _, name, meaning in rows(im, 2, 8, 'ABC')
    ]
    top = text(rt, 'B18', 'Top interest areas: sentence')
    write('interest.json', {
        'source': 'Interest_Report_Backend_Final.xlsx',
        'title': text(rt, 'B4', 'Title'),
        'howToRead': text(rt, 'B12'),
        'profileHeading': text(rt, 'B13'),
        'preferences': preferences,
        'top': {
            'start': 'Top interest areas:',
            'endOnePage': top.split('{C}.', 1)[1].strip(),
            'endManyPages': top.split('{C}.', 1)[1].strip().replace('The next page explains', 'The next pages explain'),
            'none': text(rt, 'B19', 'Top interest areas: if none'),
        },
        'cardsHeading': text(rt, 'B21'),
        'remember': text(rt, 'B24', 'Closing box (end of the last page)'),
        'areas': areas,
    })


# --------------------------------------------------------------------------- personality
def personality():
    wb = book('personality/Personality_Report_Backend_Final_225.xlsx')
    norm, tm, sm, rt = wb['Raw to Stanine Norm'], wb['Trait_Meaning'], wb['Score_Meaning'], wb['Report_Text']
    cell(norm, 'A4', 'Raw Score')
    raw_band = rows(norm, 5, 33, 'AC')
    bands = []
    for raw, band in raw_band:
        if bands and bands[-1]['band'] == band:
            bands[-1]['max'] = raw
        else:
            bands.append({'band': band, 'min': raw, 'max': raw})
    assert [b['band'] for b in bands] == BANDS and bands[0]['min'] == 0 and bands[-1]['max'] == 28, bands
    cell(sm, 'D1', 'For you')
    for_you = {}
    for _, name, band, line in rows(sm, 2, 76, 'ABCD'):
        for_you.setdefault(name, {})[band] = line
    cell(tm, 'D1', 'What it means')
    traits = [
        {'code': code, 'name': name, 'meaning': meaning, 'forYou': for_you[name]}
        for _, name, code, meaning in rows(tm, 2, 16, 'ABCD')
    ]
    write('personality.json', {
        'source': 'Personality_Report_Backend_Final_225.xlsx',
        'title': text(rt, 'B4', 'Title'),
        'howToRead': text(rt, 'B13'),
        'profileHeading': text(rt, 'B14'),
        'max': 28,
        'bands': bands,
        'strongest': {'start': text(rt, 'B20', 'Strongest styles: start'), 'none': text(rt, 'B22', 'Strongest styles: if none')},
        'quieter': {
            'start': text(rt, 'B24', 'Quieter styles: start'),
            'end': text(rt, 'B25', 'Quieter styles: end'),
            'none': text(rt, 'B26', 'Quieter styles: if none'),
        },
        'cardsHeading': text(rt, 'B29').split('  (')[0].strip(),
        'remember': text(rt, 'B31', 'Closing box (end of page 5)'),
        'traits': traits,
    })
    epps_items(wb)


def epps_items(wb):
    """Regenerates the EPPS item file from the workbook's 225-item key."""
    ws, auto = wb['225-Item Long EPPS'], wb['Auto-Scoring Sheet']
    cell(ws, 'A4', 'Item No.')
    cell(ws, 'E4', 'Trait A (Need)')
    code = lambda s: re.search(r'\((\w+)\)', s).group(1)
    path = ROOT / 'src' / 'instruments' / 'content' / 'personality.json'
    current = json.loads(path.read_text(encoding='utf-8'))
    items = []
    for no, _, a, b, ta, tb, _, note in rows(ws, 5, 229, 'ABCDEFGH'):
        assert no == len(items) + 1
        items.append({
            'id': no,
            'scored': note == 'Scored Item',
            'options': [
                {'key': 'A', 'text': ' '.join(a.split()), 'scale': code(ta)},
                {'key': 'B', 'text': ' '.join(b.split()), 'scale': code(tb)},
            ],
        })
    cell(auto, 'H23', 'Pair #')
    pairs = [[orig, rep] for _, orig, rep in rows(auto, 24, 38, 'HIJ')]
    for orig, rep in pairs:
        assert not items[rep - 1]['scored'] and items[orig - 1]['scored'], (orig, rep)
    current['items'] = items
    current['consistencyPairs'] = pairs
    current['notes'] = 'Generated from Personality_Report_Backend_Final_225.xlsx by scripts/import-report-config.py. 210 scored items (28 per trait); the second item of each consistency pair is a repeat and only feeds the consistency score.'
    path.write_text(json.dumps(current, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')
    print('wrote', path.relative_to(ROOT))


# --------------------------------------------------------------------------- stream
def stream():
    wb = book('Stream_Recommendation_Engine_v1.0.xlsx')
    norms, weights, rules, texts = wb['Norms'], wb['Weights'], wb['Rules'], wb['Texts']

    cell(norms, 'A4', 'Test')
    assert rows(norms, 4, 4, 'BCDEF')[0] == BANDS
    aptitude_norms = {name.lower(): {'starts': [lo, ba, av, aa, hi], 'max': mx} for name, lo, ba, av, aa, hi, mx in rows(norms, 5, 9, 'ABCDEFG')}
    cell(norms, 'A11', 'Band points (0-100)')
    band_points = rows(norms, 11, 11, 'BCDEF')[0]
    cell(norms, 'A14', 'EPPS (all traits)')
    epps_starts = rows(norms, 14, 14, 'BCDEF')[0]

    cell(weights, 'A3', 'Aptitude weights')
    apt_cols = [c.lower() for c in rows(weights, 3, 3, 'BCDEF')[0]]
    cell(weights, 'A11', 'Interest weights')
    int_cols = rows(weights, 11, 11, 'BCDEFGH')[0]
    cell(weights, 'A19', 'Aptitude share in Fit')
    aptitude_share = cell(weights, 'B19')

    cell(rules, 'A4', 'Best Fit starts at')
    best, good, moderate = cell(rules, 'B4'), cell(rules, 'B5'), cell(rules, 'B6')
    cell(rules, 'A12', 'Stream')
    assert rows(rules, 12, 12, 'BCDEF')[0] == BANDS

    cell(texts, 'A3', 'Stream')
    streams = []
    for i in range(5):
        name = cell(weights, f'A{4 + i}')
        aw = rows(weights, 4 + i, 4 + i, 'BCDEF')[0]
        iw = rows(weights, 12 + i, 12 + i, 'BCDEFGH')[0]
        caps = rows(rules, 13 + i, 13 + i, 'BCDEFG')[0]
        streams.append({
            'name': name,
            'aptitudeWeights': dict(zip(apt_cols, aw)),
            'interestWeights': dict(zip(int_cols, iw)),
            'numericalCap': dict(zip(BANDS, caps[:5])),
            'leaveOutAtNumericalPoints': caps[5],
            'meaning': cell(texts, f'B{4 + i}'),
            'subjects': cell(texts, f'C{4 + i}'),
        })
        assert sum(aw) == 100 and sum(iw) == 100, name

    cell(texts, 'A11', 'Aptitude')
    aptitude_lines = {name.lower(): {'strong': s, 'weak': w} for name, s, w in rows(texts, 12, 16, 'ABC')}
    cell(texts, 'A19', 'EPPS trait')
    stream_cols = rows(texts, 19, 19, 'FGHIJ')[0]
    assert [c.replace('Relevance: ', '') for c in stream_cols] == [s['name'] for s in streams]
    epps_lines = []
    for r in rows(texts, 20, 33, 'ABDEFGHIJ'):
        trait, side, strong, weak, *rel = r
        epps_lines.append({
            'trait': trait, 'favourable': side, 'strong': strong, 'weak': weak,
            'relevance': {s['name']: v for s, v in zip(streams, rel)},
        })

    cell(rules, 'A28', "Interest 'borderline' if 3rd and 4th raw scores differ by <=")
    write('stream.json', {
        'source': 'Stream_Recommendation_Engine_v1.0.xlsx',
        'version': '1.0',
        'bands': BANDS,
        'bandPoints': band_points,
        'aptitudeNorms': aptitude_norms,
        'eppsStarts': epps_starts,
        'aptitudeShare': aptitude_share,
        'fitBands': {'best': best, 'good': good, 'moderate': moderate},
        'capValues': {'None': 100, 'Good': best - 1, 'Moderate': good - 1, 'Low': moderate - 1},
        'interestBorderlineGap': cell(rules, 'B28'),
        'consistencyMinimum': cell(rules, 'B29', None),
        'commerceTieGap': cell(rules, 'B30'),
        'rankPoints': [cell(rules, 'B31'), cell(rules, 'B32'), cell(rules, 'B33')],
        'aptitudeLineMinWeight': cell(rules, 'B34'),
        'page2MinimumFit': good,
        'streams': streams,
        'aptitudeLines': aptitude_lines,
        'eppsLines': epps_lines,
        # Wording that lives in the workbook's formulas (sheets Lines and Output).
        'lines': {
            'interestMatch': 'Your top interests ({list}) match this stream.',
            'interestNoMatch': 'None of your top 3 interests is directly linked to this stream, so explore it carefully with your counsellor.',
            'noStandout': 'No clear standout from the test results for this stream.',
            'noCaution': 'No major caution from the test results.',
            'bestFitOne': 'Your best-fit stream: {A}.',
            'bestFitTwo': 'Your best-fit streams: {A} and {B}.',
            'noClearFit': 'No stream shows a clear fit yet. Please discuss your results with your counsellor.',
            'noGoodFit': 'No stream reached Good Fit. Please discuss your results with your counsellor.',
        },
        # Report wording taken from the sample report (docs/sample_report.pdf).
        'title': 'Stream Recommendation',
        'howToRead': 'We combined your interest, aptitude and personality results to see which streams suit you best after Class 10. A stream fits well when what you enjoy, what you do well and how you like to work all point the same way. Use it to understand yourself, and talk it through with your counsellor.',
        'profileHeading': 'YOUR STREAM FIT PROFILE',
        'nextPage': 'The next page explains what each stream means for you.',
        'cardsHeading': 'WHAT YOUR BEST-FIT STREAMS MEAN',
        'remember': cell(texts, 'B39'),
    })


if __name__ == '__main__':
    aptitude()
    interest()
    personality()
    stream()
