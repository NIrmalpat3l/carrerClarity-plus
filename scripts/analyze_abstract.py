import cv2
import numpy as np
from PIL import Image

def analyze_page(img_path):
    img = Image.open(img_path)
    print(f"File: {img_path}, size={img.size}")
    # Convert to grayscale
    gray = np.array(img.convert('L'))
    # Find horizontal lines or content bounds
    # Let's inspect rows
    return img.size

print("Abstract Reasoning:")
analyze_page('extracted_images/Abstract Reasoning/image7.png')
analyze_page('extracted_images/Abstract Reasoning/image8.png')
analyze_page('extracted_images/Abstract Reasoning/image9.png')

