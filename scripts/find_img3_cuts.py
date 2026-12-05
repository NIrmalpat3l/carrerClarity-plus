import cv2
import numpy as np

img3 = cv2.imread('extracted_images/Numerical Reasoning/image3.png')
gray = cv2.cvtColor(img3, cv2.COLOR_BGR2GRAY)

# Look at rows with horizontal dividers on image3
h, w = gray.shape
for y in range(40, h-40):
    if np.sum(gray[y, 30:w-30] < 200) > (w - 60) * 0.4:
        print(f"img3 y={y}")

