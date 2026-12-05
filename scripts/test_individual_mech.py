import cv2
import os

out_dir = 'question_bank/drawing_tests/mechanical_reasoning/question_01'
os.makedirs(out_dir, exist_ok=True)

img = cv2.imread('public/images/question-bank/aptitude/mechanical/q01_card.png')

# Top 45 pixels are text ("1 Which hammock..."), below 45 is the drawing!
diag = img[48:, :]
cv2.imwrite(f"{out_dir}/question.png", diag)

print("Mechanical Q1 drawing saved.")

