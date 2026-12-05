import json

with open('scratch/temp.txt', 'w') as f:
    pass

# Check missing IDs
import scripts.parse_interest_full as pif
found_ids = set(it['id'] for it in pif.parsed_items)
all_ids = set(range(1, 169))
missing = sorted(list(all_ids - found_ids))
print(f"Missing IDs: {missing}")

