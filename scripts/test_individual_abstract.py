import cv2
import os

out_dir = 'question_bank/drawing_tests/abstract_reasoning/question_01'
os.makedirs(out_dir, exist_ok=True)

img = cv2.imread('extracted_images/Abstract Reasoning/image7.png')

# Row 1 coordinates:
# Problem box: x=78, y=120, w=207, h=53
# Answer box: x=334, y=120, w=258, h=53
px, py, pw, ph = 78, 120, 207, 53
ax, ay, aw, ah = 334, 120, 258, 53

# Question drawing: Problem Figures
q_crop = img[py:py+ph, px:px+pw]
cv2.imwrite(f"{out_dir}/question.png", q_crop)

# Individual Answer Figures: 5 separate boxes
opt_w = aw / 5.0
opt_names = ['A', 'B', 'C', 'D', 'E']
for idx, name in enumerate(opt_names):
    x1 = int(ax + idx * opt_w)
    x2 = int(ax + (idx + 1) * opt_w)
    # individual box only (the drawing inside each box)
    ans_box = img[ay:ay+ah, x1:x2]
    cv2.imwrite(f"{out_dir}/ans_{name}.png", ans_box)

print("Question 1 individual drawings saved.")

