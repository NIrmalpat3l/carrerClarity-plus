import pypdfium2 as pdfium
import re

doc = pdfium.PdfDocument('docs/personality/Edwards Personal Preference Inventory.pdf')

for p in range(1, len(doc)):
    page = doc[p]
    w, h = page.get_size()
    tp = page.get_textpage()
    # left and right columns
    left = tp.get_text_bounded(0, 0, w/2, h)
    right = tp.get_text_bounded(w/2, 0, w, h)
    print(f"Page {p+1}: left chars={len(left)}, right chars={len(right)}")

