import pypdfium2 as pdfium
import re
import json

doc = pdfium.PdfDocument('docs/interest/Interest Inventory - Raghuraj Pal Singh.pdf')

full_text = ""
for i in range(1, len(doc)): # pages 2 to 8
    full_text += "\n" + doc[i].get_textpage().get_text_range()

print(f"Total extracted text length: {len(full_text)}")

# Let's inspect how items are numbered: 1. (D) ... (C) ...
# Pattern: \b(\d+)\.\s*\(([A-G])\)\s*([^\n\(\)]+?)(?:\s*\(([A-G])\)\s*([^\n\d]+?))(?=\s*\d+\.|\Z)
lines = [l.strip() for l in full_text.split('\n') if l.strip()]
print(f"Total lines: {len(lines)}")
for l in lines[:25]:
    print("LINE:", l)

