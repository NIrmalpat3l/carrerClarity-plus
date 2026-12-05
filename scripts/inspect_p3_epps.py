import pypdfium2 as pdfium
import sys; sys.path.append('scripts')
import parse_epps_clean as pec
import re

doc = pdfium.PdfDocument('docs/personality/Edwards Personal Preference Inventory.pdf')
ll, rl = pec.extract_col_words(doc[2]) # Page 3
for l in rl:
    if re.search(r'\b(47|48|49|50|51|52|53)\b', l):
        print("Page 3 match:", repr(l))

