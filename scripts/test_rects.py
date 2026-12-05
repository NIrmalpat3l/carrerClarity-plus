import pypdfium2 as pdfium

doc = pdfium.PdfDocument('docs/interest/Interest Inventory - Raghuraj Pal Singh.pdf')
page = doc[1]
textpage = page.get_textpage()

n_rects = textpage.count_rects()
print(f"Number of text rects: {n_rects}")

rects = []
for i in range(n_rects):
    rect = textpage.get_rect(i) # left, bottom, right, top
    txt = textpage.get_text_bounded(*rect)
    rects.append((rect, txt))

# Sort by x first (left vs right column), then by top y descending (reading order from top to bottom)
rects.sort(key=lambda r: (0 if r[0][0] < 300 else 1, -r[0][3]))

print("Sorted text rects:")
for r, t in rects[:25]:
    print(f"[{r[0]:.1f}, {r[3]:.1f}]: {t.strip()}")

