import cv2
import os

out_dir = 'question_bank/drawing_tests/spatial_reasoning/question_01'
os.makedirs(out_dir, exist_ok=True)

img = cv2.imread('extracted_images/Spatial Reasoning/image4.png')

# Row 1:
# Pattern: x=80, y=88, w=126, h=128
# Answer: x=206, y=88, w=306, h=128
px, py, pw, ph = 80, 88, 126, 128
ax, ay, aw, ah = 206, 88, 306, 128

# Question pattern:
cv2.imwrite(f"{out_dir}/question.png", img[py:py+ph, px:px+pw])

# Individual answers:
opt_names = ['A', 'B', 'C', 'D']
opt_w = aw / 4.0
for idx, name in enumerate(opt_names):
    x1 = int(ax + idx * opt_w)
    x2 = int(ax + (idx + 1) * opt_w)
    cv2.imwrite(f"{out_dir}/ans_{name}.png", img[py:py+ph, x1:x2])

print("Spatial Q1 individual images saved.")

