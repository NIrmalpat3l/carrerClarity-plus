import pypdfium2 as pdfium

pdf = pdfium.PdfDocument('docs/work_values/Work values inventory.pdf')
print(f'Work values pages: {len(pdf)}')
for i in range(len(pdf)):
    txt = pdf[i].get_textpage().get_text_range()
    print(f'=== Page {i+1} ({len(txt)} chars) ===')
    print(txt)

