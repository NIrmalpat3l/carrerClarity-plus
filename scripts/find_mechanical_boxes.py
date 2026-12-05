import cv2
import numpy as np

for i in range(6, 11):
    path = f'extracted_images/Mechanical Reasoning/image{i}.png'
    img = cv2.imread(path)
    h, w, _ = img.shape
    print(f"Mechanical image{i}.png: shape=({w}, {h})")

