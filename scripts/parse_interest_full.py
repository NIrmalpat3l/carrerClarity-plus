import pypdfium2 as pdfium
import re
import json

doc = pdfium.PdfDocument('docs/interest/Interest Inventory - Raghuraj Pal Singh.pdf')

factor_map = {
    'A': 'Mechanical',
    'B': 'Business',
    'C': 'Scientific',
    'D': 'Aesthetic',
    'E': 'Social',
    'F': 'Clerical',
    'G': 'Outdoor'
}

def extract_page_lines(page):
    textpage = page.get_textpage()
    n_rects = textpage.count_rects()
    words = []
    for i in range(n_rects):
        rect = textpage.get_rect(i)
        txt = textpage.get_text_bounded(*rect).strip()
        if txt:
            words.append((rect, txt))
            
    cols = {'left': [], 'right': []}
    for rect, txt in words:
        if rect[0] < 300:
            cols['left'].append((rect, txt))
        else:
            cols['right'].append((rect, txt))
            
    def build_lines(col_words):
        col_words.sort(key=lambda w: (-w[0][3], w[0][0]))
        lines = []
        for rect, txt in col_words:
            placed = False
            for line in lines:
                if abs(line['y'] - rect[3]) < 4:
                    line['words'].append((rect, txt))
                    placed = True
                    break
            if not placed:
                lines.append({'y': rect[3], 'words': [(rect, txt)]})
                
        res = []
        for line in lines:
            line['words'].sort(key=lambda w: w[0][0])
            line_str = " ".join(w[1] for w in line['words'])
            res.append(line_str)
        return res

    return build_lines(cols['left']), build_lines(cols['right'])

# Collect all column blocks
blocks = []
for p in range(1, len(doc)): # pages 2 to 8
    page = doc[p]
    ll, rl = extract_page_lines(page)
    blocks.append(ll)
    blocks.append(rl)

print(f"Total column blocks: {len(blocks)}")

# Let's parse items from lines
all_text = ""
for b in blocks:
    for line in b:
        if "Interest Record" in line:
            continue
        all_text += "\n" + line

# Regex to match: (\d+)[\.\s]+(\([A-G]\)[^\(\)\n]+?)\s*(\([A-G]\)[^\(\)\n]+?)(?=\s*\d+[\.\s]|\Z)
# Or let's parse state machine
items = []
current_num = None
first_opt = None
second_opt = None

# Let's inspect the text
lines = [l.strip() for l in all_text.split('\n') if l.strip()]
print(f"Cleaned lines: {len(lines)}")

# Let's test parsing
i = 0
parsed_items = []
while i < len(lines):
    line = lines[i]
    # Check if starts with a number: e.g. "1. (D) Write good poems" or "14. (G) Hunt birds" or "4 (F) ..."
    m = re.match(r'^(\d+)[\.\s]+(?:\(([A-G])\))?\s*(.*)', line)
    if m:
        q_num = int(m.group(1))
        f1 = m.group(2)
        txt1 = m.group(3).strip()
        
        # If f1 is None, maybe it's on next line or in text
        if not f1:
            m_f = re.search(r'\(([A-G])\)\s*(.*)', txt1)
            if m_f:
                f1 = m_f.group(1)
                txt1 = m_f.group(2).strip()
        
        # Next line is usually the second option
        if i + 1 < len(lines):
            next_line = lines[i+1]
            m2 = re.match(r'^(?:\(([A-G])\))?\s*(.*)', next_line)
            # check if next_line doesn't start with a number
            if not re.match(r'^\d+[\.\s]', next_line):
                f2 = m2.group(1) if m2 else None
                txt2 = m2.group(2).strip() if m2 else next_line
                if not f2:
                    m_f2 = re.search(r'\(([A-G])\)\s*(.*)', txt2)
                    if m_f2:
                        f2 = m_f2.group(1)
                        txt2 = m_f2.group(2).strip()
                parsed_items.append({
                    'id': q_num,
                    'option1': {'factor': f1, 'text': txt1},
                    'option2': {'factor': f2, 'text': txt2}
                })
                i += 2
                continue
    i += 1

print(f"Parsed {len(parsed_items)} items.")
print("Sample parsed items:")
for it in parsed_items[:5]:
    print(it)
print("Last 3 parsed items:")
for it in parsed_items[-3:]:
    print(it)

