import cv2

def test_spatial_boxes(path):
    img = cv2.imread(path)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    _, thresh = cv2.threshold(gray, 230, 255, cv2.THRESH_BINARY_INV)
    contours, _ = cv2.findContours(thresh, cv2.RETR_TREE, cv2.CHAIN_APPROX_SIMPLE)
    boxes = []
    w_img = gray.shape[1]
    for cnt in contours:
        x, y, w, h = cv2.boundingRect(cnt)
        # Look for big row boxes or question / answer boxes
        if w > 100 and h > 80 and w < w_img * 0.95:
            boxes.append((x, y, w, h))
    boxes.sort(key=lambda b: (b[1], b[0]))
    print(f"=== {path} ({len(boxes)} boxes) ===")
    for b in boxes:
        print(f"  x={b[0]}, y={b[1]}, w={b[2]}, h={b[3]}")

for i in range(4, 9):
    test_spatial_boxes(f'extracted_images/Spatial Reasoning/image{i}.png')

