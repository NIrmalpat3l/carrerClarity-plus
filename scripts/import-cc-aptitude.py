"""
Builds the Career Clarity Plus Aptitude Test (71 items, 5 timed sections) from its Word booklet.

    python scripts/import-cc-aptitude.py

Reads:
    docs/aptitude/Career_Clarity_Plus_Aptitude_Assessment_Booklet-v6.docx

Writes:
    src/instruments/content/aptitude.json   (sections, directions, examples, items, answer key)
    public/media/aptitude/qNN.png           (the diagrams for Q17 and Q42-Q53)

Item ids are the booklet's question numbers (1-71), which are also the export columns
Q1..Q71. The diagrams already show the question and the labelled options A-D, so those
items have an image and options without text.

The answer key at the end of the booklet is checked against the items (every item
has a key, every key is one of the item's options), so a typo in either stops the import.
Needs: pip install python-docx
"""
import json
import re
import shutil
import sys
from pathlib import Path

import docx
from docx.oxml.ns import qn

ROOT = Path(__file__).resolve().parent.parent
BOOKLET = ROOT / 'docs' / 'aptitude' / 'Career_Clarity_Plus_Aptitude_Assessment_Booklet-v6.docx'
CONTENT = ROOT / 'src' / 'instruments' / 'content' / 'aptitude.json'
MEDIA = ROOT / 'public' / 'media' / 'aptitude'

# id, booklet title, first item, last item, minutes. Must match src/instruments/catalog.ts.
SECTIONS = [
    ('perceptual', 'Perceptual Speed', 1, 17, 4.0),
    ('numerical', 'Numerical Ability', 18, 29, 7.5),
    ('verbal', 'Verbal Ability', 30, 41, 8.0),
    ('spatial', 'Spatial Ability', 42, 53, 6.5),
    ('abstract', 'Abstract Reasoning', 54, 71, 10.5),
]
SAME_DIFF = range(1, 17)


def fail(message):
    sys.exit(f'import-cc-aptitude: {message}')


def clean(text):
    text = text.replace('\u2212', '-').replace('\u00a0', ' ')
    return re.sub(r'[ \t]+', ' ', text).strip()


def split_options(block, keys):
    """'A) 405    B) 425 ...' -> [(key, text)]."""
    parts = re.split(r'(?:^|(?<=\s))([%s])\)\s+' % ''.join(keys), block)
    if parts[0].strip():
        fail(f'text before the first option: {block!r}')
    found = [(parts[i], clean(parts[i + 1])) for i in range(1, len(parts), 2)]
    if [k for k, _ in found] != list(keys):
        fail(f'expected options {keys}, got {[k for k, _ in found]} in {block!r}')
    return found


def parse_item(number, cell):
    lines = [l for l in cell.split('\n') if l.strip()]
    if number in SAME_DIFF:
        keys = 'SD'
    elif 18 <= number <= 29:
        keys = 'ABCDE'
    else:
        keys = 'ABCD'
    first = next((i for i, l in enumerate(lines) if re.match(r'\s*[%s]\)\s' % keys[0], l)), None)
    if first is None:
        fail(f'Q{number}: no options found')
    if number in SAME_DIFF:
        # Spacing can be the very difference being tested ("BlueStar" vs "Blue Star"): keep it as printed.
        prompt = '\n'.join(l.strip() for l in lines[:first])
    else:
        prompt = '\n'.join(clean(l) for l in lines[:first])
    options = split_options('\n'.join(lines[first:]), keys)
    return {'id': number, 'prompt': prompt, 'image': None, 'options': [{'key': k, 'text': t, 'image': None} for k, t in options]}


def main():
    if not BOOKLET.exists():
        fail(f'missing {BOOKLET}')
    document = docx.Document(BOOKLET)
    rels = {r.rId: r for r in document.part.rels.values()}

    items = {}
    examples = {s[0]: [] for s in SECTIONS}
    directions = {}
    key = {}
    images = {}  # item number -> image part
    pending_figure = None
    section = None

    for el in document.element.body.iterchildren():
        if el.tag == qn('w:p'):
            text = clean(''.join(n.text or '' for n in el.iter(qn('w:t'))))
            m = re.match(r'SECTION (\d): ', text)
            if m:
                section = SECTIONS[int(m.group(1)) - 1][0]
            if text.startswith('Directions:') and section and section not in directions:
                directions[section] = clean(text[len('Directions:'):])
            m = re.match(r'Q(\d+)\. ', text)
            if m:
                pending_figure = int(m.group(1))
            blips = list(el.iter(qn('a:blip')))
            if blips and pending_figure:
                images[pending_figure] = rels[blips[0].get(qn('r:embed'))].target_part
                pending_figure = None
        elif el.tag == qn('w:tbl'):
            rows = [[c for c in r.iter(qn('w:tc'))] for r in el.iter(qn('w:tr'))]

            def cell_text(c):
                # Line breaks inside a paragraph (w:br) separate the prompt from the options.
                def para(p):
                    out = []
                    for n in p.iter(qn('w:t'), qn('w:br'), qn('w:tab')):
                        out.append(n.text or '' if n.tag == qn('w:t') else '\n' if n.tag == qn('w:br') else '\t')
                    return ''.join(out)

                return '\n'.join(para(p) for p in c.iter(qn('w:p')))

            table = [[cell_text(c) for c in r] for r in rows]
            head = table[0][0].strip()
            if head.startswith('Example') and section:
                lines = [clean(l) for l in table[0][0].split('\n')[1:] if l.strip()]
                examples[section].append(lines)
            elif head == '#':
                for row in table[1:]:
                    n = int(row[0].strip())
                    items[n] = parse_item(n, row[1])
            elif head == 'Q#':
                for row in table[1:]:
                    for q, a in ((row[0], row[1]), (row[4], row[5])):
                        if q.strip():
                            key[int(q)] = a.strip().rstrip('*')

    MEDIA.mkdir(parents=True, exist_ok=True)
    for n, part in sorted(images.items()):
        name = f'q{n:02d}.png'
        (MEDIA / name).write_bytes(part.blob)
        items[n] = {
            'id': n,
            'prompt': None,
            'image': f'/media/aptitude/{name}',
            'options': [{'key': k, 'text': None, 'image': None} for k in 'ABCD'],
        }

    expected = list(range(1, 72))
    if sorted(items) != expected:
        fail(f'items found: {sorted(items)}')
    if sorted(key) != expected:
        fail(f'answer key covers {sorted(key)}')
    for n, item in items.items():
        if key[n] not in {o['key'] for o in item['options']}:
            fail(f'Q{n}: key {key[n]} is not an option')
        item['answer'] = key[n]
    if set(images) != {17, *range(42, 54)}:
        fail(f'diagrams found for {sorted(images)}')
    for s in SECTIONS:
        if s[0] not in directions:
            fail(f'no directions for {s[1]}')

    out = {
        'source': BOOKLET.name,
        'scoring': 'Q1-Q16: right minus wrong, floor 0. Q17-Q71: 1 point per correct answer.',
        'sections': [
            {
                'id': sid,
                'title': title,
                'first': first,
                'last': last,
                'minutes': minutes,
                'directions': directions[sid],
                'examples': examples[sid],
            }
            for sid, title, first, last, minutes in SECTIONS
        ],
        'items': [items[n] for n in expected],
    }
    CONTENT.write_text(json.dumps(out, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'wrote {CONTENT.relative_to(ROOT)} (71 items) and {len(images)} diagrams')


if __name__ == '__main__':
    main()
