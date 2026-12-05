import cv2
import numpy as np

pages = [
    ('extracted_images/Spatial Reasoning/image4.png', 1, 5),
    ('extracted_images/Spatial Reasoning/image5.png', 6, 10),
    ('extracted_images/Spatial Reasoning/image6.png', 11, 15),
    ('extracted_images/Spatial Reasoning/image7.png', 16, 20),
    ('extracted_images/Spatial Reasoning/image8.png', 21, 25)
]

for img_path, start_q, end_q in pages:
    img = cv2.imread(img_path)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    _, thresh = cv2.threshold(gray, 230, 255, cv2.THRESH_BINARY_INV)
    contours, _ = cv2.findContours(thresh, cv2.RETR_TREE, cv2.CHAIN_APPROX_SIMPLE)
    
    # We want the outer row boxes (w ~ 430, h ~ 125) or the problem box (w ~ 125) and answer box (w ~ 305)
    row_boxes = []
    w_img = gray.shape[1]
    for cnt in contours:
        x, y, w, h = cv2.boundingRect(cnt)
        if w > 400 and h > 115 and w < w_img * 0.95:
            row_boxes.append((x, y, w, h))
            
    row_boxes.sort(key=lambda b: b[1])
    print(f"{img_path}: found {len(row_boxes)} full row boxes:")
    for b in row_boxes:
        print(f"  x={b[0]}, y={b[1]}, w={b[2]}, h={b[3]}")

