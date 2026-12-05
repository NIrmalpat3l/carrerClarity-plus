import cv2
import numpy as np

for p_num in [7, 8, 9, 10]:
    img = cv2.imread(f'extracted_images/Mechanical Reasoning/image{p_num}.png')
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    h, w = gray.shape
    
    mid_strip = gray[int(h*0.1):int(h*0.9), int(w*0.45):int(w*0.55)]
    v_div = int(w*0.45) + np.argmin(np.mean(mid_strip, axis=0))
    
    # Check rows for divider lines or white gaps
    # Left col
    print(f"\n--- Page {p_num} (w={w}, h={h}, v_div={v_div}) ---")
    
    # Let's find where horizontal lines exist
    left_lines = [y for y in range(40, h-30) if np.sum(gray[y, 25:v_div-25] < 200) > (v_div - 50) * 0.4]
    right_lines = [y for y in range(40, h-30) if np.sum(gray[y, v_div+25:w-25] < 200) > (w - v_div - 50) * 0.4]
    print(f"  Left lines: {left_lines}")
    print(f"  Right lines: {right_lines}")

