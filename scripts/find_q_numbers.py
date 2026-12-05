import cv2
import numpy as np

pages = [
    ('extracted_images/Mechanical Reasoning/image6.png', [1, 2, 3], [4, 5, 6]),
    ('extracted_images/Mechanical Reasoning/image7.png', [7, 8, 9], [10, 11, 12]),
    ('extracted_images/Mechanical Reasoning/image8.png', [13, 14, 15], [16, 17, 18]),
    ('extracted_images/Mechanical Reasoning/image9.png', [19, 20, 21], [22, 23, 24]),
    ('extracted_images/Mechanical Reasoning/image10.png', [25, 26, 27], [28, 29, 30])
]

for img_path, left_qs, right_qs in pages:
    img = cv2.imread(img_path)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    h, w = gray.shape
    
    mid_strip = gray[int(h*0.1):int(h*0.9), int(w*0.45):int(w*0.55)]
    v_div = int(w*0.45) + np.argmin(np.mean(mid_strip, axis=0))
    
    # Let's find connected components near left margin (x in [10, 45]) and right margin (x in [v_div+5, v_div+45])
    _, thresh = cv2.threshold(gray, 200, 255, cv2.THRESH_BINARY_INV)
    contours, _ = cv2.findContours(thresh, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    
    left_nums = []
    right_nums = []
    for cnt in contours:
        x, y, cw, ch = cv2.boundingRect(cnt)
        if y > 60 and y < h - 40 and ch > 8 and ch < 22:
            if 15 <= x <= 45:
                left_nums.append((y, x, cw, ch))
            elif (v_div + 10) <= x <= (v_div + 45):
                right_nums.append((y, x, cw, ch))
                
    # cluster y
    def cluster_y(items):
        items.sort(key=lambda item: item[0])
        clusters = []
        for it in items:
            if not clusters or abs(clusters[-1][0] - it[0]) > 15:
                clusters.append(it)
        return clusters

    c_left = cluster_y(left_nums)
    c_right = cluster_y(right_nums)
    print(f"\n{img_path}:")
    print(f"  Left Q numbers y: {[c[0] for c in c_left]} (expected {left_qs})")
    print(f"  Right Q numbers y: {[c[0] for c in c_right]} (expected {right_qs})")

