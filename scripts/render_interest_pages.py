import pypdfium2 as pdfium
import os

os.makedirs('scratch/interest_pages', exist_ok=True)
pdf = pdfium.PdfDocument('docs/interest/Interest Inventory - Raghuraj Pal Singh.pdf')

for i in range(len(pdf)):
    page = pdf[i]
    pil_image = page.render(scale=2).to_pil()
    pil_image.save(f'scratch/interest_pages/page_{i+1}.png')
    print(f"Rendered page {i+1}: size={pil_image.size}")
