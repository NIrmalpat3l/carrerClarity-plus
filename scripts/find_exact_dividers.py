import cv2
import numpy as np

for p_num in [6, 7, 8, 9, 10]:
    img = cv2.imread(f'extracted_images/Mechanical Reasoning/image{p_num}.png')
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    h, w = gray.shape
    
    mid_strip = gray[int(h*0.1):int(h*0.9), int(w*0.45):int(w*0.55)]
    v_div = int(w*0.45) + np.argmin(np.mean(mid_strip, axis=0))
    
    # We can detect the horizontal lines by looking for rows with low mean intensity across the column
    left_means = np.mean(gray[:, 30:v_div-30], axis=1)
    right_means = np.mean(gray[:, v_div+30:w-30], axis=1)
    
    # find local minima in left_means below 240
    def find_dividers(means, top_min=50, bot_max=h-40):
        divs = []
        for y in range(top_min, bot_max):
            if means[y] < 235 and means[y] <= np.min(means[max(0, y-10):min(len(means), y+10)]):
                if not divs or abs(divs[-1] - y) > 30:
                    divs.append(y)
        return divs
        
    print(f"Page {p_num}:")
    print(f"  v_div = {v_div}")
    print(f"  left_divs = {find_dividers(left_means)}")
    print(f"  right_divs = {find_dividers(right_means)}")

