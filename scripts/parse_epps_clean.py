import pypdfium2 as pdfium
import re
import os

doc = pdfium.PdfDocument('docs/personality/Edwards Personal Preference Inventory.pdf')

def extract_col_words(page):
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
    ll, rl = extract_col_words(doc[p])
    all_lines.extend(ll)
    all_lines.extend(rl)

print(f"Total EPPS reconstructed lines: {len(all_lines)}")

# Let's see: we want to group lines into items 1 to 225
# An item starts with a line containing a number (1-225) followed by 'A'
# Option B starts with 'B' or 'B I'
# Let's inspect
items = {}
curr_id = None
curr_opt = None
opt_a = ""
opt_b = ""

for line in all_lines:
    line = line.strip()
    if not line:
        continue
    # Normalize
    line = re.sub(r'\bIlike\b', 'I like', line)
    line = re.sub(r'\bAI\b', 'A I', line)
    line = re.sub(r'\bBI\b', 'B I', line)
    line = re.sub(r'\bundertake\b', 'undertake', line)
    
    # Check if starts a new question: e.g. "1 A I like...", "16 A ...", "3 3 A ...", "102 A ..."
    m_start = re.match(r'^(\d{1,3})\s+(?:A\s+)?(.*)', line)
    # Check if this line is an actual question start
    # To be a question start, number should be between 1 and 225
    if m_start and int(m_start.group(1)) <= 225 and ('A' in line[:8] or curr_id is None or int(m_start.group(1)) == (curr_id or 0) + 1):
        if curr_id:
            items[curr_id] = {'A': opt_a.strip(), 'B': opt_b.strip()}
        curr_id = int(m_start.group(1))
        curr_opt = 'A'
        rest = m_start.group(2)
        # remove leading 'A ' if present
        rest = re.sub(r'^A\s+', '', rest)
        opt_a = rest
        opt_b = ""
        continue
        
    # Check if starts option B: line starts with "B " or "B I "
    if curr_id and re.match(r'^B\s+(.*)', line):
        curr_opt = 'B'
        rest = re.sub(r'^B\s+', '', line)
        opt_b = rest
        continue
        
    # Continuation
    if curr_opt == 'A':
        # Check if B is embedded in the line: e.g. "... B I like ..."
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

print(f"Parsed {len(items)} items. Range: {min(items.keys())} to {max(items.keys())}")
missing = [x for x in range(1, 226) if x not in items]
print(f"Missing IDs: {missing}")

