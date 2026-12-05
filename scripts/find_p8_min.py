import cv2
import numpy as np

img = cv2.imread('extracted_images/Mechanical Reasoning/image8.png')
gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

mins = [(y, np.min(gray[y, 50:250]), np.mean(gray[y, 50:250])) for y in range(300, 370)]
mins.sort(key=lambda x: x[2])
for y, m, mean in mins[:5]:
    print(f"y={y}: min={m}, mean={mean}")

