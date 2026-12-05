import cv2

def test_boxes(path):
    img = cv2.imread(path)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    _, thresh = cv2.threshold(gray, 230, 255, cv2.THRESH_BINARY_INV)
    contours, _ = cv2.findContours(thresh, cv2.RETR_TREE, cv2.CHAIN_APPROX_SIMPLE)
    boxes = []
    w_img = gray.shape[1]
    for cnt in contours:
        x, y, w, h = cv2.boundingRect(cnt)
        if w > 150 and h > 35 and w < w_img * 0.9:
            boxes.append((x, y, w, h))
    boxes.sort(key=lambda b: (b[1], b[0]))
    print(f"=== {path} ({len(boxes)} boxes) ===")
    for b in boxes:
        print(f"  x={b[0]}, y={b[1]}, w={b[2]}, h={b[3]}")

test_boxes('extracted_images/Abstract Reasoning/image8.png')
test_boxes('extracted_images/Abstract Reasoning/image9.png')

