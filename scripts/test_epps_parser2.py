import sys; sys.path.append('scripts')
import parse_epps_clean as pec
import re

items = {}
curr_id = None
curr_opt = None
opt_a = ""
opt_b = ""

for line in pec.all_lines:
    line = line.strip()
    if not line:
        continue
    line = re.sub(r'\bIlike\b', 'I like', line)
    line = re.sub(r'\bAI\b', 'A I', line)
    line = re.sub(r'\bBI\b', 'B I', line)
    line = re.sub(r'\bundertake\b', 'undertake', line)
    
    # 1. Number alone: e.g. "147"
    m_num_alone = re.match(r'^(\d{1,3})$', line)
    if m_num_alone and 1 <= int(m_num_alone.group(1)) <= 225:
        if curr_id:
            items[curr_id] = {'A': opt_a.strip(), 'B': opt_b.strip()}
        curr_id = int(m_num_alone.group(1))
        curr_opt = None
        opt_a = ""
        opt_b = ""
        continue

    # 2. Number + A: e.g. "147 A I like..." or "147 I like..."
    m_num_a = re.match(r'^(\d{1,3})\s+(?:A\s+)?(.*)', line)
    if m_num_a and 1 <= int(m_num_a.group(1)) <= 225 and (curr_id is None or int(m_num_a.group(1)) > curr_id or 'A' in line[:8]):
        # Check if this isn't just continuation text with numbers
        num_val = int(m_num_a.group(1))
        if curr_id is None or (curr_id < num_val <= curr_id + 3) or num_val in [1, 16, 34, 49, 65, 82, 97, 115, 131, 145, 161, 178, 194, 209]:
            if curr_id:
                items[curr_id] = {'A': opt_a.strip(), 'B': opt_b.strip()}
            curr_id = num_val
            curr_opt = 'A'
            rest = m_num_a.group(2)
            rest = re.sub(r'^A\s+', '', rest)
            opt_a = rest
            opt_b = ""
            continue

    # 3. Starts with A alone
    if curr_id and curr_opt is None and re.match(r'^A\s+(.*)', line):
        curr_opt = 'A'
        opt_a = re.sub(r'^A\s+', '', line)
        continue

    # 4. Starts with B
    if curr_id and re.match(r'^B\s+(.*)', line):
        curr_opt = 'B'
        opt_b = re.sub(r'^B\s+', '', line)
        continue

    # 5. Embedded B
    if curr_opt == 'A':
        m_b = re.search(r'\s+B\s+(.*)', line)
        if m_b:
            opt_a += " " + line[:m_b.start()]
            curr_opt = 'B'
            opt_b = m_b.group(1)
        else:
            opt_a += " " + line
    elif curr_opt == 'B':
        opt_b += " " + line

if curr_id:
    items[curr_id] = {'A': opt_a.strip(), 'B': opt_b.strip()}

print(f"Total parsed EPPS items: {len(items)}")
missing = [x for x in range(1, 226) if x not in items]
print(f"Missing IDs: {missing}")

