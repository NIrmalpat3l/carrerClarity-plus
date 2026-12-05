import pypdfium2 as pdfium
import sys; sys.path.append('scripts')
import parse_epps_clean as pec

doc = pdfium.PdfDocument('docs/personality/Edwards Personal Preference Inventory.pdf')
ll, rl = pec.extract_col_words(doc[6]) # Page 7
print("=== Page 7 Left col ===")
for l in ll[:20]:
    print(" ", repr(l))
print("=== Page 7 Right col ===")
for l in rl[:20]:
    print(" ", repr(l))

