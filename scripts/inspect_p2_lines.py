import pypdfium2 as pdfium

doc = pdfium.PdfDocument('docs/personality/Edwards Personal Preference Inventory.pdf')
page = doc[1]
w, h = page.get_size()
tp = page.get_textpage()
left = tp.get_text_bounded(0, 0, w/2, h)
print("--- Page 2 Left lines ---")
for l in left.split('\n')[:35]:
    if l.strip():
        print(repr(l.strip()))

