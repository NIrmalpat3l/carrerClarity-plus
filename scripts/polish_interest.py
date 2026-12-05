import re

with open('question_bank/txt_format/interest_inventory_pairs.txt', 'r', encoding='utf-8') as f:
    text = f.read()

# Polishing known OCR artifacts
corrections = [
    (r'P Prepare from leaves\s+\[Factor: Outdoor \(G\)\]\n\s+Option B: manure\s+\[Factor: None \(None\)\]',
     r'Prepare manure from leaves  [Factor: Outdoor (G)]\n  Option B: Carry on the money lending business  [Factor: Business (B)]'),
    (r'W Write basic education\s+\[Factor: Social \(E\)\]\n\s+Option B: essays on\s+\[Factor: None \(None\)\]',
     r'Write essays on basic education  [Factor: Social (E)]\n  Option B: Work as a bill clerk at a leading shop  [Factor: Clerical (F)]'),
    (r'Listen to instrumental music radio\s+\[Factor: Aesthetic \(D\)\]\n\s+Option B: on a\s+\[Factor: None \(None\)\]',
     r"Listen to instrumental music on a radio  [Factor: Aesthetic (D)]\n  Option B: Grow plants in one's garden  [Factor: Outdoor (G)]"),
    (r'S Study the blood p\s+\[Factor: Scientific \(C\)\]',
     r'Study the blood circulation activity  [Factor: Scientific (C)]'),
    (r'P Participate[^\n]*competition[^\n]*', 'Participate in picture drawing competitions'),
    (r'T Transplant season\s+the plants in garden\s+a g', 'Transplant the plants in a garden'),
    (r'Do h horse riding', 'Do horse riding'),
    (r'M Make silken borders', 'Make silken borders'),
    (r'Work in a m machine tool factory Record', 'Work in a machine tool factory'),
    (r'Prepare cycle licenses in municipal office a', 'Prepare cycle licenses in a municipal office'),
]

for pat, repl in corrections:
    text = re.sub(pat, repl, text)

# Clean up single letter stutter like "m machine", "f files", "c clerk"
text = re.sub(r'\bm machine\b', 'machine', text)
text = re.sub(r'\bf files\b', 'files', text)
text = re.sub(r'\bc clerk\b', 'clerk', text)
text = re.sub(r'\bp w plants\b', 'plants', text)

with open('question_bank/txt_format/interest_inventory_pairs.txt', 'w', encoding='utf-8') as f:
    f.write(text)

print("Polished interest_inventory_pairs.txt successfully!")

