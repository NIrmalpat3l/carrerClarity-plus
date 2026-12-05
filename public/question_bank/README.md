# Career Clarity Assessment Question Bank

Comprehensive question bank prepared from source psychometric instruments for counselor-guided student assessment.

---

## 1. Directory Structure

```text
question_bank/
├── txt_format/                              # Language-based test question-answer pairs (.txt)
│   ├── interest_inventory_pairs.txt         # 168 forced-choice pairs with 7 vocational factors (A-G)
│   ├── personality_epps_pairs.txt           # 225 forced-choice statement pairs (Edwards EPPS)
│   ├── work_values_inventory.txt            # 40 work values across 4 categories with ratings
│   ├── verbal_reasoning_pairs.txt           # 20 word analogy question-answer pairs + 3 examples
│   ├── numerical_reasoning.txt              # 20 mathematical reasoning questions + 2 examples
│   └── mechanical_reasoning.txt             # 30 mechanical principles questions + 2 examples
│
└── drawing_tests/                           # Drawing-based questions stored as INDIVIDUAL images
    ├── abstract_reasoning/                  # Differential Aptitude Test - Abstract Reasoning (20 Qs)
    │   ├── example_A/                       # Rotating arrow series
    │   │   ├── question.jpg                 # Problem figures drawing
    │   │   └── ans_A.png .. ans_E.png       # Individual answer figures
    │   ├── example_B/                       # Line addition series
    │   ├── question_01/ .. question_20/
    │   │   ├── question.png                 # Problem figures series drawing
    │   │   ├── ans_A.png .. ans_E.png       # Individual answer figure drawings
    │   │   └── details.txt                  # Question metadata & verified answer key
    │
    ├── spatial_reasoning/                   # Differential Aptitude Test - Space Relations (25 Qs)
    │   ├── example_A/
    │   ├── example_B/
    │   ├── question_01/ .. question_25/
    │   │   ├── question.png                 # Unfolded 2D pattern drawing
    │   │   ├── ans_A.png .. ans_D.png       # Individual folded 3D figure drawings
    │   │   └── details.txt                  # Question metadata & verified answer key
    │
    └── mechanical_reasoning/                # Differential Aptitude Test - Mechanical Reasoning (30 Qs)
        ├── example_A/
        ├── example_B/
        ├── question_01/ .. question_30/
        │   ├── question.png                 # Isolated mechanical diagram drawing
        │   └── details.txt                  # Prompt text, choices & verified answer key
```

All files are mirrored to `/public/question_bank/` for direct access via web browser or static assets server.

---

## 2. Language-Based Tests (.txt Format)

### A. Raghuraj Pal Singh Interest Record (`interest_inventory_pairs.txt`)
- **Format**: 168 forced-choice activity pairs.
- **Scoring Dimensions**:
  - `(A) Mechanical`: Practical engineering, machinery, repairs, tools.
  - `(B) Business`: Commerce, trading, budgeting, markets, transactions.
  - `(C) Scientific`: Observation, biology, physical laws, laboratories.
  - `(D) Aesthetic`: Fine arts, music, creative writing, design, poetry.
  - `(E) Social`: Community service, leadership, counseling, public welfare.
  - `(F) Clerical`: Administration, record keeping, accounting, filing.
  - `(G) Outdoor`: Agriculture, horticulture, physical sports, forestry.
- **Example Entry**:
  ```text
  Pair 001:
    Option A: Write good poems  [Factor: Aesthetic (D)]
    Option B: Find the cause for thunder in the sky  [Factor: Scientific (C)]
  ```

### B. Edwards Personal Preference Schedule - EPPS (`personality_epps_pairs.txt`)
- **Format**: 225 forced-choice personal statement pairs comparing Murray's psychogenic needs.
- **Personality Dimensions**: Achievement, Deference, Order, Exhibition, Autonomy, Affiliation, Intraception, Succorance, Dominance, Abasement, Nurturance, Change, Endurance, Heterosexuality, Aggression.
- **Example Entry**:
  ```text
  Pair 001:
    Statement A: I like to help my friends when they are in trouble.
    Statement B: I like to do my very best in whatever I undertake.
  ```

### C. Work Values Inventory (`work_values_inventory.txt`)
- **Format**: 40 work values across 4 core domains with definitions and a 3-point rating scale (`Always Important`, `Sort Of Important`, `Not Important`), concluding with top 5 ranking and values story.
- **Sections**:
  1. Core Values in Life (10 values: Achievement, Balance, Independence, etc.)
  2. Work Environments (10 values: Fast Paced, Flexible, High Earnings, etc.)
  3. Work Interactions (10 values: Competition, Diversity, Friendships, Teamwork, etc.)
  4. Work Activities (10 values: Analytical, Challenging, Creative, Helping, etc.)

### D. DAT Verbal Reasoning (`verbal_reasoning_pairs.txt`)
- **Format**: 20 word analogies (sentence completion format: `...... is to X as Y is to ......`).
- **Options**: 5 pairs per question.
- **Verified Answer Key Included**: Q1: A, Q2: H, Q3: C, Q4: F, Q5: C, Q6: K, Q7: C, Q8: G, Q9: B, Q10: J, Q11: A, Q12: G, Q13: E, Q14: G, Q15: D, Q16: J, Q17: E, Q18: J, Q19: B, Q20: K.

### E. DAT Numerical Reasoning (`numerical_reasoning.txt`)
- **Format**: 20 arithmetic, algebraic, sequence, fraction, and percentage problems.
- **Options**: 5 choices per question (with "None of these" options).
- **Verified Answer Key Included**: Q1: D, Q2: H, Q3: A, Q4: H, Q5: E, Q6: H, Q7: B, Q8: J, Q9: A, Q10: H, Q11: A, Q12: H, Q13: E, Q14: G, Q15: D, Q16: G, Q17: C, Q18: J, Q19: A, Q20: G.

---

## 3. Drawing-Based Tests (Individual Images)

### A. Abstract Reasoning (`drawing_tests/abstract_reasoning/`)
- **20 Questions + 2 Examples**:
- **Structure per Question**:
  - `question.png`: Isolated drawing of the 4 Problem Figures series.
  - `ans_A.png`, `ans_B.png`, `ans_C.png`, `ans_D.png`, `ans_E.png`: Individual drawings of each answer choice (no row clutter).
  - `details.txt`: Question description and verified answer key.
- **Verified Answer Key**: Q1: D, Q2: K, Q3: B, Q4: G, Q5: C, Q6: F, Q7: B, Q8: G, Q9: B, Q10: H, Q11: E, Q12: F, Q13: B, Q14: H, Q15: D, Q16: K, Q17: C, Q18: K, Q19: C, Q20: H.

### B. Spatial Reasoning (`drawing_tests/spatial_reasoning/`)
- **25 Questions + 2 Examples**:
- **Structure per Question**:
  - `question.png`: Isolated drawing of the unfolded 2D pattern.
  - `ans_A.png`, `ans_B.png`, `ans_C.png`, `ans_D.png`: Individual drawings of the 4 folded 3D shapes.
  - `details.txt`: Question description and verified answer key.
- **Verified Answer Key**: Q1: D, Q2: H, Q3: C, Q4: G, Q5: A, Q6: F, Q7: D, Q8: G, Q9: D, Q10: J, Q11: A, Q12: H, Q13: B, Q14: J, Q15: A, Q16: F, Q17: A, Q18: H, Q19: D, Q20: F, Q21: C, Q22: J, Q23: B, Q24: J, Q25: B.

### C. Mechanical Reasoning (`drawing_tests/mechanical_reasoning/`)
- **30 Questions + 2 Examples**:
- **Structure per Question**:
  - `question.png`: Isolated mechanical diagram drawing (gears, pulleys, levers, circuits, pressure).
  - `details.txt`: Question prompt, multiple choices, and verified answer key.
- **Verified Answer Key**: Q1: A, Q2: B, Q3: A, Q4: C, Q5: A, Q6: C, Q7: B, Q8: B, Q9: A, Q10: A, Q11: B, Q12: B, Q13: A, Q14: C, Q15: A, Q16: B, Q17: B, Q18: C, Q19: A, Q20: C, Q21: B, Q22: A, Q23: A, Q24: C, Q25: A, Q26: B, Q27: C, Q28: B, Q29: A, Q30: A.

---

## 4. Usage in Web Applications

### Loading a Text Test:
```javascript
// Example: fetch language test pairs
async function loadInterestPairs() {
  const res = await fetch('/question_bank/txt_format/interest_inventory_pairs.txt');
  const text = await res.text();
  // Parse pairs...
}
```

### Loading a Drawing Test:
```jsx
// Example: React component rendering drawing-based question
function AbstractQuestion({ qNum = 1 }) {
  const pad = String(qNum).padStart(2, '0');
  const basePath = `/question_bank/drawing_tests/abstract_reasoning/question_${pad}`;
  
  return (
    <div className="abstract-card">
      <div className="problem-drawing">
        <h4>Problem Figures</h4>
        <img src={`${basePath}/question.png`} alt="Problem sequence" />
      </div>
      <div className="answer-options">
        <h4>Choose Next Figure</h4>
        {['A', 'B', 'C', 'D', 'E'].map((opt) => (
          <button key={opt} className="option-btn">
            <img src={`${basePath}/ans_${opt}.png`} alt={`Option ${opt}`} />
            <span>{opt}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
```

