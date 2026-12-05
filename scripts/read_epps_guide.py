import pypdfium2 as pdfium

doc = pdfium.PdfDocument('docs/personality/edwards-personal-preference-schedule-epps.pdf')
print(f"Pages: {len(doc)}")
for i in range(len(doc)):
    txt = doc[i].get_textpage().get_text_range()
    print(f"Page {i+1} chars={len(txt)}: {txt[:150].strip().replace('\n', ' ')}")

