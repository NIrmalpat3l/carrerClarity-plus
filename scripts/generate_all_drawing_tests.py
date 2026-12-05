import cv2
import numpy as np
import os
import shutil

# Load DAT Answer Key
abstract_answers = {
    1: 'D', 2: 'K', 3: 'B', 4: 'G', 5: 'C', 6: 'F', 7: 'B', 8: 'G', 9: 'B', 10: 'H',
    11: 'E', 12: 'F', 13: 'B', 14: 'H', 15: 'D', 16: 'K', 17: 'C', 18: 'K', 19: 'C', 20: 'H'
}

spatial_answers = {
    1: 'D', 2: 'H', 3: 'C', 4: 'G', 5: 'A', 6: 'F', 7: 'D', 8: 'G', 9: 'D', 10: 'J',
    11: 'A', 12: 'H', 13: 'B', 14: 'J', 15: 'A', 16: 'F', 17: 'A', 18: 'H', 19: 'D', 20: 'F',
    21: 'C', 22: 'J', 23: 'B', 24: 'J', 25: 'B'
}

mechanical_answers = {
    1: 'A', 2: 'B', 3: 'A', 4: 'C', 5: 'A', 6: 'C', 7: 'B', 8: 'B', 9: 'A', 10: 'A',
    11: 'B', 12: 'B', 13: 'A', 14: 'C', 15: 'A', 16: 'B', 17: 'B', 18: 'C', 19: 'A', 20: 'C',
    21: 'B', 22: 'A', 23: 'A', 24: 'C', 25: 'A', 26: 'B', 27: 'C', 28: 'B', 29: 'A', 30: 'A'
}

# ==============================================================================
# 1. ABSTRACT REASONING: Individual question and answer drawings
# ==============================================================================
print("Generating Abstract Reasoning individual drawings...")
base_abstract = 'question_bank/drawing_tests/abstract_reasoning'
os.makedirs(base_abstract, exist_ok=True)

# Examples
ex_a_dir = os.path.join(base_abstract, 'example_A')
os.makedirs(ex_a_dir, exist_ok=True)
shutil.copy('extracted_images/Abstract Reasoning/image2.jpg', os.path.join(ex_a_dir, 'question.jpg'))
ex_a_ans = cv2.imread('extracted_images/Abstract Reasoning/image3.png')
# image3.png is 377x148 with Answer Figures header, strip is at y=54 to 125, width=345
aw = ex_a_ans.shape[1] / 5.0
for i, l in enumerate(['A', 'B', 'C', 'D', 'E']):
    x1, x2 = int(i * aw), int((i + 1) * aw)
    cv2.imwrite(os.path.join(ex_a_dir, f'ans_{l}.png'), ex_a_ans[:, x1:x2])
with open(os.path.join(ex_a_dir, 'details.txt'), 'w', encoding='utf-8') as f:
    f.write("Abstract Reasoning Example A\nProblem: Clockwise rotating arrow series (90 degrees)\nCorrect Answer: B\n")

ex_b_dir = os.path.join(base_abstract, 'example_B')
os.makedirs(ex_b_dir, exist_ok=True)
shutil.copy('extracted_images/Abstract Reasoning/image5.jpg', os.path.join(ex_b_dir, 'question.jpg'))
ex_b_ans = cv2.imread('extracted_images/Abstract Reasoning/image6.jpg')
aw_b = ex_b_ans.shape[1] / 5.0
for i, l in enumerate(['F', 'G', 'H', 'J', 'K']):
    x1, x2 = int(i * aw_b), int((i + 1) * aw_b)
    cv2.imwrite(os.path.join(ex_b_dir, f'ans_{l}.jpg'), ex_b_ans[:, x1:x2])
with open(os.path.join(ex_b_dir, 'details.txt'), 'w', encoding='utf-8') as f:
    f.write("Abstract Reasoning Example B\nProblem: Vertical line addition series\nCorrect Answer: K\n")

# Questions 1 to 20
pages_abstract = [
    ('extracted_images/Abstract Reasoning/image7.png', 1, 8),
    ('extracted_images/Abstract Reasoning/image8.png', 9, 16),
    ('extracted_images/Abstract Reasoning/image9.png', 17, 20)
]

for img_path, start_q, end_q in pages_abstract:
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
            
    rows = []
    for b in boxes:
        matched = False
        for r in rows:
            if abs(r[0][1] - b[1]) < 25:
                r.append(b)
                matched = True
                break
        if not matched:
            rows.append([b])
    rows.sort(key=lambda r: r[0][1])
    
    for idx, r in enumerate(rows):
        q_num = start_q + idx
        q_dir = os.path.join(base_abstract, f"question_{q_num:02d}")
        os.makedirs(q_dir, exist_ok=True)
        r.sort(key=lambda b: b[0])
        px, py, pw, ph = r[0]
        ax, ay, aw, ah = r[1]
        
        # 1. Question drawing (problem figures)
        cv2.imwrite(os.path.join(q_dir, 'question.png'), img[py:py+ph, px:px+pw])
        
        # 2. Individual Answer drawings
        opt_letters = ['A', 'B', 'C', 'D', 'E'] if (q_num % 2 != 0) else ['F', 'G', 'H', 'J', 'K']
        sub_w = aw / 5.0
        for opt_idx, letter in enumerate(opt_letters):
            x1 = int(ax + opt_idx * sub_w)
            x2 = int(ax + (opt_idx + 1) * sub_w)
            # individual answer drawing
            ans_img = img[ay:ay+ah, x1:x2]
            cv2.imwrite(os.path.join(q_dir, f'ans_{letter}.png'), ans_img)
            # also save as ans_A, ans_B ... for standard option index access
            std_letter = ['A', 'B', 'C', 'D', 'E'][opt_idx]
            if std_letter != letter:
                cv2.imwrite(os.path.join(q_dir, f'ans_{std_letter}.png'), ans_img)
                
        ans_key = abstract_answers[q_num]
        with open(os.path.join(q_dir, 'details.txt'), 'w', encoding='utf-8') as f:
            f.write(f"Abstract Reasoning Question {q_num:02d}\n")
            f.write(f"Question Drawing: question.png (4 problem figures in sequence)\n")
            f.write(f"Answer Options: {', '.join([f'ans_{l}.png' for l in opt_letters])}\n")
            f.write(f"Correct Answer: {ans_key}\n")

print("Abstract Reasoning done!")

# ==============================================================================
# 2. SPATIAL REASONING: Individual question and answer drawings
# ==============================================================================
print("Generating Spatial Reasoning individual drawings...")
base_spatial = 'question_bank/drawing_tests/spatial_reasoning'
os.makedirs(base_spatial, exist_ok=True)

# Examples
ex_a_sdir = os.path.join(base_spatial, 'example_A')
os.makedirs(ex_a_sdir, exist_ok=True)
ex_a_simg = cv2.imread('extracted_images/Spatial Reasoning/image2.jpg')
# image2.jpg: pattern on left (x=0 to 550), options on right
# divider is around x=550
v_ex_a = 550
cv2.imwrite(os.path.join(ex_a_sdir, 'question.jpg'), ex_a_simg[:, :v_ex_a])
opt_w_exa = (ex_a_simg.shape[1] - v_ex_a) / 4.0
for i, l in enumerate(['A', 'B', 'C', 'D']):
    x1 = int(v_ex_a + i * opt_w_exa)
    x2 = int(v_ex_a + (i + 1) * opt_w_exa)
    cv2.imwrite(os.path.join(ex_a_sdir, f'ans_{l}.jpg'), ex_a_simg[:, x1:x2])
with open(os.path.join(ex_a_sdir, 'details.txt'), 'w', encoding='utf-8') as f:
    f.write("Spatial Reasoning Example A\nCorrect Answer: D\n")

ex_b_sdir = os.path.join(base_spatial, 'example_B')
os.makedirs(ex_b_sdir, exist_ok=True)
ex_b_simg = cv2.imread('extracted_images/Spatial Reasoning/image3.jpg')
v_ex_b = 550
cv2.imwrite(os.path.join(ex_b_sdir, 'question.jpg'), ex_b_simg[:, :v_ex_b])
opt_w_exb = (ex_b_simg.shape[1] - v_ex_b) / 4.0
for i, l in enumerate(['F', 'G', 'H', 'J']):
    x1 = int(v_ex_b + i * opt_w_exb)
    x2 = int(v_ex_b + (i + 1) * opt_w_exb)
    cv2.imwrite(os.path.join(ex_b_sdir, f'ans_{l}.jpg'), ex_b_simg[:, x1:x2])
with open(os.path.join(ex_b_sdir, 'details.txt'), 'w', encoding='utf-8') as f:
    f.write("Spatial Reasoning Example B\nCorrect Answer: H\n")

# Questions 1 to 25
pages_spatial = [
    ('extracted_images/Spatial Reasoning/image4.png', 1, 5),
    ('extracted_images/Spatial Reasoning/image5.png', 6, 10),
    ('extracted_images/Spatial Reasoning/image6.png', 11, 15),
    ('extracted_images/Spatial Reasoning/image7.png', 16, 20),
    ('extracted_images/Spatial Reasoning/image8.png', 21, 25)
]

for img_path, start_q, end_q in pages_spatial:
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
        q_dir = os.path.join(base_spatial, f"question_{q_num:02d}")
        os.makedirs(q_dir, exist_ok=True)
        
        strip = gray[ry+10:ry+rh-10, rx+115:rx+135]
        v_col_idx = np.argmin(np.mean(strip, axis=0)) + 115
        div_x = rx + v_col_idx
        
        # 1. Question drawing (the unfolded 2D pattern)
        q_pattern = img[ry:ry+rh, rx:div_x]
        cv2.imwrite(os.path.join(q_dir, 'question.png'), q_pattern)
        
        # 2. Individual answer drawings (the 4 3D folded figures)
        ans_w = (rx + rw) - div_x
        opt_letters = ['A', 'B', 'C', 'D'] if (q_num % 2 != 0) else ['F', 'G', 'H', 'J']
        sub_w = ans_w / 4.0
        for opt_idx, letter in enumerate(opt_letters):
            x1 = int(div_x + opt_idx * sub_w)
            x2 = int(div_x + (opt_idx + 1) * sub_w)
            ans_fig = img[ry:ry+rh, x1:x2]
            cv2.imwrite(os.path.join(q_dir, f'ans_{letter}.png'), ans_fig)
            std_letter = ['A', 'B', 'C', 'D'][opt_idx]
            if std_letter != letter:
                cv2.imwrite(os.path.join(q_dir, f'ans_{std_letter}.png'), ans_fig)
                
        ans_key = spatial_answers[q_num]
        with open(os.path.join(q_dir, 'details.txt'), 'w', encoding='utf-8') as f:
            f.write(f"Spatial Reasoning Question {q_num:02d}\n")
            f.write(f"Question Drawing: question.png (Unfolded 2D pattern)\n")
            f.write(f"Answer Options: {', '.join([f'ans_{l}.png' for l in opt_letters])}\n")
            f.write(f"Correct Answer: {ans_key}\n")

print("Spatial Reasoning done!")

# ==============================================================================
# 3. MECHANICAL REASONING: Individual diagrams and drawings
# ==============================================================================
print("Generating Mechanical Reasoning individual drawings...")
base_mech = 'question_bank/drawing_tests/mechanical_reasoning'
os.makedirs(base_mech, exist_ok=True)

# Examples
ex_a_mdir = os.path.join(base_mech, 'example_A')
os.makedirs(ex_a_mdir, exist_ok=True)
shutil.copy('extracted_images/Mechanical Reasoning/image2.jpg', os.path.join(ex_a_mdir, 'drawing_A.jpg'))
shutil.copy('extracted_images/Mechanical Reasoning/image3.jpg', os.path.join(ex_a_mdir, 'drawing_B.jpg'))
with open(os.path.join(ex_a_mdir, 'details.txt'), 'w', encoding='utf-8') as f:
    f.write("Mechanical Reasoning Example A\nPrompt: Which ball will fly higher when the bat hits it? (If no difference, mark C.)\nCorrect Answer: A\n")

ex_b_mdir = os.path.join(base_mech, 'example_B')
os.makedirs(ex_b_mdir, exist_ok=True)
shutil.copy('extracted_images/Mechanical Reasoning/image4.jpg', os.path.join(ex_b_mdir, 'question.jpg'))
with open(os.path.join(ex_b_mdir, 'details.txt'), 'w', encoding='utf-8') as f:
    f.write("Mechanical Reasoning Example B\nPrompt: Which weighs more? (If equal, mark C.)\nCorrect Answer: C\n")

# Questions 1 to 30
page_cuts = {
    6: {'v_div': 248, 'top': 47, 'left': [245, 445], 'right': [245, 445], 'bot': 675, 'start': 1},
    7: {'v_div': 266, 'top': 53, 'left': [271, 474], 'right': [271, 474], 'bot': 685, 'start': 7},
    8: {'v_div': 306, 'top': 45, 'left': [318, 570], 'right': [318, 575], 'bot': 835, 'start': 13},
    9: {'v_div': 312, 'top': 59, 'left': [316, 559], 'right': [316, 555], 'bot': 785, 'start': 19},
    10: {'v_div': 292, 'top': 61, 'left': [321, 560], 'right': [321, 554], 'bot': 805, 'start': 25}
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
        ql_dir = os.path.join(base_mech, f"question_{ql_num:02d}")
        os.makedirs(ql_dir, exist_ok=True)
        y1, y2 = l_cuts[i], l_cuts[i+1]
        card_l = img[y1+3:y2-3, 10:v_div-3]
        # Crop the drawing itself (below the text header, ~45px)
        diag_l = card_l[45:, :]
        cv2.imwrite(os.path.join(ql_dir, 'question.png'), diag_l)
        with open(os.path.join(ql_dir, 'details.txt'), 'w', encoding='utf-8') as f:
            f.write(f"Mechanical Reasoning Question {ql_num:02d}\n")
            f.write(f"Drawing: question.png\n")
            f.write(f"Correct Answer: {mechanical_answers[ql_num]}\n")
            
        # Right question
        qr_num = start_q + 3 + i
        qr_dir = os.path.join(base_mech, f"question_{qr_num:02d}")
        os.makedirs(qr_dir, exist_ok=True)
        ry1, ry2 = r_cuts[i], r_cuts[i+1]
        card_r = img[ry1+3:ry2-3, v_div+4:w-10]
        diag_r = card_r[45:, :]
        cv2.imwrite(os.path.join(qr_dir, 'question.png'), diag_r)
        with open(os.path.join(qr_dir, 'details.txt'), 'w', encoding='utf-8') as f:
            f.write(f"Mechanical Reasoning Question {qr_num:02d}\n")
            f.write(f"Drawing: question.png\n")
            f.write(f"Correct Answer: {mechanical_answers[qr_num]}\n")

print("Mechanical Reasoning done!")

