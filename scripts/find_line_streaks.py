import cv2
import numpy as np

for p_num in [8, 9, 10]:
    img = cv2.imread(f'extracted_images/Mechanical Reasoning/image{p_num}.png')
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    h, w = gray.shape
    
    # Check rows that have a straight horizontal line
    # A line has at least 150 consecutive pixels of near-black/gray
    print(f"=== Page {p_num} (h={h}, w={w}) ===")
    for y in range(40, h-30):
        # find longest streak of pixels < 180
        row = (gray[y, :] < 180).astype(int)
        # compute streak lengths
        diffs = np.diff(np.concatenate(([0], row, [0])))
        starts = np.where(diffs == 1)[0]
        ends = np.where(diffs == -1)[0]
        lengths = ends - starts
        max_streak = np.max(lengths) if len(lengths) > 0 else 0
        if max_streak > w * 0.35:
            print(f"  y={y}: max_streak={max_streak}, starts={starts[np.argmax(lengths)]}")

