import pypdfium2 as pdfium
import re
import json

doc = pdfium.PdfDocument('docs/interest/Interest Inventory - Raghuraj Pal Singh.pdf')

def extract_page_lines(page):
    textpage = page.get_textpage()
    n_rects = textpage.count_rects()
    words = []
    for i in range(n_rects):
        rect = textpage.get_rect(i) # left, bottom, right, top
        txt = textpage.get_text_bounded(*rect).strip()
        if txt:
            words.append((rect, txt))
            
    # Group words into lines
    # Words in the same column and same vertical level belong to one line
    # Left column: x < 300, Right column: x >= 300
    cols = {'left': [], 'right': []}
    for rect, txt in words:
        if rect[0] < 300:
            cols['left'].append((rect, txt))
        else:
            cols['right'].append((rect, txt))
            
    def build_lines(col_words):
        # sort by y descending (top to bottom)
        col_words.sort(key=lambda w: (-w[0][3], w[0][0]))
        lines = []
        for rect, txt in col_words:
            # find if there is an existing line within 4 points vertically
            placed = False
            for line in lines:
                if abs(line['y'] - rect[3]) < 4:
                    line['words'].append((rect, txt))
                    placed = True
                    break
            if not placed:
                lines.append({'y': rect[3], 'words': [(rect, txt)]})
                
        # For each line, sort words by x ascending and join
        res = []
        for line in lines:
            line['words'].sort(key=lambda w: w[0][0])
            line_str = " ".join(w[1] for w in line['words'])
            res.append(line_str)
        return res

    left_lines = build_lines(cols['left'])
    right_lines = build_lines(cols['right'])
    return left_lines, right_lines

all_lines = []
for p in range(1, len(doc)): # pages 2 to 8
    page = doc[p]
    ll, rl = extract_page_lines(page)
    all_lines.extend(ll)
    all_lines.extend(rl)

print(f"Total reconstructed lines across all pages: {len(all_lines)}")
for l in all_lines[:20]:
    print("  ", l)

