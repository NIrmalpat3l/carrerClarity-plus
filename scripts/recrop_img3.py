import cv2

out_dir = 'public/images/question-bank/aptitude/numerical'
img3 = cv2.imread('extracted_images/Numerical Reasoning/image3.png')
v_div3 = 312
cuts3 = [40, 245, 455, 607, 825]
for r in range(4):
    y1, y2 = cuts3[r], cuts3[r+1]
    ql = 9 + r
    qr = 13 + r
    cv2.imwrite(f"{out_dir}/q{ql:02d}_card.png", img3[y1+2:y2-2, 10:v_div3-2])
    cv2.imwrite(f"{out_dir}/q{qr:02d}_card.png", img3[y1+2:y2-2, v_div3+2:img3.shape[1]-10])

print("Re-cropped Q9-16.")

