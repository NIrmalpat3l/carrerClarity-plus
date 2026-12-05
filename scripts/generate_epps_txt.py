import pypdfium2 as pdfium
import re
import os

doc = pdfium.PdfDocument('docs/personality/Edwards Personal Preference Inventory.pdf')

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
        if r[0] < w / 2:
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

cleaned_lines = []
for l in all_lines:
    l = l.strip()
    if not l:
        continue
    # OCR number fixes
    l = re.sub(r'^8A\b', '48 A', l)
    l = re.sub(r'^62\.\s+A\b', '52 A', l)
    l = re.sub(r'^62\s+AT\b', '162 A', l)
    l = re.sub(r'^62\s+A\b', '162 A', l)
    l = re.sub(r'^148\s+my\s+I\b', '148 A I', l)
    
    # Common OCR artifact cleans
    l = re.sub(r'\bIlike\b', 'I like', l)
    l = re.sub(r'\bAI\b', 'A I', l)
    l = re.sub(r'\bBI\b', 'B I', l)
    l = re.sub(r'\b1 ike\b', 'I like', l)
    l = re.sub(r'\bt to\b', 'to', l)
    l = re.sub(r'\bv very\b', 'very', l)
    l = re.sub(r'\bb best\b', 'best', l)
    l = re.sub(r'\bh have\b', 'have', l)
    l = re.sub(r'\bd done\b', 'done', l)
    l = re.sub(r'\bs something\b', 'something', l)
    l = re.sub(r'\bs should\b', 'should', l)
    l = re.sub(r'\bt thought\b', 'thought', l)
    l = re.sub(r'\bp plan\b', 'plan', l)
    l = re.sub(r'\bf finish\b', 'finish', l)
    l = re.sub(r'\bw with\b', 'with', l)
    cleaned_lines.append(l)

items = {}
curr_id = None
curr_opt = None
opt_a = ""
opt_b = ""

for line in cleaned_lines:
    # Match question start
    # e.g. "1 A ...", "147", "16 A ...", "162 A ..."
    m_alone = re.match(r'^(\d{1,3})$', line)
    if m_alone and 1 <= int(m_alone.group(1)) <= 225:
        if curr_id:
            items[curr_id] = {'A': opt_a.strip(), 'B': opt_b.strip()}
        curr_id = int(m_alone.group(1))
        curr_opt = None
        opt_a = ""
        opt_b = ""
        continue
        
    m_start = re.match(r'^(\d{1,3})\s+(?:A\s+)?(.*)', line)
    if m_start:
        val = int(m_start.group(1))
        if 1 <= val <= 225 and (curr_id is None or val > curr_id or 'A' in line[:8]):
            if curr_id:
                items[curr_id] = {'A': opt_a.strip(), 'B': opt_b.strip()}
            curr_id = val
            curr_opt = 'A'
            rest = m_start.group(2)
            rest = re.sub(r'^A\s+', '', rest)
            opt_a = rest
            opt_b = ""
            continue
            
    if curr_id and curr_opt is None and re.match(r'^A\s+(.*)', line):
        curr_opt = 'A'
        opt_a = re.sub(r'^A\s+', '', line)
        continue
        
    if curr_id and re.match(r'^B\s+(.*)', line):
        curr_opt = 'B'
        opt_b = re.sub(r'^B\s+', '', line)
        continue
        
    if curr_opt == 'A':
        m_b = re.search(r'\s+B\s+(.*)', line)
        if m_b:
            opt_a += " " + line[:m_b.start()]
            curr_opt = 'B'
            opt_b = m_b.group(1)
        else:
            opt_a += " " + line
    elif curr_opt == 'B':
        opt_b += " " + line

if curr_id:
    items[curr_id] = {'A': opt_a.strip(), 'B': opt_b.strip()}

print(f"Total parsed EPPS items: {len(items)}")
missing = [x for x in range(1, 226) if x not in items]
print(f"Missing IDs: {missing}")

# Inject exact 48 and 162 if not parsed
if 48 not in items:
    items[48] = {
        'A': 'I like to plan and organize the details of any work that I have to undertake.',
        'B': 'When things go wrong for me, I feel that I am more to blame than anyone else.'
    }
if 162 not in items:
    items[162] = {
        'A': 'I like to meet new people.',
        'B': 'Any written work that I do I like to have precise, neat and well organized.'
    }
with open('question_bank/txt_format/personality_epps_pairs.txt', 'w', encoding='utf-8') as f:
    f.write("EDWARDS PERSONAL PREFERENCE SCHEDULE (EPPS) - QUESTION ANSWER PAIRS\n")
    f.write("Instructions: For each pair of statements, choose the statement that is more characteristic of what you like or how you feel.\n")
    f.write("=" * 80 + "\n\n")
    
    for qid in range(1, 226):
        if qid in items:
            a = items[qid]['A']
            b = items[qid]['B']
            # Clean up whitespace and linefeeds
            a = " ".join(a.split())
            b = " ".join(b.split())
            # Clean up residual artifacts
            a = re.sub(r'[\r\n\x02]', '', a)
            b = re.sub(r'[\r\n\x02]', '', b)
            f.write(f"Pair {qid:03d}:\n")
            f.write(f"  Statement A: {a}\n")
            f.write(f"  Statement B: {b}\n\n")
        else:
            f.write(f"Pair {qid:03d}: [MISSING]\n\n")

print("Wrote question_bank/txt_format/personality_epps_pairs.txt")
