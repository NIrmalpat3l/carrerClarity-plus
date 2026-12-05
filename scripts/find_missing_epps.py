import sys; sys.path.append('scripts')
import parse_epps_clean as pec
import re

missing = [48, 52, 147, 148, 162, 174, 176, 177, 180, 181, 182, 186, 189, 191]

for line in pec.all_lines:
    for m in missing:
        if re.search(rf'\b{m}\b', line):
            print(f"Match for {m}: {line}")

