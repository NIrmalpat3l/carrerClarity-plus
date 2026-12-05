import docx
import os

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
    rels = doc.part.rels
    for rId, rel in rels.items():
        if "image" in rel.target_ref:
            print(f'Rel {rId} -> {rel.target_ref}')
    
    print("\nAll paragraphs:")
    for idx, p in enumerate(doc.paragraphs):
        blips = p._element.xpath('.//a:blip/@r:embed')
        text = p.text.strip()
        if text or blips:
            print(f'P{idx}: [{text[:50]}] -> {blips}')

