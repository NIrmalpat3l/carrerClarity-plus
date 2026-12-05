import pypdfium2 as pdfium
import sys; sys.path.append('scripts')
import parse_epps_clean as pec

doc = pdfium.PdfDocument('docs/personality/Edwards Personal Preference Inventory.pdf')
ll, rl = pec.extract_col_words(doc[2])
print("End of left col:")
for l in ll[-12:]:
    print(" ", repr(l))
print("\nMiddle of right col (near 52):")
for i, l in enumerate(rl):
    if '51' in l:
        for k in range(max(0, i-2), min(len(rl), i+15)):
            print(" ", repr(rl[k]))
        break

