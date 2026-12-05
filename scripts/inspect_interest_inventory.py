import pypdfium2 as pdfium
import os
from PIL import Image

# Check Screenshot
ss_path = 'docs/interest/Screenshot 2026-10-30 101904.png'
if os.path.exists(ss_path):
    im = Image.open(ss_path)
    print(f'Screenshot: size={im.size}, mode={im.mode}')

# Check Interest Inventory PDF
pdf = pdfium.PdfDocument('docs/interest/Interest Inventory - Raghuraj Pal Singh.pdf')
print(f'Interest Inventory pages: {len(pdf)}')
for i in range(len(pdf)):
    txt = pdf[i].get_textpage().get_text_range()
    print(f'Page {i+1} length: {len(txt)}')
    lines = [line.strip() for line in txt.split('\n') if line.strip()]
    print(f'  First 3 lines: {lines[:3]}')
    print(f'  Last 3 lines: {lines[-3:]}')

