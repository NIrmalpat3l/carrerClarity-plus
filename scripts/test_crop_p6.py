import cv2

img = cv2.imread('extracted_images/Mechanical Reasoning/image6.png')
v_div = 248

left_cuts = [48, 246, 446, 675]
right_cuts = [48, 245, 446, 675]

for i in range(3):
    q_left = img[left_cuts[i]+2:left_cuts[i+1]-2, 10:v_div-2]
    q_right = img[right_cuts[i]+2:right_cuts[i+1]-2, v_div+4:img.shape[1]-10]
    cv2.imwrite(f'public/images/question-bank/aptitude/mechanical/q0{i+1}_card.png', q_left)
    cv2.imwrite(f'public/images/question-bank/aptitude/mechanical/q0{i+4}_card.png', q_right)

print("Page 6 cropped.")

