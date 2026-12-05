import pypdfium2 as pdfium
import re
import json

doc = pdfium.PdfDocument('docs/personality/Edwards Personal Preference Inventory.pdf')

def extract_column_text(page):
    w, h = page.get_size()
    textpage = page.get_textpage()
    mid_x = w / 2
    left = textpage.get_text_bounded(left=0, bottom=0, right=mid_x, top=h)
    right = textpage.get_text_bounded(left=mid_x, bottom=0, right=w, top=h)
    return left, right

all_columns = []
for p in range(1, len(doc)): # pages 2 to 8
    left, right = extract_column_text(doc[p])
    all_columns.append(left)
    all_columns.append(right)

full_col_text = "\n\n".join(all_columns)

# Clean up OCR / spacing issues
# Pattern: (\d+)\s+A\s+(.+?)\s+B\s+(.+?)(?=\n+\s*\d+\s+A|\Z)
# Note: sometimes "BI" or "A I" or "A Ilike"
# Let's normalize "A Ilike" -> "A I like", "BI like" -> "B I like", "BI" -> "B I", "AI" -> "A I"
normalized = full_col_text
normalized = re.sub(r'\bIlike\b', 'I like', normalized)
normalized = re.sub(r'\bundertake\b', 'undertake', normalized)
normalized = re.sub(r'\bAI\b', 'A I', normalized)
normalized = re.sub(r'\bBI\b', 'B I', normalized)

# Let's inspect matches
matches = re.findall(r'(?:\n|\A)\s*(\d{1,3})\s+A\s+(.+?)\s+B\s+(.+?)(?=\n+\s*\d{1,3}\s+A|\Z)', normalized, re.DOTALL)
print(f"Total EPPS matches found: {len(matches)}")

found_ids = [int(m[0]) for m in matches]
print(f"Found {len(set(found_ids))} unique IDs. Min={min(found_ids)}, Max={max(found_ids)}")
missing = sorted(list(set(range(1, 226)) - set(found_ids)))
print(f"Missing IDs: {missing}")

for m in matches[:5]:
    print(f"\nQ{m[0]}:")
    print(f"  A: {' '.join(m[1].split())}")
    print(f"  B: {' '.join(m[2].split())}")

