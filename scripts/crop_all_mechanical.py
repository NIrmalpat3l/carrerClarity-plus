import cv2

specs = [
    # (p_num, v_div, left_cuts, right_cuts, start_q)
    (6, 248, [48, 246, 446, 675], [48, 245, 446, 675], 1),
    (7, 266, [52, 273, 475, 685], [52, 272, 475, 685], 7),
    (8, 306, [44, 319, 573, 835], [44, 320, 576, 835], 13),
    (9, 312, [58, 317, 560, 785], [58, 317, 558, 785], 19),
    (10, 292, [60, 321, 561, 805], [60, 322, 555, 805], 25),
]

out_dir = 'public/images/question-bank/aptitude/mechanical'

for p_num, v_div, left_cuts, right_cuts, start_q in specs:
    img = cv2.imread(f'extracted_images/Mechanical Reasoning/image{p_num}.png')
    h, w, _ = img.shape
    for i in range(3):
        # Left question
        ql_num = start_q + i
        y1, y2 = left_cuts[i], left_cuts[i+1]
        crop_l = img[y1+2:y2-2, 10:v_div-2]
        cv2.imwrite(f'{out_dir}/q{ql_num:02d}_card.png', crop_l)
        
        # Right question
        qr_num = start_q + 3 + i
        ry1, ry2 = right_cuts[i], right_cuts[i+1]
        crop_r = img[ry1+2:ry2-2, v_div+4:w-10]
        cv2.imwrite(f'{out_dir}/q{qr_num:02d}_card.png', crop_r)

print("All 30 Mechanical cards cropped!")

