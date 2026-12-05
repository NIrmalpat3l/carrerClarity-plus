import os, re, json, glob

factor_symbols = {
    'Mechanical': 'A',
    'Business': 'B',
    'Scientific': 'C',
    'Aesthetic': 'D',
    'Social': 'E',
    'Clerical': 'F',
    'Outdoor': 'G'
}

# 1. Parse Interest
with open('question_bank/txt_format/interest_inventory_pairs.md', 'r', encoding='utf-8') as f:
    text = f.read()

interest_raw = re.findall(r'(\d+)\.\s*A\)\s*\[(.*?)\]\s*(.*?)\n\s*B\)\s*\[(.*?)\]\s*(.*?)(?=\n\d+\.|\Z)', text, re.DOTALL)
interest_items = []
for qid, fA, tA, fB, tB in interest_raw:
    interest_items.append({
        'id': int(qid),
        'options': [
            {'letter': 'A', 'text': tA.strip(), 'factor': fA.strip(), 'symbol': factor_symbols.get(fA.strip(), 'A')},
            {'letter': 'B', 'text': tB.strip(), 'factor': fB.strip(), 'symbol': factor_symbols.get(fB.strip(), 'B')}
        ]
    })
print(f'Parsed Interest: {len(interest_items)} items')

# 2. Parse Personality EPPS
with open('question_bank/txt_format/personality_epps_pairs.md', 'r', encoding='utf-8') as f:
    text = f.read()
epps_raw = re.findall(r'(\d+)\.\s*A\)\s*(.*?)\n\s*B\)\s*(.*?)(?=\n\d+\.|\Z)', text, re.DOTALL)
personality_items = []
for qid, tA, tB in epps_raw:
    personality_items.append({
        'id': int(qid),
        'options': [
            {'letter': 'A', 'text': tA.strip()},
            {'letter': 'B', 'text': tB.strip()}
        ]
    })
print(f'Parsed Personality: {len(personality_items)} items')

# 3. Parse Work Values
with open('question_bank/txt_format/work_values_inventory.md', 'r', encoding='utf-8') as f:
    text = f.read()
values_raw = re.findall(r'(\d+)\.\s*([^:]+):\s*(.*?)\n\s*A\)', text)
values_items = []
section_titles = {
    1: 'Core Life Values',
    2: 'Work Environments',
    3: 'Work Interactions',
    4: 'Work Activities'
}
for qid, name, definition in values_raw:
    q_num = int(qid)
    sec = 1 if q_num <= 10 else 2 if q_num <= 20 else 3 if q_num <= 30 else 4
    values_items.append({
        'id': q_num,
        'name': name.strip(),
        'definition': definition.strip(),
        'section': sec,
        'sectionTitle': section_titles[sec],
        'options': ['Always Important', 'Sort Of Important', 'Not Important']
    })
print(f'Parsed Work Values: {len(values_items)} items')

# 4. Parse Verbal Reasoning
with open('question_bank/txt_format/verbal_reasoning_pairs.md', 'r', encoding='utf-8') as f:
    text = f.read()

parts = re.split(r'\*\*(\d+)\.\*\*', text)
verbal_items = []
for i in range(1, len(parts), 2):
    qid = int(parts[i])
    body = parts[i+1]
    ans_match = re.search(r'\*\*Answer:\s*([A-Z])', body)
    ans = ans_match.group(1) if ans_match else ''
    exp_match = re.search(r'\*\*Answer:[^*]+\*\*\.?(.*)', body, re.DOTALL)
    exp = exp_match.group(1).strip() if exp_match else ''
    opts_match = re.findall(r'([A-Z])\)\s*(.*?)(?=\n\s*[A-Z]\)|\n\s*\*\*Answer|\Z)', body)
    opts = [{'letter': o[0], 'text': o[1].strip()} for o in opts_match]
    prompt_match = re.search(r'^(.*?)(?=\n\s*[A-Z]\))', body.strip(), re.DOTALL)
    prompt = prompt_match.group(1).strip() if prompt_match else ''
    verbal_items.append({
        'id': qid,
        'prompt': prompt,
        'options': opts,
        'answer': ans,
        'explanation': exp
    })
print(f'Parsed Verbal: {len(verbal_items)} items')

# 5. Parse Numerical Reasoning
with open('question_bank/txt_format/numerical_reasoning.md', 'r', encoding='utf-8') as f:
    text = f.read()

parts = re.split(r'\*\*(\d+)\.\*\*', text)
numerical_items = []
for i in range(1, len(parts), 2):
    qid = int(parts[i])
    body = parts[i+1]
    ans_match = re.search(r'\*\*Answer:\s*([A-Z])', body)
    ans = ans_match.group(1) if ans_match else ''
    exp_match = re.search(r'\*\*Answer:[^*]+\*\*\.?(.*)', body, re.DOTALL)
    exp = exp_match.group(1).strip() if exp_match else ''
    opts_match = re.findall(r'([A-Z])\)\s*(.*?)(?=\n\s*[A-Z]\)|\n\s*\*\*Answer|\Z)', body)
    opts = [{'letter': o[0], 'text': o[1].strip()} for o in opts_match]
    prompt_match = re.search(r'^(.*?)(?=\n\s*[A-Z]\))', body.strip(), re.DOTALL)
    prompt = prompt_match.group(1).strip() if prompt_match else ''
    numerical_items.append({
        'id': qid,
        'prompt': prompt,
        'options': opts,
        'answer': ans,
        'explanation': exp
    })
print(f'Parsed Numerical: {len(numerical_items)} items')

# 6. Parse Mechanical Reasoning
with open('question_bank/txt_format/mechanical_reasoning.txt', 'r', encoding='utf-8') as f:
    text = f.read()
mech_pattern = r'Question\s+(\d+):\s*\n\s*Prompt:\s*(.*?)\n\s*Options:\s*\n\s*A:\s*(.*?)\n\s*B:\s*(.*?)\n\s*C:\s*(.*?)\n\s*Correct Answer:\s*([A-Z])'
mech_raw = re.findall(mech_pattern, text)
mech_items = []
for qid, prompt, oA, oB, oC, ans in mech_raw:
    pad = str(int(qid)).zfill(2)
    mech_items.append({
        'id': int(qid),
        'prompt': prompt.strip(),
        'image': f'/question_bank/drawing_tests/mechanical_reasoning/question_{pad}/question.png',
        'options': [
            {'letter': 'A', 'text': oA.strip()},
            {'letter': 'B', 'text': oB.strip()},
            {'letter': 'C', 'text': oC.strip()}
        ],
        'answer': ans.strip()
    })
print(f'Parsed Mechanical: {len(mech_items)} items')

# 7. Parse Abstract Reasoning
abstract_folders = sorted(glob.glob('question_bank/drawing_tests/abstract_reasoning/question_*'))
abstract_items = []
for folder in abstract_folders:
    q_num = int(re.search(r'question_(\d+)', folder).group(1))
    pad = str(q_num).zfill(2)
    with open(os.path.join(folder, 'details.txt'), 'r') as f:
        dt = f.read()
    ans = re.search(r'Correct Answer:\s*([A-Z])', dt).group(1)
    letters = ['F', 'G', 'H', 'J', 'K'] if q_num % 2 == 0 else ['A', 'B', 'C', 'D', 'E']
    file_letters = ['A', 'B', 'C', 'D', 'E']
    opts = []
    for l_label, f_label in zip(letters, file_letters):
        opts.append({
            'letter': l_label,
            'image': f'/question_bank/drawing_tests/abstract_reasoning/question_{pad}/ans_{f_label}.png'
        })
    abstract_items.append({
        'id': q_num,
        'prompt': 'Which of the answer figures comes next in the problem figures series?',
        'questionImage': f'/question_bank/drawing_tests/abstract_reasoning/question_{pad}/question.png',
        'options': opts,
        'answer': ans
    })
print(f'Parsed Abstract: {len(abstract_items)} items')

# 8. Parse Spatial Reasoning
spatial_folders = sorted(glob.glob('question_bank/drawing_tests/spatial_reasoning/question_*'))
spatial_items = []
for folder in spatial_folders:
    q_num = int(re.search(r'question_(\d+)', folder).group(1))
    pad = str(q_num).zfill(2)
    with open(os.path.join(folder, 'details.txt'), 'r') as f:
        dt = f.read()
    ans = re.search(r'Correct Answer:\s*([A-Z])', dt).group(1)
    letters = ['F', 'G', 'H', 'J'] if q_num % 2 == 0 else ['A', 'B', 'C', 'D']
    file_letters = ['A', 'B', 'C', 'D']
    opts = []
    for l_label, f_label in zip(letters, file_letters):
        opts.append({
            'letter': l_label,
            'image': f'/question_bank/drawing_tests/spatial_reasoning/question_{pad}/ans_{f_label}.png'
        })
    spatial_items.append({
        'id': q_num,
        'prompt': 'Which of these 3D folded figures can be made from the unfolded pattern?',
        'questionImage': f'/question_bank/drawing_tests/spatial_reasoning/question_{pad}/question.png',
        'options': opts,
        'answer': ans
    })
print(f'Parsed Spatial: {len(spatial_items)} items')

# Build the final JS file
output_path = 'src/data/questionBanks.js'

js_content = f"""// AUTO-GENERATED QUESTION BANK DATA MODULE
// Source instruments:
// 1. Interest Record (Raghuraj Pal Singh) - 168 pairs
// 2. Edwards Personal Preference Schedule (EPPS) - 225 pairs
// 3. Work Values Inventory - 40 values across 4 categories
// 4. Differential Aptitude Tests (DAT) - Verbal, Numerical, Abstract, Spatial, Mechanical

export const interestFactors = [
  {{
    name: 'Mechanical',
    symbol: 'A',
    title: 'Mechanical & Practical Engineering',
    description: 'Strong interest in operating, assembling, maintaining, and repairing machinery, tools, electrical devices, and technical hardware.',
    attributes: 'Hands-on dexterity, mechanical troubleshooting, practical spatial aptitude, system diagnostics.',
    careers: 'Mechanical Engineer · Robotics Engineer · Automobile Designer · Aerospace Specialist · Mechatronics Lead',
    courses: 'B.Tech Mechanical / Mechatronics · Automobile Engineering · Industrial Robotics · Applied Physics',
    color: '#0e7490'
  }},
  {{
    name: 'Business',
    symbol: 'B',
    title: 'Commerce, Management & Entrepreneurship',
    description: 'Interest in commercial transactions, financial trends, market operations, selling, negotiation, enterprise management, and resource allocation.',
    attributes: 'Persuasion, financial literacy, commercial strategy, risk management, executive decision-making.',
    careers: 'Entrepreneur · Investment Analyst · Business Development Director · Financial Strategist · Product Manager',
    courses: 'BBA / MBA · Commerce & Accounting (CA/CFA) · Economics (Hons) · International Trade',
    color: '#059669'
  }},
  {{
    name: 'Scientific',
    symbol: 'C',
    title: 'Scientific Research & Empirical Inquiry',
    description: 'Interest in physical laws, biological phenomena, laboratory experimentation, data investigation, medical science, and research hypotheses.',
    attributes: 'Analytical reasoning, hypothesis testing, empirical rigor, research methodology, scientific curiosity.',
    careers: 'Research Scientist · Bio-Medical Specialist · Data Scientist · Physician · Laboratory Director',
    courses: 'B.Sc / M.Sc Pure Sciences · MBBS / Medicine · Biotechnology · Applied Data Science · Bioinformatics',
    color: '#2563eb'
  }},
  {{
    name: 'Aesthetic',
    symbol: 'D',
    title: 'Creative Arts, Design & Expression',
    description: 'Interest in visual aesthetics, fine arts, creative writing, architectural composition, music, and decorative or multimedia crafts.',
    attributes: 'Visual sensibility, storytelling, divergent creative thinking, aesthetic nuance, conceptual design.',
    careers: 'Architect · UX/UI Designer · Fine Artist · Creative Director · Author / Screenwriter · Interior Architect',
    courses: 'B.Arch · Fine Arts (BFA) · Visual Communication · Fashion & Industrial Design · Creative Writing',
    color: '#7c3aed'
  }},
  {{
    name: 'Social',
    symbol: 'E',
    title: 'Human Services, Education & Guidance',
    description: 'Interest in helping people grow, teaching, mentoring, community leadership, psychological counseling, and public welfare initiatives.',
    attributes: 'Active listening, empathy, interpersonal communication, civic leadership, collaborative facilitation.',
    careers: 'School / Career Counselor · Educator / Professor · Clinical Psychologist · HR Specialist · NGO Director',
    courses: 'B.A / M.A Psychology · Education (B.Ed/M.Ed) · Social Work (MSW) · Public Policy · Human Resource Dev',
    color: '#ea580c'
  }},
  {{
    name: 'Clerical',
    symbol: 'F',
    title: 'Administrative Systems & Organization',
    description: 'Interest in meticulous documentation, accounting sheets, official correspondence, database records, and procedural accuracy.',
    attributes: 'Attention to detail, organizational discipline, systematic data entry, precision, audit readiness.',
    careers: 'Operations Director · Chartered Accountant · Records Manager · Compliance Officer · Information Registrar',
    courses: 'B.Com Accounting & Finance · Corporate Governance · Information Systems Management · Public Administration',
    color: '#475569'
  }},
  {{
    name: 'Outdoor',
    symbol: 'G',
    title: 'Field Operations & Natural Environment',
    description: 'Interest in physical outdoor work, agriculture, wildlife conservation, forestry, athletics, geology, and fieldwork logistics.',
    attributes: 'Physical resilience, environmental awareness, fieldwork adaptability, observational stamina.',
    careers: 'Agricultural Officer · Environmental Consultant · Wildlife Biologist · Sports Coach · Geologist / Surveyor',
    courses: 'B.Sc Agriculture · Environmental Science · Forestry & Ecology · Geology · Sports Science',
    color: '#65a30d'
  }}
];

export const personalityNeeds = [
  {{ symbol: 'ACH', name: 'Achievement', description: 'Drive to accomplish challenging tasks, solve difficult problems, and reach mastery.' }},
  {{ symbol: 'DEF', name: 'Deference', description: 'Respect for established procedures, willingness to follow guidance from respected mentors.' }},
  {{ symbol: 'ORD', name: 'Order', description: 'Preference for structured routines, tidy arrangements, and systematic planning.' }},
  {{ symbol: 'EXH', name: 'Exhibition', description: 'Desire to be heard, share experiences, present ideas to groups, and stand out.' }},
  {{ symbol: 'AUT', name: 'Autonomy', description: 'Need for independence, freedom of decision, and self-directed work arrangements.' }},
  {{ symbol: 'AFF', name: 'Affiliation', description: 'Value placed on forming loyal friendships, teamwork, and strong social bonds.' }},
  {{ symbol: 'INT', name: 'Intraception', description: 'Desire to analyze psychological motivations, understand why people behave as they do.' }},
  {{ symbol: 'SUC', name: 'Succorance', description: 'Appreciation for supportive environments, encouragement, and empathetic peer feedback.' }},
  {{ symbol: 'DOM', name: 'Dominance', description: 'Readiness to step into leadership, supervise workflows, and influence decisions.' }},
  {{ symbol: 'ABA', name: 'Abasement', description: 'Self-reflective humility, willingness to acknowledge errors and accept responsibility.' }},
  {{ symbol: 'NUR', name: 'Nurturance', description: 'Compassion for peers, eagerness to provide assistance and care to those in need.' }},
  {{ symbol: 'CHG', name: 'Change', description: 'Enthusiasm for novelty, variety, travel, and exploring fresh methodologies.' }},
  {{ symbol: 'END', name: 'Endurance', description: 'Grit, persistence, and staying focused on long-term goals despite obstacles.' }},
  {{ symbol: 'HET', name: 'Sociability', description: 'Comfort and enjoyment in active co-ed social environments and community events.' }},
  {{ symbol: 'AGG', name: 'Assertiveness', description: 'Directness in expressing viewpoints, challenging assumptions, and speaking out.' }}
];

export const interestQuestions = {json.dumps(interest_items, indent=2)};
export const personalityQuestions = {json.dumps(personality_items, indent=2)};
export const workValuesQuestions = {json.dumps(values_items, indent=2)};

export const aptitudeQuestions = {{
  verbal: {json.dumps(verbal_items, indent=2)},
  numerical: {json.dumps(numerical_items, indent=2)},
  abstract: {json.dumps(abstract_items, indent=2)},
  spatial: {json.dumps(spatial_items, indent=2)},
  mechanical: {json.dumps(mech_items, indent=2)}
}};

export const assessmentCatalog = [
  {{
    id: 'interest',
    partNum: '1',
    category: 'interest',
    title: 'Interest Inventory',
    subtitle: 'Raghuraj Pal Singh Interest Record',
    badge: '168 Forced Pairs',
    duration: '20 min',
    description: 'Discovers your intrinsic vocational attractions across 7 key career domains without any right or wrong answers.',
    totalQuestions: interestQuestions.length,
    instructions: 'For each pair, select the activity (A or B) that appeals to you more. If you like both, pick the one you prefer. If you dislike both, choose the one you dislike less.'
  }},
  {{
    id: 'personality',
    partNum: '2',
    category: 'personality',
    title: 'Personality Preferences',
    subtitle: 'Edwards Personal Preference Schedule (EPPS)',
    badge: '225 Pairs',
    duration: '25 min',
    description: 'Profiles your personal motivations, interpersonal tendencies, and preferred workplace culture based on Murray’s psychogenic needs.',
    totalQuestions: personalityQuestions.length,
    instructions: 'Choose the statement (A or B) that is more characteristic of your actual preferences and feelings right now.'
  }},
  {{
    id: 'values',
    partNum: '3',
    category: 'values',
    title: 'Work Values Inventory',
    subtitle: 'Core Values & Ideal Environment',
    badge: '40 Values',
    duration: '10 min',
    description: 'Evaluates what matters most to you in life, workspace dynamics, peer relations, and day-to-day work tasks.',
    totalQuestions: workValuesQuestions.length,
    instructions: 'Rate each work value as Always Important, Sort Of Important, or Not Important. Your top choices define your core values profile.'
  }},
  {{
    id: 'aptitude_verbal',
    partNum: '4A',
    category: 'aptitude',
    subtest: 'verbal',
    title: 'Verbal Reasoning',
    subtitle: 'DAT - Word Analogies',
    badge: '20 Questions',
    duration: '15 min',
    description: 'Measures your ability to abstract relationships, conceptualize linguistic connections, and evaluate word analogies.',
    totalQuestions: aptitudeQuestions.verbal.length,
    instructions: 'Select the pair of words that best completes the sentence analogy: ...... is to X as Y is to ......'
  }},
  {{
    id: 'aptitude_numerical',
    partNum: '4B',
    category: 'aptitude',
    subtest: 'numerical',
    title: 'Numerical Reasoning',
    subtitle: 'DAT - Mathematical Problem Solving',
    badge: '20 Questions',
    duration: '20 min',
    description: 'Tests algebraic logic, arithmetic relationships, sequences, fractions, and percentage estimation without a calculator.',
    totalQuestions: aptitudeQuestions.numerical.length,
    instructions: 'Solve each problem using scratch paper. Select the best answer among the options, or None of these if not listed.'
  }},
  {{
    id: 'aptitude_abstract',
    partNum: '4C',
    category: 'aptitude',
    subtest: 'abstract',
    title: 'Abstract Reasoning',
    subtitle: 'DAT - Visual Diagrammatic Series',
    badge: '20 Questions (Images)',
    duration: '15 min',
    description: 'Evaluates fluid non-verbal reasoning and logical induction using geometric and rotating figure patterns.',
    totalQuestions: aptitudeQuestions.abstract.length,
    instructions: 'Examine the 4 problem figures in sequence. Select which answer figure (A, B, C, D, or E) logically comes next.'
  }},
  {{
    id: 'aptitude_spatial',
    partNum: '4D',
    category: 'aptitude',
    subtest: 'spatial',
    title: 'Spatial Relations',
    subtitle: 'DAT - 2D Unfolded to 3D Folded Shapes',
    badge: '25 Questions (Images)',
    duration: '15 min',
    description: 'Measures spatial visualization and mental manipulation of geometric planes from unfolded patterns to 3D shapes.',
    totalQuestions: aptitudeQuestions.spatial.length,
    instructions: 'Look at the unfolded 2D pattern on the left. Determine which folded 3D figure can be made from it.'
  }},
  {{
    id: 'aptitude_mechanical',
    partNum: '4E',
    category: 'aptitude',
    subtest: 'mechanical',
    title: 'Mechanical Reasoning',
    subtitle: 'DAT - Physics & Mechanics in Practice',
    badge: '30 Questions (Drawings)',
    duration: '20 min',
    description: 'Tests comprehension of practical physical forces, gears, pulleys, levers, fluid pressure, and balance.',
    totalQuestions: aptitudeQuestions.mechanical.length,
    instructions: 'Read each question and study the technical drawing. Choose the best answer (A, B, or C).'
  }}
];
"""

with open(output_path, 'w', encoding='utf-8') as f:
    f.write(js_content)

print(f'Successfully built {output_path}!')
