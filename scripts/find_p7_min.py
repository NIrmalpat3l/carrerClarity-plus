import cv2
import numpy as np

img = cv2.imread('extracted_images/Mechanical Reasoning/image7.png')
gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

mins = [(y, np.mean(gray[y, 50:230])) for y in range(430, 480)]
mins.sort(key=lambda x: x[1])
for y, mean in mins[:5]:
    print(f"p7 y={y}: mean={mean}")

