import pypdfium2 as pdfium

doc = pdfium.PdfDocument('docs/aptitude/Differential-Aptitude-Test-Manual.pdf')
print(f'Total pages in Differential-Aptitude-Test-Manual.pdf: {len(doc)}')
for i in range(len(doc)):
    page = doc[i]
    text = page.get_textpage().get_text_range()
    first_line = text.split('\n')[0] if text else ''
    print(f'Page {i+1}: length={len(text)}, first line={first_line[:50]}')

