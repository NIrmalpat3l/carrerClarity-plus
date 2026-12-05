import cv2
import numpy as np

img4 = cv2.imread('extracted_images/Numerical Reasoning/image4.png')
gray = cv2.cvtColor(img4, cv2.COLOR_BGR2GRAY)

mins = [(y, np.mean(gray[y, 20:250])) for y in range(400, 550)]
mins.sort(key=lambda x: x[1])
for y, m in mins[:10]:
    print(f"y={y}: mean={m:.1f}")

