import cv2
import os

out_dir = 'public/images/question-bank/aptitude/numerical'
os.makedirs(out_dir, exist_ok=True)

# Image 2 (596 x 857): Q1-4 left, Q5-8 right
# Image 3 (613 x 839): Q9-12 left, Q13-16 right
# Image 4 (296 x 831): Q17-20 single column

def crop_grid_page(path, start_q, w, h, v_div, h_lines):
    img = cv2.imread(path)
    for r in range(4):
        y1, y2 = h_lines[r], h_lines[r+1]
        ql = start_q + r
        qr = start_q + 4 + r
        crop_l = img[y1+2:y2-2, 10:v_div-2]
        crop_r = img[y1+2:y2-2, v_div+2:w-10]
        cv2.imwrite(f"{out_dir}/q{ql:02d}_card.png", crop_l)
        cv2.imwrite(f"{out_dir}/q{qr:02d}_card.png", crop_r)

# Page 10 (image2.png)
# let's find the lines in image2
img2 = cv2.imread('extracted_images/Numerical Reasoning/image2.png')
print(f"img2 shape: {img2.shape}")

# Page 11 (image3.png)
img3 = cv2.imread('extracted_images/Numerical Reasoning/image3.png')
print(f"img3 shape: {img3.shape}")

# Page 12 (image4.png)
img4 = cv2.imread('extracted_images/Numerical Reasoning/image4.png')
print(f"img4 shape: {img4.shape}")

