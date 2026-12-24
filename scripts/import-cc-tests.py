"""
Builds the Career Clarity Plus RIASEC-60 and PPS-105 tests from their Word files in docs/.

    python scripts/import-cc-tests.py

Reads:
    docs/RIASEC/Career_Clarity_Plus_RIASEC60_Inventory_Booklet.docx
    docs/RIASEC/Career_Clarity_Plus_RIASEC60_Answer_Sheet_and_Key.docx
    docs/personality preference/Career_Clarity_Plus_Personal_Preference_Schedule-v5.docx
    docs/personality preference/Career_Clarity_Plus_PPS_Answer_Sheet_and_Key-v2.docx
    docs/Career_Clarity_Plus_Shuffled_Config_raisec60_epps.json   (the fixed display order)

Writes:
    src/instruments/content/riasec.json   (60 activities, rating scale, item -> scale key)
    src/instruments/content/pps.json      (105 pairs, option -> trait key)
    src/report/config/riasec.json         (interest levels, streams and career tracks, report wording)
    src/report/config/pps.json            (bands and report wording)

Students see the items in the fixed order from the shuffled config (the same order for
everyone). Answers are still stored by booklet item number and booklet A/B, so a PPS pair
shown flipped (flip_ab) is stored in booklet terms. The config's texts and traits are
checked against the booklets.

The booklet and the answer key are checked against each other (item codes, the
PPS hand-scoring matrix), so a typo in either stops the import.

Wording the documents don't provide (what each RIASEC type means, the PPS bands
and the Assertiveness texts) is written below, marked DRAFTED: review it with
the counsellor and edit it here, then rerun.
Needs: pip install python-docx
"""
import json
import re
import sys
from pathlib import Path

import docx
from docx.oxml.ns import qn

ROOT = Path(__file__).resolve().parent.parent
DOCS = ROOT / 'docs'
CONTENT = ROOT / 'src' / 'instruments' / 'content'
CONFIG = ROOT / 'src' / 'report' / 'config'

RIASEC = [
    ('R', 'REA', 'Realistic'),
    ('I', 'INV', 'Investigative'),
    ('A', 'ART', 'Artistic'),
    ('S', 'SOC', 'Social'),
    ('E', 'ENT', 'Enterprising'),
    ('C', 'CON', 'Conventional'),
]
PPS_TRAITS = ['ACH', 'DEF', 'ORD', 'EXH', 'AUT', 'AFF', 'INT', 'SUC', 'DOM', 'ABA', 'NUR', 'CHG', 'END', 'HET', 'ASS']


def fail(message):
    sys.exit(f'import-cc-tests: {message}')


def lines(path):
    """Paragraph texts and table rows ('cell | cell'), in document order."""
    out = []
    for el in docx.Document(DOCS / path).element.body.iterchildren():
        if el.tag == qn('w:p'):
            t = ''.join(n.text or '' for n in el.iter(qn('w:t'))).strip()
            if t:
                out.append(t)
        elif el.tag == qn('w:tbl'):
            for tr in el.iter(qn('w:tr')):
                cells = [' '.join(''.join(n.text or '' for n in p.iter(qn('w:t'))) for p in tc.iter(qn('w:p'))).strip() for tc in tr.iter(qn('w:tc'))]
                out.append(' | '.join(cells))
    return out


SHUFFLED = 'Career_Clarity_Plus_Shuffled_Config_raisec60_epps.json'
# The shuffled config calls Assertiveness 'AGG'; the PPS key calls it 'ASS'.
CONFIG_TRAITS = {'AGG': 'ASS'}


def norm(text):
    return re.sub(r'\s+', ' ', text.replace('\u2019', "'")).strip()


def shuffled():
    return json.loads((DOCS / SHUFFLED).read_text(encoding='utf-8'))


def write(path, data):
    path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')
    print(f'wrote {path.relative_to(ROOT)}')


# ----------------------------------------------------------------------------- RIASEC-60

def riasec():
    booklet = lines('RIASEC/Career_Clarity_Plus_RIASEC60_Inventory_Booklet.docx')
    key = lines('RIASEC/Career_Clarity_Plus_RIASEC60_Answer_Sheet_and_Key.docx')

    # Rating scale, from the directions: "0   Strongly Dislike (...)1   Dislike (...)..."
    scale_line = next((l for l in booklet if l.startswith('0') and 'Strongly Dislike' in l), None) or fail('rating scale not found in booklet')
    ratings = [{'key': k, 'text': t.strip()} for k, t in re.findall(r'([0-4])\s+([A-Za-z ]+?)\s*\(', scale_line)]
    if [r['key'] for r in ratings] != ['0', '1', '2', '3', '4']:
        fail(f'rating scale should be 0-4, found {ratings}')

    items = []
    for l in booklet:
        m = re.match(r'^(\d+)\.\[([RIASEC])(\d+)\](.+)$', l)
        if m:
            items.append({'id': int(m[1]), 'text': m[4].strip(), 'scale': m[2], 'code': f'{m[2]}{m[3]}'})
    if [i['id'] for i in items] != list(range(1, 61)):
        fail(f'expected booklet items 1-60, found {len(items)}')

    # Scoring key table: "1. | REA | R1 |  | 21. | ART | A1 | ..."
    by_code = {code: symbol for symbol, code, _ in RIASEC}
    keyed = {}
    for l in key:
        for n, scale, code in re.findall(r'(\d+)\. \| ([A-Z]{3}) \| ([RIASEC]\d+)', l):
            keyed[int(n)] = (by_code.get(scale), code)
    if len(keyed) != 60:
        fail(f'scoring key lists {len(keyed)} items, expected 60')
    for item in items:
        if keyed[item['id']] != (item['scale'], item['code']):
            fail(f"item {item['id']}: booklet says {item['scale']}/{item['code']}, key says {keyed[item['id']]}")

    # Interest levels: "33 – 40 | 82.5% – 100% | Very High | Strong core passion; ..."
    levels = []
    for l in key:
        m = re.match(r'^(\d+)\s*[–-]\s*(\d+) \| [^|]+ \| ([A-Za-z ]+) \| (.+)$', l)
        if m:
            levels.append({'level': m[3].strip(), 'min': int(m[1]), 'max': int(m[2]), 'counsellor': m[4].strip()})
    levels.sort(key=lambda b: b['min'])
    if [b['level'] for b in levels] != ['Very Low', 'Low', 'Moderate', 'High', 'Very High'] or levels[0]['min'] != 0 or levels[-1]['max'] != 40:
        fail(f'interest level table not as expected: {levels}')
    for a, b in zip(levels, levels[1:]):
        if b['min'] != a['max'] + 1:
            fail(f'interest levels leave a gap between {a} and {b}')

    # Streams and career tracks: "REA (Realistic) | PCM, ... | Robotics & Drones, ..."
    tracks = {}
    for l in key:
        m = re.match(r'^([A-Z]{3}) \(([A-Za-z]+)\) \| (.+?) \| (.+)$', l)
        if m and m[1] in by_code:
            tracks[by_code[m[1]]] = {'streams': m[3].strip(), 'careers': m[4].strip()}
    if sorted(tracks) != sorted(by_code.values()):
        fail(f'streams table should list all six scales, found {sorted(tracks)}')

    # Fixed display order: screen position -> booklet item.
    order = sorted(shuffled()['riasec_60'], key=lambda e: e['display_order'])
    if [e['display_order'] for e in order] != list(range(1, 61)) or sorted(e['master_num'] for e in order) != list(range(1, 61)):
        fail('shuffled config: RIASEC display order must cover 1-60 once each')
    by_id = {i['id']: i for i in items}
    for e in order:
        item = by_id[e['master_num']]
        if e['master_id'] != f"Q{item['id']}" or norm(e['text']) != norm(item['text']) or e['category_code'] != item['scale'] or e['item_code'] != item['code']:
            fail(f"shuffled config: RIASEC {e['master_id']} does not match booklet item {item['id']}")

    write(CONTENT / 'riasec.json', {
        'scales': [{'symbol': s, 'code': c, 'name': n} for s, c, n in RIASEC],
        'ratings': ratings,
        'displayOrder': [e['master_num'] for e in order],
        'items': [{'id': i['id'], 'text': i['text'], 'scale': i['scale']} for i in items],
    })

    write(CONFIG / 'riasec.json', {
        'source': 'Career Clarity Plus Career Interest Schedule (RIASEC-60)',
        'title': 'Career Interest Profile (RIASEC)',
        'howToRead': (
            'This test looks at 6 interest types, using how much you would enjoy 60 work activities. Each score is out of 40, '
            'and your three highest types make your Holland code. Interests show what you enjoy, so use this to understand '
            'yourself, and talk it through with your counsellor.'
        ),
        'max': 40,
        'levels': levels,
        # DRAFTED: student-facing wording for each level, adapted from the key's counselling notes.
        'forYou': {
            'Very High': 'This is one of your strongest interests. Careers in this area are worth putting at the centre of your stream and degree choices.',
            'High': 'You clearly enjoy this kind of work. It can be a main or second direction when you choose your stream and career.',
            'Moderate': 'You enjoy this kind of work in some situations. It can support your main interests, for example as a skill or a side role.',
            'Low': 'This kind of work does not appeal to you much right now, so careers built mainly around it may not hold your interest.',
            'Very Low': 'You dislike this kind of work at present. Fields where most of the day goes on these activities are best avoided.',
        },
        'code': {
            'lead': 'Your Holland code:',
            'end': 'The next page explains each of these.',
            'none': 'No interest type has a score above 0, so no Holland code can be given. Please talk it through with your counsellor.',
        },
        'cardsHeading': 'Your Holland code',
        'remember': (
            'Remember: these results come from your interests only. Abilities, values, personality and opportunities matter too, '
            'so use this as a guide for discussion with your counsellor, not a final answer.'
        ),
        'types': [
            {
                'symbol': s,
                'name': n,
                # DRAFTED: plain descriptions of the six Holland types.
                'meaning': {
                    'R': 'Realistic interests are about working with your hands, tools, machines and the outdoors. People with strong Realistic interests like building, fixing and operating things, and seeing a practical result from their work.',
                    'I': 'Investigative interests are about finding out how and why things work. People with strong Investigative interests like research, experiments, data and solving hard problems with logic.',
                    'A': 'Artistic interests are about creating and expressing ideas. People with strong Artistic interests like design, writing, music, film and other work where they can be original.',
                    'S': "Social interests are about helping, teaching and caring for people. People with strong Social interests like guiding others, working in teams and making a difference in people's lives.",
                    'E': 'Enterprising interests are about leading, persuading and building things that grow. People with strong Enterprising interests like starting projects, selling ideas, taking decisions and managing people.',
                    'C': 'Conventional interests are about organising, checking and keeping things accurate. People with strong Conventional interests like clear systems, records, numbers and making sure work is done correctly.',
                }[s],
                **tracks[s],
            }
            for s, _, n in RIASEC
        ],
    })


# ----------------------------------------------------------------------------- PPS-105

def pps():
    booklet = lines('personality preference/Career_Clarity_Plus_Personal_Preference_Schedule-v5.docx')
    key = lines('personality preference/Career_Clarity_Plus_PPS_Answer_Sheet_and_Key-v2.docx')

    pairs = {}
    current = None
    for l in booklet:
        m = re.match(r'^(\d+)\.A(.+)$', l)
        if m:
            current = int(m[1])
            pairs[current] = {'A': m[2].strip()}
            continue
        m = re.match(r'^B(.+)$', l)
        if m and current is not None and 'B' not in pairs[current]:
            pairs[current]['B'] = m[1].strip()
    if sorted(pairs) != list(range(1, 106)) or any(len(p) != 2 for p in pairs.values()):
        fail(f'expected 105 A/B pairs in the booklet, found {len(pairs)}')

    # Scoring key: "1. | ACH | DEF |  | 36. | ORD | CHG | ..."
    keyed = {}
    for l in key:
        for n, a, b in re.findall(r'(\d+)\. \| ([A-Z]{3}) \| ([A-Z]{3})', l):
            keyed[int(n)] = (a, b)
    if sorted(keyed) != list(range(1, 106)):
        fail(f'scoring key lists {len(keyed)} items, expected 105')

    # Hand-scoring matrix: row trait = choice A, column trait = choice B, cell "15A  B" = item 15.
    names = {}
    matrix = {}
    for l in key:
        m = re.match(r'^(\d+)\. ([A-Z]{3}) \(([A-Za-z]+)\) \| (.+)$', l)
        if not m:
            continue
        row = m[2]
        names[row] = m[3]
        for col, cell in zip(PPS_TRAITS, m[4].split(' | ')):
            n = re.match(r'^(\d+)A\s+B$', cell.strip())
            if n:
                matrix[int(n[1])] = (row, col)
    if [t for t in PPS_TRAITS if t not in names]:
        fail(f'matrix rows missing for {[t for t in PPS_TRAITS if t not in names]}')
    if matrix != keyed:
        diff = sorted(n for n in set(matrix) | set(keyed) if matrix.get(n) != keyed.get(n))
        fail(f'scoring key and hand-scoring matrix disagree on items {diff}')
    for a, b in keyed.values():
        if a not in PPS_TRAITS or b not in PPS_TRAITS or a == b:
            fail(f'bad trait pair {a}/{b}')
    # Every trait is paired once with every other: 14 appearances each.
    for t in PPS_TRAITS:
        appearances = sum(t in pair for pair in keyed.values())
        if appearances != 14:
            fail(f'{t} appears in {appearances} pairs, expected 14')

    # Fixed display order. A flipped pair shows booklet B as screen option A; the answer is still stored as booklet A/B.
    order = sorted(shuffled()['epps_105'], key=lambda e: e['display_order'])
    if [e['display_order'] for e in order] != list(range(1, 106)) or sorted(e['master_num'] for e in order) != list(range(1, 106)):
        fail('shuffled config: PPS display order must cover 1-105 once each')
    for e in order:
        n = e['master_num']
        screen = [e['display_a'], e['display_b']]
        if [s['export_value_if_picked'] for s in screen] != (['B', 'A'] if e['flip_ab'] else ['A', 'B']):
            fail(f"shuffled config: P{n} export values don't match flip_ab")
        for s in screen:
            side = s['export_value_if_picked']
            trait = keyed[n][0 if side == 'A' else 1]
            if norm(s['text']) != norm(pairs[n][side]) or CONFIG_TRAITS.get(s['trait_code'], s['trait_code']) != trait:
                fail(f'shuffled config: P{n} option {side} does not match the booklet')
    for t in PPS_TRAITS:
        shown_first = sum(keyed[e['master_num']][1 if e['flip_ab'] else 0] == t for e in order)
        if shown_first != 7:
            fail(f'shuffled config: {t} is screen option A {shown_first} times, expected 7')

    write(CONTENT / 'pps.json', {
        'scales': [{'symbol': t, 'name': names[t]} for t in PPS_TRAITS],
        'displayOrder': [{'id': e['master_num'], 'flip': e['flip_ab']} for e in order],
        'items': [
            {'id': n, 'options': [{'key': 'A', 'text': pairs[n]['A'], 'scale': keyed[n][0]}, {'key': 'B', 'text': pairs[n]['B'], 'scale': keyed[n][1]}]}
            for n in range(1, 106)
        ],
    })

    write(CONFIG / 'pps.json', {
        'source': 'Career Clarity Plus Personal Preference Schedule (PPS-105)',
        'title': 'Personal Preference Profile',
        'howToRead': (
            'This test looks at 15 personal needs and preferences, using 105 pairs of statements. There are no strengths or '
            'weaknesses here, and no score is good or bad. Each score is out of 14 and only shows how strongly a style shows up '
            'for you. Use it to understand yourself, and talk it through with your counsellor.'
        ),
        'max': 14,
        # DRAFTED: the key gives no bands. These scale the EPPS report's bands (0-4, 5-10, 11-18, 19-24, 25-28 out of 28)
        # to 14 points. Replace them when the counsellor's PPS norms are available.
        'bands': [
            {'band': 'Low', 'min': 0, 'max': 2},
            {'band': 'Below Average', 'min': 3, 'max': 5},
            {'band': 'Average', 'min': 6, 'max': 9},
            {'band': 'Above Average', 'min': 10, 'max': 12},
            {'band': 'High', 'min': 13, 'max': 14},
        ],
        'cardsHeading': 'What your styles mean',
        'remember': (
            'Remember: this report comes from personality results only. Interests, abilities, values and opportunities matter too, '
            'so use this as a guide for discussion with your counsellor, not a final answer.'
        ),
        # Traits shared with the EPPS reuse its wording (src/report/config/personality.json). Assertiveness is new to the PPS.
        'extraTraits': [
            {
                'code': 'ASS',
                'name': names['ASS'],
                # DRAFTED
                'meaning': (
                    'Assertiveness means standing up for yourself and for what is fair: saying clearly when you disagree, speaking up '
                    'about unfair treatment and defending your ideas. In your career, it shows how you handle disagreements, '
                    'negotiations and moments when you need to hold your ground.'
                ),
                'forYou': {
                    'Low': 'You rarely push back, even when something seems unfair. This keeps things calm, but practise saying clearly what you need, especially in group work.',
                    'Below Average': 'You speak up less than most people when you disagree. Practise stating your view calmly and firmly when it matters.',
                    'Average': 'You can stand up for yourself when needed without being harsh. You handle disagreements in a balanced way.',
                    'Above Average': 'You speak up about unfairness more readily than most people. This helps in debates, leadership and negotiation, but choose a calm tone in teams.',
                    'High': 'You stand up strongly for yourself and for what you think is right. This is a strength in law, leadership and negotiation, so practise staying calm and polite when you disagree.',
                },
            }
        ],
    })


if __name__ == '__main__':
    riasec()
    pps()
