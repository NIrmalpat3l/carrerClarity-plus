import cv2
import numpy as np

# Let's inspect image6.png
img = cv2.imread('extracted_images/Mechanical Reasoning/image6.png')
h, w, _ = img.shape

# Let's check the 3 left questions and 3 right questions
# Let's write a test crop with various y coordinates and check them
left_cuts = [45, 246, 446, 680]
right_cuts = [45, 245, 446, 680]

print(f"Image 6 size: {w}x{h}")
for i in range(3):
    print(f"Left Q{i+1}: y={left_cuts[i]} to {left_cuts[i+1]}")
    print(f"Right Q{i+4}: y={right_cuts[i]} to {right_cuts[i+1]}")

