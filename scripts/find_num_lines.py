import cv2
import numpy as np

for name, path in [('img2', 'extracted_images/Numerical Reasoning/image2.png'),
                   ('img3', 'extracted_images/Numerical Reasoning/image3.png'),
                   ('img4', 'extracted_images/Numerical Reasoning/image4.png')]:
    img = cv2.imread(path)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    h, w = gray.shape
    
    # find rows with strong horizontal lines
    lines = []
    for y in range(40, h-30):
        if np.sum(gray[y, 20:w-20] < 200) > (w - 40) * 0.4:
            if not lines or abs(lines[-1] - y) > 20:
                lines.append(y)
    print(f"{name}: lines = {lines}")

