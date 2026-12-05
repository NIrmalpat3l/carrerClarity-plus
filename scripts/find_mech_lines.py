import cv2
import numpy as np

for i in range(6, 11):
    path = f'extracted_images/Mechanical Reasoning/image{i}.png'
    img = cv2.imread(path)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    h, w = gray.shape
    
    # Horizontal projection to find horizontal separator lines
    # Vertical line is around center (w//2)
    # Let's inspect where horizontal divider lines are
    horiz = np.mean(gray, axis=1)
    # lines with dark pixels across significant width
    min_val_row = [y for y in range(int(h*0.05), int(h*0.95)) if np.sum(gray[y, :] < 100) > w * 0.4]
    
    # Vertical divider line
    min_val_col = [x for x in range(int(w*0.4), int(w*0.6)) if np.sum(gray[:, x] < 100) > h * 0.5]
    
    print(f"Page image{i}.png: size=({w}, {h})")
    print(f"  Dark horizontal line rows: {min_val_row}")
    print(f"  Dark vertical line cols: {min_val_col}")

