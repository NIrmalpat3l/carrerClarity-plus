from parse_interest_full import parsed_items

found_ids = set(it['id'] for it in parsed_items)
all_ids = set(range(1, 169))
missing = sorted(list(all_ids - found_ids))
print(f"Missing IDs: {missing}")

