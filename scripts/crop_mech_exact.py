import cv2
import os

out_dir = 'public/images/question-bank/aptitude/mechanical'
os.makedirs(out_dir, exist_ok=True)

page_cuts = {
    6: {
        'v_div': 248,
        'top': 47,
        'left': [245, 445],
        'right': [245, 445],
        'bot': 675,
        'start': 1
    },
    7: {
        'v_div': 266,
        'top': 53,
        'left': [271, 474],
        'right': [271, 474],
        'bot': 685,
        'start': 7
    },
    8: {
        'v_div': 306,
        'top': 45,
        'left': [318, 570],
        'right': [318, 575],
        'bot': 835,
        'start': 13
    },
    9: {
        'v_div': 312,
        'top': 59,
        'left': [316, 559],
        'right': [316, 555],
        'bot': 785,
        'start': 19
    },
    10: {
        'v_div': 292,
        'top': 61,
        'left': [321, 560],
        'right': [321, 554],
        'bot': 805,
        'start': 25
    }
}

for p_num, cfg in page_cuts.items():
    img = cv2.imread(f'extracted_images/Mechanical Reasoning/image{p_num}.png')
    h, w, _ = img.shape
    v_div = cfg['v_div']
    
    l_cuts = [cfg['top']] + cfg['left'] + [cfg['bot']]
    r_cuts = [cfg['top']] + cfg['right'] + [cfg['bot']]
    start_q = cfg['start']
    
    for i in range(3):
        # Left question
        ql_num = start_q + i
        y1, y2 = l_cuts[i], l_cuts[i+1]
        crop_l = img[y1+3:y2-3, 10:v_div-3]
        cv2.imwrite(f'{out_dir}/q{ql_num:02d}_card.png', crop_l)
        
        # Right question
        qr_num = start_q + 3 + i
        ry1, ry2 = r_cuts[i], r_cuts[i+1]
        crop_r = img[ry1+3:ry2-3, v_div+4:w-10]
        cv2.imwrite(f'{out_dir}/q{qr_num:02d}_card.png', crop_r)

print("Regenerated all 30 mechanical cards.")

