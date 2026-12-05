import cv2
import numpy as np

img3 = cv2.imread('extracted_images/Numerical Reasoning/image3.png')
gray = cv2.cvtColor(img3, cv2.COLOR_BGR2GRAY)

mins1 = [(y, np.mean(gray[y, 50:280])) for y in range(200, 300)]
mins1.sort(key=lambda x: x[1])
print("Div 1 candidates:", mins1[:3])

mins2 = [(y, np.mean(gray[y, 50:280])) for y in range(400, 520)]
mins2.sort(key=lambda x: x[1])
print("Div 2 candidates:", mins2[:3])

