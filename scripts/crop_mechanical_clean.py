import cv2
import os

out_dir = 'public/images/question-bank/aptitude/mechanical'
os.makedirs(out_dir, exist_ok=True)

specs = [
    # (p_num, v_div, [top, div1, div2, bot], start_q)
    (6, 248, [48, 246, 446, 675], 1),
    (7, 266, [52, 253, 476, 685], 7),
    (8, 306, [44, 317, 601, 835], 13),
    (9, 312, [58, 317, 560, 785], 19),
    (10, 292, [60, 322, 561, 805], 25),
]

for p_num, v_div, cuts, start_q in specs:
    img = cv2.imread(f'extracted_images/Mechanical Reasoning/image{p_num}.png')
    h, w, _ = img.shape
    for i in range(3):
        y1, y2 = cuts[i], cuts[i+1]
        
        # Left question
        ql_num = start_q + i
        crop_l = img[y1+3:y2-3, 10:v_div-3]
        cv2.imwrite(f'{out_dir}/q{ql_num:02d}_card.png', crop_l)
        
        # Right question
        qr_num = start_q + 3 + i
        crop_r = img[y1+3:y2-3, v_div+4:w-10]
        cv2.imwrite(f'{out_dir}/q{qr_num:02d}_card.png', crop_r)

print("All 30 Mechanical cards cleanly cropped!")

