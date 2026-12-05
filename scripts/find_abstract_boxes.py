import cv2
import numpy as np
from PIL import Image

def find_boxes(img_path):
    # Load image
    img = cv2.imread(img_path)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    
    # Threshold
    _, thresh = cv2.threshold(gray, 230, 255, cv2.THRESH_BINARY_INV)
    
    # Find contours
    contours, _ = cv2.findContours(thresh, cv2.RETR_TREE, cv2.CHAIN_APPROX_SIMPLE)
    
    boxes = []
    h_img, w_img = gray.shape
    for cnt in contours:
        x, y, w, h = cv2.boundingRect(cnt)
        # Filter for rectangles of significant width and height
        # e.g. problem box width is ~180-250, answer box width is ~220-300, height is ~40-70
        if w > 150 and h > 35 and w < w_img * 0.9:
            boxes.append((x, y, w, h))
            
    # Sort boxes by y
    boxes.sort(key=lambda b: (b[1], b[0]))
    print(f"{img_path}: found {len(boxes)} candidate boxes")
    for b in boxes:
        print(f"  x={b[0]}, y={b[1]}, w={b[2]}, h={b[3]}")

find_boxes('extracted_images/Abstract Reasoning/image7.png')

