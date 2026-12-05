import cv2
import numpy as np

img3 = cv2.imread('extracted_images/Numerical Reasoning/image3.png')
gray = cv2.cvtColor(img3, cv2.COLOR_BGR2GRAY)

for y in range(200, 270):
    if np.sum(gray[y, 50:280] < 200) > 100:
        print(f"div 1 at y={y}")
for y in range(400, 480):
    if np.sum(gray[y, 50:280] < 200) > 100:
        print(f"div 2 at y={y}")

