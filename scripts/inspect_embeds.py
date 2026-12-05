import docx
import os
import re

for doc_name in ['Abstract Reasoning.docx', 'Mechanical Reasoning.docx', 'Numerical Reasoning.docx', 'Spatial Reasoning.docx', 'Verbal Reasoning.docx']:
    path = os.path.join('docs', 'aptitude', doc_name)
    doc = docx.Document(path)
    xml = doc._element.xml
    embeds = re.findall(r'embed="([^"]+)"', xml)
    rels = {k: v.target_ref for k, v in doc.part.rels.items() if "image" in v.target_ref}
    print(f'{doc_name}: found {len(embeds)} embeds: {embeds}')
    for e in embeds:
        print(f'   {e} -> {rels.get(e)}')
    unused = set(rels.keys()) - set(embeds)
    if unused:
        print(f'   UNUSED in document.xml: {unused} -> {[rels[u] for u in unused]}')

