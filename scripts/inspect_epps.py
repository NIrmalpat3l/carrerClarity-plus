import pypdfium2 as pdfium

pdf = pdfium.PdfDocument('docs/personality/Edwards Personal Preference Inventory.pdf')
print(f'EPPS pages: {len(pdf)}')
for i in range(len(pdf)):
    txt = pdf[i].get_textpage().get_text_range()
    print(f'Page {i+1} length: {len(txt)}')
    lines = [line.strip() for line in txt.split('\n') if line.strip()]
    print(f'  First 3 lines: {lines[:3]}')
    print(f'  Last 3 lines: {lines[-3:]}')

