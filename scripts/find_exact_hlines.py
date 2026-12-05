import cv2
import numpy as np

img = cv2.imread('extracted_images/Mechanical Reasoning/image6.png')
gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

# Look at rows where there is a horizontal dividing line
for y in range(50, gray.shape[0]-30):
    row = gray[y, :]
    # horizontal line has many gray/dark pixels
    dark_count = np.sum(row < 220)
    if dark_count > 300:
        print(f"y={y}: dark_count={dark_count}")

