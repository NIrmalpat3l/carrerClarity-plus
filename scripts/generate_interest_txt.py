import pypdfium2 as pdfium
import re
import os

os.makedirs('question_bank/txt_format', exist_ok=True)

factor_full_names = {
    'A': 'Mechanical',
    'B': 'Business',
    'C': 'Scientific',
    'D': 'Aesthetic',
    'E': 'Social',
    'F': 'Clerical',
    'G': 'Outdoor'
}

doc = pdfium.PdfDocument('docs/interest/Interest Inventory - Raghuraj Pal Singh.pdf')

def extract_col_lines(page):
    w, h = page.get_size()
    tp = page.get_textpage()
    n = tp.count_rects()
    words = []
    for i in range(n):
        r = tp.get_rect(i)
        t = tp.get_text_bounded(*r).strip()
        if t:
            words.append((r, t))
            
    cols = {'left': [], 'right': []}
    for r, t in words:
        if r[0] < 300:
            cols['left'].append((r, t))
        else:
            cols['right'].append((r, t))
            
    def lines_from_words(w_list):
        w_list.sort(key=lambda w: (-w[0][3], w[0][0]))
        lines = []
        for r, t in w_list:
            placed = False
            for line in lines:
                if abs(line['y'] - r[3]) < 4:
                    line['words'].append((r, t))
                    placed = True
                    break
            if not placed:
                lines.append({'y': r[3], 'words': [(r, t)]})
        res = []
        for line in lines:
            line['words'].sort(key=lambda w: w[0][0])
            res.append(" ".join(w[1] for w in line['words']))
        return res

    return lines_from_words(cols['left']), lines_from_words(cols['right'])

all_lines = []
for p in range(1, len(doc)):
    ll, rl = extract_col_lines(doc[p])
    all_lines.extend(ll)
    all_lines.extend(rl)

# Let's clean up and parse all 168 items
items = {}
curr_id = None

# Filter out headers
cleaned_lines = []
for l in all_lines:
    if "Interest Record" in l:
        continue
    # Fix known OCR typos on question numbers
    l = re.sub(r'^[Ss]0\.', '50.', l)
    l = re.sub(r'^[Ss]1\.', '51.', l)
    l = re.sub(r'^10\.\s*\(E\)', '110. (E)', l)
    l = re.sub(r'^[l\|]16\.', '116.', l)
    l = re.sub(r'^[l\|]17\.', '117.', l)
    cleaned_lines.append(l)

# Let's parse
i = 0
while i < len(cleaned_lines):
    line = cleaned_lines[i]
    m = re.match(r'^(\d+)[\.\s]+(?:\(([A-G])\))?\s*(.*)', line)
    if m:
        qid = int(m.group(1))
        f1 = m.group(2)
        t1 = m.group(3).strip()
        if not f1:
            mf = re.search(r'\(([A-G])\)\s*(.*)', t1)
            if mf:
                f1 = mf.group(1)
                t1 = mf.group(2).strip()
        
        # Second line
        if i + 1 < len(cleaned_lines):
            l2 = cleaned_lines[i+1]
            if not re.match(r'^\d+[\.\s]', l2):
                m2 = re.match(r'^(?:\(([A-G])\))?\s*(.*)', l2)
                f2 = m2.group(1) if m2 else None
                t2 = m2.group(2).strip() if m2 else l2
                if not f2:
                    mf2 = re.search(r'\(([A-G])\)\s*(.*)', t2)
                    if mf2:
                        f2 = mf2.group(1)
                        t2 = mf2.group(2).strip()
                
                # Check if t2 continues to next line
                if i + 2 < len(cleaned_lines) and not re.match(r'^\d+[\.\s]', cleaned_lines[i+2]) and not re.match(r'^\([A-G]\)', cleaned_lines[i+2]):
                    t2 += " " + cleaned_lines[i+2]
                    i += 1
                    
                items[qid] = {
                    'opt1_factor': f1,
                    'opt1_text': t1,
                    'opt2_factor': f2,
                    'opt2_text': t2
                }
                i += 2
                continue
    i += 1

print(f"Total parsed interest items: {len(items)}")
missing = [x for x in range(1, 169) if x not in items]
print(f"Missing IDs: {missing}")

# Write to text file
with open('question_bank/txt_format/interest_inventory_pairs.txt', 'w', encoding='utf-8') as f:
    f.write("RAGHURAJ PAL SINGH INTEREST RECORD - QUESTION ANSWER PAIRS\n")
    f.write("Instructions: For each pair of activities, choose the one you like more.\n")
    f.write("Factor Legend:\n")
    for k, v in factor_full_names.items():
        f.write(f"  ({k}) = {v}\n")
    f.write("=" * 80 + "\n\n")
    
    for qid in range(1, 169):
        if qid in items:
            it = items[qid]
            f1, t1 = it['opt1_factor'], it['opt1_text']
            f2, t2 = it['opt2_factor'], it['opt2_text']
            fn1 = factor_full_names.get(f1, f1)
            fn2 = factor_full_names.get(f2, f2)
            f.write(f"Pair {qid:03d}:\n")
            f.write(f"  Option A: {t1}  [Factor: {fn1} ({f1})]\n")
            f.write(f"  Option B: {t2}  [Factor: {fn2} ({f2})]\n\n")
        else:
            f.write(f"Pair {qid:03d}: [MISSING]\n\n")

print("Wrote question_bank/txt_format/interest_inventory_pairs.txt")

