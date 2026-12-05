import zipfile
import os
from PIL import Image

output_dir = 'extracted_images'
os.makedirs(output_dir, exist_ok=True)

docs = [
    'Abstract Reasoning.docx',
    'Mechanical Reasoning.docx',
    'Numerical Reasoning.docx',
    'Spatial Reasoning.docx',
    'Verbal Reasoning.docx'
]

for doc_name in docs:
    base = os.path.splitext(doc_name)[0]
    target_dir = os.path.join(output_dir, base)
    os.makedirs(target_dir, exist_ok=True)
    path = os.path.join('docs', 'aptitude', doc_name)
    with zipfile.ZipFile(path, 'r') as z:
        for f in z.namelist():
            if f.startswith('word/media/'):
                fname = os.path.basename(f)
                out_path = os.path.join(target_dir, fname)
                with open(out_path, 'wb') as out_f:
                    out_f.write(z.read(f))
                img = Image.open(out_path)
                print(f'{base}/{fname}: size={img.size}, format={img.format}')

