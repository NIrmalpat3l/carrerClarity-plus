import pypdfium2 as pdfium

doc = pdfium.PdfDocument('docs/personality/Epps instruction.pdf')
print(f"Pages: {len(doc)}")
for i in range(len(doc)):
    txt = doc[i].get_textpage().get_text_range()
    print(f"Page {i+1} chars={len(txt)}: {txt[:150].strip().replace('\n', ' ')}")

