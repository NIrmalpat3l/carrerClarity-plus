import cv2
import numpy as np

for p_idx in range(6, 11):
    img = cv2.imread(f'extracted_images/Mechanical Reasoning/image{p_idx}.png')
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    h, w = gray.shape
    
    # find mid vertical line
    mid_strip = gray[int(h*0.1):int(h*0.9), int(w*0.45):int(w*0.55)]
    v_div = int(w*0.45) + np.argmin(np.mean(mid_strip, axis=0))
    
    print(f"\n=== Page {p_idx} (w={w}, h={h}, v_div={v_div}) ===")
    
    # Left column horizontal lines
    left_lines = []
    for y in range(60, h-30):
        if np.sum(gray[y, 25:v_div-25] < 220) > (v_div - 50) * 0.7:
            left_lines.append(y)
            
    # Right column horizontal lines
    right_lines = []
    for y in range(60, h-30):
        if np.sum(gray[y, v_div+25:w-25] < 220) > (w - v_div - 50) * 0.7:
            right_lines.append(y)
            
    print(f"  Left col h-lines: {left_lines}")
    print(f"  Right col h-lines: {right_lines}")

