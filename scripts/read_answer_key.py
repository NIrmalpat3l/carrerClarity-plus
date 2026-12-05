import pypdfium2 as pdfium

doc = pdfium.PdfDocument('docs/aptitude/DAT-Answer-Key.pdf')
print(f'Total pages in DAT-Answer-Key.pdf: {len(doc)}')
for i in range(len(doc)):
    page = doc[i]
    text = page.get_textpage().get_text_range()
    print(f'=== Page {i+1} ===')
    print(text.strip())

