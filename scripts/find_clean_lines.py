import cv2
import numpy as np

# Let's inspect each page's horizontal line rows
for p in [6, 7, 8, 9, 10]:
    img = cv2.imread(f'extracted_images/Mechanical Reasoning/image{p}.png')
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    h, w = gray.shape
    
    # We want to find the two horizontal dividing lines on the left and on the right
    # Left col: x from 25 to w//2 - 20
    # Right col: x from w//2 + 20 to w - 25
    v_mid = w // 2
    
    # find rows in [h*0.25, h*0.5] and [h*0.55, h*0.8] where sum of dark pixels is maximum
    def find_best_line(y_start, y_end, x1, x2):
        scores = []
        for y in range(y_start, y_end):
            scores.append((y, np.sum(gray[y, x1:x2] < 200)))
        scores.sort(key=lambda s: s[1], reverse=True)
        return scores[0][0]
        
    top_line = find_best_line(40, 75, 20, w-20)
    
    # Left dividers
    l_div1 = find_best_line(int(h*0.28), int(h*0.48), 30, v_mid - 30)
    l_div2 = find_best_line(int(h*0.58), int(h*0.78), 30, v_mid - 30)
    
    # Right dividers
    r_div1 = find_best_line(int(h*0.28), int(h*0.48), v_mid + 30, w - 30)
    r_div2 = find_best_line(int(h*0.58), int(h*0.78), v_mid + 30, w - 30)
    
    # Bottom line/margin
    bot = h - 35
    
    print(f"Page {p} (w={w}, h={h}):")
    print(f"  Top: {top_line}, Left: [{l_div1}, {l_div2}], Right: [{r_div1}, {r_div2}], Bot: {bot}")

