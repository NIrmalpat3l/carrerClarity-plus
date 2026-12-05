import cv2
import numpy as np

for i in range(6, 11):
    path = f'extracted_images/Mechanical Reasoning/image{i}.png'
    img = cv2.imread(path)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    _, bw = cv2.threshold(gray, 200, 255, cv2.THRESH_BINARY_INV)
    h, w = gray.shape
    
    # Horizontal lines
    h_kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (40, 1))
    h_lines = cv2.morphologyEx(bw, cv2.MORPH_OPEN, h_kernel)
    h_proj = np.sum(h_lines, axis=1)
    h_peaks = [y for y in range(int(h*0.05), int(h*0.95)) if h_proj[y] > 255 * 80]
    
    # Vertical lines
    v_kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (1, 40))
    v_lines = cv2.morphologyEx(bw, cv2.MORPH_OPEN, v_kernel)
    v_proj = np.sum(v_lines, axis=0)
    v_peaks = [x for x in range(int(w*0.35), int(w*0.65)) if v_proj[x] > 255 * 100]
    
    print(f"Page image{i}.png ({w}x{h}):")
    print(f"  h_peaks: {h_peaks}")
    print(f"  v_peaks: {v_peaks}")

