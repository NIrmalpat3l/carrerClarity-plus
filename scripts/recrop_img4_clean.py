import cv2

out_dir = 'public/images/question-bank/aptitude/numerical'
img4 = cv2.imread('extracted_images/Numerical Reasoning/image4.png')
cuts4 = [65, 272, 426, 643, 825]
for r in range(4):
    y1, y2 = cuts4[r], cuts4[r+1]
    q = 17 + r
    cv2.imwrite(f"{out_dir}/q{q:02d}_card.png", img4[y1+3:y2-3, 10:img4.shape[1]-10])

print("Re-cropped Q17-20 with exact cuts.")

