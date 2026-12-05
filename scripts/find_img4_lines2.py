import cv2
import numpy as np

img4 = cv2.imread('extracted_images/Numerical Reasoning/image4.png')
gray = cv2.cvtColor(img4, cv2.COLOR_BGR2GRAY)

mins = [(y, np.mean(gray[y, 20:250])) for y in range(550, 700)]
mins.sort(key=lambda x: x[1])
for y, m in mins[:5]:
    print(f"y={y}: mean={m:.1f}")

