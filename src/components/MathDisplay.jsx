import React from 'react';

// Format fraction text like "1/2" into stacked fractions
export function formatFractionText(str) {
  if (!str) return str;
  // If string contains a fraction like "1/2" or "15/49" or "3/4"
  // but not part of a larger equation
  const fracRegex = /^(\d+)\/(\d+)$/;
  const match = str.trim().match(fracRegex);
  if (match) {
    return (
      <span className="math-frac">
        <span className="math-frac-num">{match[1]}</span>
        <span className="math-frac-den">{match[2]}</span>
      </span>
    );
  }

  // Combined fractions like "1/5 + 3/4"
  if (str.includes('/') && (str.includes('+') || str.includes('−') || str.includes('-'))) {
    const parts = str.split(/(\s*[\+\−\-]\s*)/);
    return (
      <span className="math-inline-expr">
        {parts.map((p, i) => {
          const m = p.trim().match(/^(\d+)\/(\d+)$/);
          if (m) {
            return (
              <span key={i} className="math-frac">
                <span className="math-frac-num">{m[1]}</span>
                <span className="math-frac-den">{m[2]}</span>
              </span>
            );
          }
          return <span key={i} className="math-op-span"> {p} </span>;
        })}
      </span>
    );
  }

  // Exponents like 19x² + 4y² or 19x⁴
  if (str.includes('²') || str.includes('⁴')) {
    const formatted = str
      .replace(/x²/g, 'x<sup>2</sup>')
      .replace(/x⁴/g, 'x<sup>4</sup>')
      .replace(/y²/g, 'y<sup>2</sup>');
    return <span dangerouslySetInnerHTML={{ __html: formatted }} />;
  }

  // Radical like √36 or √100
  if (str.includes('√')) {
    const m = str.match(/√(\d+)/);
    if (m) {
      return (
        <span className="math-sqrt-wrap">
          <span className="math-radical">√</span>
          <span className="math-radicand">{m[1]}</span>
        </span>
      );
    }
  }

  return str;
}

export function MathPromptView({ item }) {
  if (!item) return null;
  const prompt = item.prompt || '';

  // 1. Column Addition / Subtraction (Q4, Q15, Q18, Example B)
  if (item.id === 4) {
    return (
      <div className="math-item-block">
        <p className="math-lead-text">What number should replace <b>P</b> in this correct addition example?</p>
        <div className="math-column-calc">
          <div className="math-row">4 P P P 4</div>
          <div className="math-row op-row"><span className="math-column-op">+</span> 4 P P 7</div>
          <div className="math-column-line" />
          <div className="math-row math-column-result">4 7 6 7 1</div>
        </div>
      </div>
    );
  }

  if (item.id === 15) {
    return (
      <div className="math-item-block">
        <p className="math-lead-text">What number should replace <b>J</b> in this correct addition example?</p>
        <div className="math-column-calc">
          <div className="math-row">2 4 J 4</div>
          <div className="math-row op-row"><span className="math-column-op">+</span> 2 J J 7</div>
          <div className="math-column-line" />
          <div className="math-row math-column-result">5 4 J 1</div>
        </div>
      </div>
    );
  }

  if (item.id === 18) {
    return (
      <div className="math-item-block">
        <p className="math-lead-text">What number should replace <b>N</b> in this correct subtraction example?</p>
        <div className="math-column-calc">
          <div className="math-row">3 N 3 N 3</div>
          <div className="math-row op-row"><span className="math-column-op">−</span>  3 N N 3</div>
          <div className="math-column-line" />
          <div className="math-row math-column-result">3 2 7 0 0</div>
        </div>
      </div>
    );
  }

  // 2. Complex Fraction Stack (Q7: (1/2 + 1/4) / (1/2 + 1/2))
  if (item.id === 7) {
    return (
      <div className="math-item-block">
        <p className="math-lead-text">Evaluate the expression:</p>
        <div className="math-display-equation">
          <div className="math-stacked-complex-frac">
            <div className="complex-num">
              <span className="math-frac"><span className="math-frac-num">1</span><span className="math-frac-den">2</span></span>
              <span className="math-sign"> + </span>
              <span className="math-frac"><span className="math-frac-num">1</span><span className="math-frac-den">4</span></span>
            </div>
            <div className="complex-main-bar" />
            <div className="complex-den">
              <span className="math-frac"><span className="math-frac-num">1</span><span className="math-frac-den">2</span></span>
              <span className="math-sign"> + </span>
              <span className="math-frac"><span className="math-frac-num">1</span><span className="math-frac-den">2</span></span>
            </div>
          </div>
          <span className="math-sign" style={{ fontSize: 28, marginLeft: 16 }}> = ?</span>
        </div>
      </div>
    );
  }

  // 3. Complex Fraction Stack (Q19: (15/21) / (7/3))
  if (item.id === 19) {
    return (
      <div className="math-item-block">
        <p className="math-lead-text">Calculate the quotient:</p>
        <div className="math-display-equation">
          <div className="math-stacked-complex-frac">
            <div className="complex-num">
              <span className="math-frac"><span className="math-frac-num">15</span><span className="math-frac-den">21</span></span>
            </div>
            <div className="complex-main-bar" />
            <div className="complex-den">
              <span className="math-frac"><span className="math-frac-num">7</span><span className="math-frac-den">3</span></span>
            </div>
          </div>
          <span className="math-sign" style={{ fontSize: 28, marginLeft: 16 }}> = ?</span>
        </div>
      </div>
    );
  }

  // 4. Decimal Fraction with rounding (Q20: (84.189 × 1.99) / 6.889)
  if (item.id === 20) {
    return (
      <div className="math-item-block">
        <p className="math-lead-text">What is the value rounded to the nearest whole number?</p>
        <div className="math-display-equation">
          <div className="math-stacked-complex-frac">
            <div className="complex-num" style={{ fontSize: 20 }}>
              84.189 × 1.99
            </div>
            <div className="complex-main-bar" />
            <div className="complex-den" style={{ fontSize: 20 }}>
              6.889
            </div>
          </div>
          <span className="math-sign" style={{ fontSize: 26, marginLeft: 16 }}> ≈ ?</span>
        </div>
      </div>
    );
  }

  // 5. Algebraic Division Equations (Q1: F73 / F3 = 11, Q9: 11K8 / K4 = 47)
  if (item.id === 1) {
    return (
      <div className="math-item-block">
        <p className="math-lead-text">What number should replace <b>F</b> in this correct division example?</p>
        <div className="math-display-equation">
          <div className="math-frac">
            <span className="math-frac-num">F 7 3</span>
            <span className="math-frac-den">F 3</span>
          </div>
          <span className="math-sign"> = 11</span>
        </div>
      </div>
    );
  }

  if (item.id === 9) {
    return (
      <div className="math-item-block">
        <p className="math-lead-text">What number should replace <b>K</b> in this correct division example?</p>
        <div className="math-display-equation">
          <div className="math-frac">
            <span className="math-frac-num">1 1 K 8</span>
            <span className="math-frac-den">K 4</span>
          </div>
          <span className="math-sign"> = 47</span>
        </div>
      </div>
    );
  }

  // 6. Proportions (Q6: 4/L = L/36, Q12: 8/12 = N/6)
  if (item.id === 6) {
    return (
      <div className="math-item-block">
        <p className="math-lead-text">What number should replace <b>L</b> to make the equation correct?</p>
        <div className="math-display-equation">
          <div className="math-frac">
            <span className="math-frac-num">4</span>
            <span className="math-frac-den">L</span>
          </div>
          <span className="math-sign"> = </span>
          <div className="math-frac">
            <span className="math-frac-num">L</span>
            <span className="math-frac-den">36</span>
          </div>
        </div>
      </div>
    );
  }

  if (item.id === 12) {
    return (
      <div className="math-item-block">
        <p className="math-lead-text">What number should replace <b>N</b> to make the equation correct?</p>
        <div className="math-display-equation">
          <div className="math-frac">
            <span className="math-frac-num">8</span>
            <span className="math-frac-den">12</span>
          </div>
          <span className="math-sign"> = </span>
          <div className="math-frac">
            <span className="math-frac-num">N</span>
            <span className="math-frac-den">6</span>
          </div>
        </div>
      </div>
    );
  }

  // 7. Algebraic Polynomials (Q2, Q11, Q13)
  if (item.id === 2) {
    return (
      <div className="math-item-block">
        <p className="math-lead-text">Simplify the algebraic expression:</p>
        <div className="math-display-equation">
          <span>3x<sup>2</sup> + 7x − 9x + 10 = ?</span>
        </div>
      </div>
    );
  }

  if (item.id === 11) {
    return (
      <div className="math-item-block">
        <p className="math-lead-text">Combine like terms:</p>
        <div className="math-display-equation">
          <span>16x<sup>2</sup> + 4y<sup>2</sup> + 3x<sup>2</sup> = ?</span>
        </div>
      </div>
    );
  }

  if (item.id === 13) {
    return (
      <div className="math-item-block">
        <p className="math-lead-text">Solve for <b>x</b>:</p>
        <div className="math-display-equation">
          <span>2x<sup>2</sup> + 6x = 2x<sup>2</sup> + 3x + 5</span>
        </div>
      </div>
    );
  }

  // 8. Radical Sequence (Q16: √100  9  √64  7  ?)
  if (item.id === 16) {
    return (
      <div className="math-item-block">
        <p className="math-lead-text">What number continues this sequence?</p>
        <div className="math-display-equation" style={{ letterSpacing: 8 }}>
          <span className="math-sqrt-wrap"><span className="math-radical">√</span><span className="math-radicand">100</span></span>
          <span>9</span>
          <span className="math-sqrt-wrap"><span className="math-radical">√</span><span className="math-radicand">64</span></span>
          <span>7</span>
          <span style={{ color: 'var(--orange)', fontWeight: 700 }}>?</span>
        </div>
      </div>
    );
  }

  // Default rendering for other items
  return <h1 className="runner-math-title">{prompt}</h1>;
}
