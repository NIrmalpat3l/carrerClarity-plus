import os
from PIL import Image

for folder in os.listdir('extracted_images'):
    fpath = os.path.join('extracted_images', folder)
    if os.path.isdir(fpath):
        print(f"=== {folder} ===")
        for img_name in sorted(os.listdir(fpath)):
            ip = os.path.join(fpath, img_name)
            im = Image.open(ip)
            print(f"  {img_name}: {im.size}, mode={im.mode}")

