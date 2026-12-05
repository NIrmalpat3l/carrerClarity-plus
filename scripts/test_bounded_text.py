import pypdfium2 as pdfium

doc = pdfium.PdfDocument('docs/interest/Interest Inventory - Raghuraj Pal Singh.pdf')
page = doc[1] # Page 2
w, h = page.get_size()
textpage = page.get_textpage()

# Left col: x in [0, w/2], y in [0, h]
left_text = textpage.get_text_bounded(left=0, bottom=0, right=w/2, top=h)
# Right col: x in [w/2, w], y in [0, h]
right_text = textpage.get_text_bounded(left=w/2, bottom=0, right=w, top=h)

print("=== LEFT COLUMN (Page 2) ===")
print(left_text[:400])
print("\n=== RIGHT COLUMN (Page 2) ===")
print(right_text[:400])

