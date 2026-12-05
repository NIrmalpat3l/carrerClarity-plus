import cv2
import numpy as np
import os
import shutil

out_dir = 'public/images/question-bank/aptitude/mechanical'
os.makedirs(out_dir, exist_ok=True)

# Copy example images
shutil.copy('extracted_images/Mechanical Reasoning/image2.jpg', f'{out_dir}/example_a_bat1.jpg')
shutil.copy('extracted_images/Mechanical Reasoning/image3.jpg', f'{out_dir}/example_a_bat2.jpg')
shutil.copy('extracted_images/Mechanical Reasoning/image4.jpg', f'{out_dir}/example_b_scale.jpg')

pages = [
    ('extracted_images/Mechanical Reasoning/image6.png', 1, 6),
    ('extracted_images/Mechanical Reasoning/image7.png', 7, 12),
    ('extracted_images/Mechanical Reasoning/image8.png', 13, 18),
    ('extracted_images/Mechanical Reasoning/image9.png', 19, 24),
    ('extracted_images/Mechanical Reasoning/image10.png', 25, 30)
]

for img_path, start_q, end_q in pages:
    img = cv2.imread(img_path)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    h, w = gray.shape
    
    # Header line is around y=45-60. Content ends before bottom footer (y=h-30)
    # Find vertical dividing line in the middle [0.45*w, 0.55*w]
    mid_strip = gray[int(h*0.1):int(h*0.9), int(w*0.45):int(w*0.55)]
    v_div = int(w*0.45) + np.argmin(np.mean(mid_strip, axis=0))
    
    # Find horizontal dividing lines
    # Usually around y=h*0.35 and y=h*0.65
    top_y = 65
    bot_y = h - 35
    total_h = bot_y - top_y
    row_h = total_h / 3.0
    
    # 6 questions:
    # Col 1: Q(start), Q(start+1), Q(start+2)
    # Col 2: Q(start+3), Q(start+4), Q(start+5)
    for r_idx in range(3):
        y1 = int(top_y + r_idx * row_h)
        y2 = int(top_y + (r_idx + 1) * row_h)
        
        # Col 1
        q_num_left = start_q + r_idx
        crop_left = img[y1:y2, 10:v_div-2]
        cv2.imwrite(f"{out_dir}/q{q_num_left:02d}_card.png", crop_left)
        
        # Col 2
        q_num_right = start_q + 3 + r_idx
        crop_right = img[y1:y2, v_div+2:w-10]
        cv2.imwrite(f"{out_dir}/q{q_num_right:02d}_card.png", crop_right)

print("Mechanical Reasoning cards cropped.")

