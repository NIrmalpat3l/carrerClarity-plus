import cv2
import numpy as np
import os
from PIL import Image

out_dir = 'public/images/question-bank/aptitude/abstract'
os.makedirs(out_dir, exist_ok=True)

pages = [
    ('extracted_images/Abstract Reasoning/image7.png', 1, 8),
    ('extracted_images/Abstract Reasoning/image8.png', 9, 16),
    ('extracted_images/Abstract Reasoning/image9.png', 17, 20)
]

for img_path, start_q, end_q in pages:
    img = cv2.imread(img_path)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    _, thresh = cv2.threshold(gray, 230, 255, cv2.THRESH_BINARY_INV)
    contours, _ = cv2.findContours(thresh, cv2.RETR_TREE, cv2.CHAIN_APPROX_SIMPLE)
    
    boxes = []
    w_img = gray.shape[1]
    for cnt in contours:
        x, y, w, h = cv2.boundingRect(cnt)
        if w > 180 and h > 40 and w < w_img * 0.9:
            boxes.append((x, y, w, h))
            
    # Group by rows: sort by y
    boxes.sort(key=lambda b: (b[1], b[0]))
    
    # We should have (end_q - start_q + 1) * 2 boxes
    num_q = end_q - start_q + 1
    print(f"Processing {img_path}: expected {num_q} questions, found {len(boxes)} boxes")
    
    # Pair them: row-by-row (problem box has smaller x, answer box has larger x)
    rows = []
    # Cluster boxes by y coordinate
    for b in boxes:
        # find if there is an existing row with similar y
        matched = False
        for r in rows:
            if abs(r[0][1] - b[1]) < 25:
                r.append(b)
                matched = True
                break
        if not matched:
            rows.append([b])
            
    rows.sort(key=lambda r: r[0][1])
    print(f"  Clustered into {len(rows)} rows")
    
    for idx, r in enumerate(rows):
        q_num = start_q + idx
        r.sort(key=lambda b: b[0]) # sort by x
        prob_box = r[0]
        ans_box = r[1]
        
        # Crop problem figures
        px, py, pw, ph = prob_box
        # add a 2px padding
        prob_crop = img[max(0, py-2):min(img.shape[0], py+ph+2), max(0, px-2):min(img.shape[1], px+pw+2)]
        prob_file = f"{out_dir}/q{q_num:02d}_question.png"
        cv2.imwrite(prob_file, prob_crop)
        
        # Crop answer figures (including the letters underneath)
        ax, ay, aw, ah = ans_box
        # The option letters are located ~22 pixels below the box
        ans_crop = img[max(0, ay-2):min(img.shape[0], ay+ah+25), max(0, ax-2):min(img.shape[1], ax+aw+2)]
        ans_file = f"{out_dir}/q{q_num:02d}_options.png"
        cv2.imwrite(ans_file, ans_crop)
        
        # Crop individual options (5 options per question)
        # Options are either A, B, C, D, E (odd) or F, G, H, J, K (even)
        opt_letters = ['A', 'B', 'C', 'D', 'E'] if (q_num % 2 != 0) else ['F', 'G', 'H', 'J', 'K']
        opt_w = aw / 5.0
        for opt_idx, letter in enumerate(opt_letters):
            ox1 = int(ax + opt_idx * opt_w)
            ox2 = int(ax + (opt_idx + 1) * opt_w)
            # include letter underneath
            opt_crop = img[max(0, ay-2):min(img.shape[0], ay+ah+25), max(0, ox1-1):min(img.shape[1], ox2+1)]
            opt_file = f"{out_dir}/q{q_num:02d}_opt_{letter}.png"
            cv2.imwrite(opt_file, opt_crop)

print("Abstract Reasoning questions 1-20 cropped successfully!")

