import pypdfium2 as pdfium
import sys; sys.path.append('scripts')
import parse_interest_full as pif

doc = pdfium.PdfDocument('docs/interest/Interest Inventory - Raghuraj Pal Singh.pdf')

print("=== PAGE 3 (items 27-52) ===")
ll, rl = pif.extract_page_lines(doc[2])
for l in rl:
    print("  ", l)

print("=== PAGE 6 (items 105-130) ===")
ll, rl = pif.extract_page_lines(doc[5])
for l in ll:
    print("  ", l)
