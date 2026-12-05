import cv2
import numpy as np
import os
import shutil

out_dir = 'public/images/question-bank/aptitude/spatial'
os.makedirs(out_dir, exist_ok=True)

# Copy examples A and B
shutil.copy('extracted_images/Spatial Reasoning/image2.jpg', f'{out_dir}/example_a.jpg')
shutil.copy('extracted_images/Spatial Reasoning/image3.jpg', f'{out_dir}/example_b.jpg')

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
    
    row_boxes = []
    w_img = gray.shape[1]
    for cnt in contours:
        x, y, w, h = cv2.boundingRect(cnt)
        if w > 400 and h > 115 and w < w_img * 0.95:
            row_boxes.append((x, y, w, h))
            
    row_boxes.sort(key=lambda b: b[1])
    
    for idx, (rx, ry, rw, rh) in enumerate(row_boxes):
        q_num = start_q + idx
        
        # In this row box, find the inner vertical divider line
        # It is usually around x = rx + 126 or 127
        # Let's inspect the column around rx + 120 to rx + 135 to find the exact vertical divider
        strip = gray[ry+10:ry+rh-10, rx+115:rx+135]
        v_col_idx = np.argmin(np.mean(strip, axis=0)) + 115
        div_x = rx + v_col_idx
        
        # 1. Full row
        full_row = img[ry:ry+rh, rx:rx+rw]
        cv2.imwrite(f"{out_dir}/q{q_num:02d}_full.png", full_row)
        
        # 2. Question image (unfolded pattern)
        # From rx to div_x
        q_crop = img[ry:ry+rh, rx:div_x+1]
        cv2.imwrite(f"{out_dir}/q{q_num:02d}_question.png", q_crop)
        
        # 3. Answer options image (the 4 3D figures + letters)
        # From div_x to rx + rw
        ans_crop = img[ry:ry+rh, div_x:rx+rw]
        cv2.imwrite(f"{out_dir}/q{q_num:02d}_options.png", ans_crop)
        
        # 4. Individual options
        ans_w = (rx + rw) - div_x
        opt_letters = ['A', 'B', 'C', 'D'] if (q_num % 2 != 0) else ['F', 'G', 'H', 'J']
        sub_w = ans_w / 4.0
        for opt_idx, letter in enumerate(opt_letters):
            x1 = int(div_x + opt_idx * sub_w)
            x2 = int(div_x + (opt_idx + 1) * sub_w)
            opt_crop = img[ry:ry+rh, x1:x2]
            cv2.imwrite(f"{out_dir}/q{q_num:02d}_opt_{letter}.png", opt_crop)

print("Spatial Reasoning questions 1-25 cropped successfully!")

