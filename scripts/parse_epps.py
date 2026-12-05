import pypdfium2 as pdfium
import re

doc = pdfium.PdfDocument('docs/personality/Edwards Personal Preference Inventory.pdf')

# Let's extract text page by page (pages 2 to 8)
all_epps_text = ""
for p in range(1, len(doc)):
    page = doc[p]
    textpage = page.get_textpage()
    txt = textpage.get_text_range()
    all_epps_text += f"\n--- PAGE {p+1} ---\n" + txt

print(f"Total EPPS text length: {len(all_epps_text)}")

# Let's see how EPPS items are formatted:
# Number followed by "A" statement and "B" statement
# e.g.: 1 A I like to help my friends... B I like to tell amusing stories...
# Let's test finding items
items_found = re.findall(r'(\d+)\s+A\s+(.+?)\s+B\s+(.+?)(?=\s+\d+\s+A|\s+--- PAGE|\Z)', all_epps_text, re.DOTALL)
print(f"Regex found {len(items_found)} items directly!")
for it in items_found[:5]:
    print(f"Q{it[0]}:")
    print(f"  A: {it[1].strip()[:60]}")
    print(f"  B: {it[2].strip()[:60]}")

