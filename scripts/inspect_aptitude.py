import docx
import os
import zipfile

aptitude_files = [
    'Abstract Reasoning.docx',
    'Mechanical Reasoning.docx',
    'Numerical Reasoning.docx',
    'Spatial Reasoning.docx',
    'Verbal Reasoning.docx'
]

for doc_name in aptitude_files:
    path = os.path.join('docs', 'aptitude', doc_name)
    doc = docx.Document(path)
    print(f'================ {doc_name} ================')
    print(f'Paragraphs: {len(doc.paragraphs)}, Tables: {len(doc.tables)}')
    for i, p in enumerate(doc.paragraphs):
        t = p.text.strip()
        blips = p._element.xpath('.//a:blip/@r:embed')
        drawing = len(p._element.xpath('.//w:drawing'))
        if t or blips or drawing:
            print(f'P{i}: text="{t[:80]}" blips={blips} drawings={drawing}')
    for t_idx, tbl in enumerate(doc.tables):
        print(f'--- Table {t_idx} ({len(tbl.rows)} rows, {len(tbl.columns)} cols) ---')
        for r_idx, row in enumerate(tbl.rows):
            for c_idx, cell in enumerate(row.cells):
                cell_blips = cell._element.xpath('.//a:blip/@r:embed')
                cell_drawings = len(cell._element.xpath('.//w:drawing'))
                ctext = cell.text.strip().replace('\n', ' ')
                if ctext or cell_blips or cell_drawings:
                    print(f'  R{r_idx}C{c_idx}: text="{ctext[:60]}" blips={cell_blips} drawings={cell_drawings}')

