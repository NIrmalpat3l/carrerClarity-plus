import pypdfium2 as pdfium
import sys; sys.path.append('scripts')
import generate_interest_txt as git

doc = pdfium.PdfDocument('docs/interest/Interest Inventory - Raghuraj Pal Singh.pdf')
ll, rl = git.extract_col_lines(doc[7]) # Page 8
print("--- Page 8 Left col ---")
for l in ll:
    print(" ", repr(l))
print("--- Page 8 Right col ---")
for l in rl:
    print(" ", repr(l))
