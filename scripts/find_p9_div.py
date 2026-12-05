import cv2
import numpy as np

img = cv2.imread('extracted_images/Mechanical Reasoning/image9.png')
gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

mins1 = [(y, np.mean(gray[y, 50:250])) for y in range(250, 360)]
mins1.sort(key=lambda x: x[1])
print(f"p9 div 1: {mins1[0]}")

mins2 = [(y, np.mean(gray[y, 50:250])) for y in range(550, 680)]
mins2.sort(key=lambda x: x[1])
print(f"p9 div 2: {mins2[0]}")

