import pypdfium2 as pdfium
import re
import json

doc = pdfium.PdfDocument('docs/interest/Interest Inventory - Raghuraj Pal Singh.pdf')

pages_data = []

for p_idx in range(1, len(doc)):
    page = doc[p_idx]
    w, h = page.get_size()
    textpage = page.get_textpage()
    
    # We can divide the page into left and right columns
    # Let's see: left col: x in [20, w/2], right col: x in [w/2, w-20]
    left_txt = textpage.get_text_bounded(left=10, bottom=10, right=w/2 - 10, top=h-10)
    right_txt = textpage.get_text_bounded(left=w/2 + 10, bottom=10, right=w-10, top=h-10)
    
    pages_data.append((p_idx+1, left_txt, right_txt))

print(f"Extracted {len(pages_data)} pages.")

