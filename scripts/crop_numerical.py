import cv2

out_dir = 'public/images/question-bank/aptitude/numerical'

# img2: Q1-4 (left), Q5-8 (right)
img2 = cv2.imread('extracted_images/Numerical Reasoning/image2.png')
# let's define the 4 rows: [60, 260, 460, 660, 835]
# v_div ~ 298
v_div2 = 298
cuts2 = [60, 260, 460, 660, 835]
for r in range(4):
    y1, y2 = cuts2[r], cuts2[r+1]
    ql = 1 + r
    qr = 5 + r
    cv2.imwrite(f"{out_dir}/q{ql:02d}_card.png", img2[y1+2:y2-2, 10:v_div2-2])
    cv2.imwrite(f"{out_dir}/q{qr:02d}_card.png", img2[y1+2:y2-2, v_div2+2:img2.shape[1]-10])

# img3: Q9-12 (left), Q13-16 (right)
img3 = cv2.imread('extracted_images/Numerical Reasoning/image3.png')
v_div3 = 312
cuts3 = [40, 245, 445, 650, 825]
for r in range(4):
    y1, y2 = cuts3[r], cuts3[r+1]
    ql = 9 + r
    qr = 13 + r
    cv2.imwrite(f"{out_dir}/q{ql:02d}_card.png", img3[y1+2:y2-2, 10:v_div3-2])
    cv2.imwrite(f"{out_dir}/q{qr:02d}_card.png", img3[y1+2:y2-2, v_div3+2:img3.shape[1]-10])

# img4: Q17-20 (single column)
img4 = cv2.imread('extracted_images/Numerical Reasoning/image4.png')
cuts4 = [65, 270, 480, 660, 825]
for r in range(4):
    y1, y2 = cuts4[r], cuts4[r+1]
    q = 17 + r
    cv2.imwrite(f"{out_dir}/q{q:02d}_card.png", img4[y1+2:y2-2, 10:img4.shape[1]-10])

print("Cropped all 20 Numerical cards.")

