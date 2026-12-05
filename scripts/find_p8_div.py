import cv2
import numpy as np

img = cv2.imread('extracted_images/Mechanical Reasoning/image8.png')
gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

# Look for rows with lowest minimum or mean in left col (x=30 to 280)
for y in range(250, 400):
    row_left = gray[y, 50:250]
    # count pixels < 220
    c = np.sum(row_left < 220)
    if c > 120:
        print(f"y={y}: count={c}, mean={np.mean(row_left):.1f}")

