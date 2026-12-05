import pypdfium2 as pdfium

doc = pdfium.PdfDocument('docs/personality/Edwards Personal Preference Inventory.pdf')
page = doc[1] # Page 2
w, h = page.get_size()
textpage = page.get_textpage()

mid_x = w / 2

left_txt = textpage.get_text_bounded(left=0, bottom=0, right=mid_x, top=h)
right_txt = textpage.get_text_bounded(left=mid_x, bottom=0, right=w, top=h)

print("=== LEFT COLUMN (Page 2) ===")
print(left_txt[:400])

print("\n=== RIGHT COLUMN (Page 2) ===")
print(right_txt[:400])

