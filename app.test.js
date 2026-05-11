// Pure calculation functions mirrored from index.html
function calculateTip(billAmount, tipPercent) {
  if (isNaN(billAmount) || isNaN(tipPercent) || billAmount <= 0 || tipPercent < 0) return 0;
  return (billAmount * tipPercent) / 100;
}

function calculateTotal(billAmount, tipPercent) {
  if (isNaN(billAmount) || billAmount <= 0) return 0;
  return billAmount + calculateTip(billAmount, tipPercent);
}

function calculatePerPerson(totalAmount, numPeople) {
  if (isNaN(numPeople) || numPeople < 1) return totalAmount;
  return totalAmount / numPeople;
}

// --- calculateTip ---

describe('calculateTip', () => {
  test('bill 100 at 18% returns 18', () => {
    expect(calculateTip(100, 18)).toBeCloseTo(18.0);
  });

  test('bill 100 at 10% returns 10', () => {
    expect(calculateTip(100, 10)).toBeCloseTo(10.0);
  });

  test('bill 100 at 15% returns 15', () => {
    expect(calculateTip(100, 15)).toBeCloseTo(15.0);
  });

  test('bill 100 at 20% returns 20', () => {
    expect(calculateTip(100, 20)).toBeCloseTo(20.0);
  });

  test('custom tip percentage is used correctly', () => {
    expect(calculateTip(200, 12)).toBeCloseTo(24.0);
  });

  test('bill 0 returns 0', () => {
    expect(calculateTip(0, 18)).toBe(0);
  });

  test('negative bill returns 0', () => {
    expect(calculateTip(-50, 18)).toBe(0);
  });

  test('NaN bill returns 0', () => {
    expect(calculateTip(NaN, 18)).toBe(0);
  });

  test('NaN tip returns 0', () => {
    expect(calculateTip(100, NaN)).toBe(0);
  });

  test('negative tip returns 0', () => {
    expect(calculateTip(100, -5)).toBe(0);
  });

  test('decimal bill handled correctly', () => {
    expect(calculateTip(45.50, 18)).toBeCloseTo(8.19);
  });
});

// --- calculateTotal ---

describe('calculateTotal', () => {
  test('bill 100 at 18% totals 118', () => {
    expect(calculateTotal(100, 18)).toBeCloseTo(118.0);
  });

  test('bill 0 returns 0', () => {
    expect(calculateTotal(0, 18)).toBe(0);
  });

  test('NaN bill returns 0', () => {
    expect(calculateTotal(NaN, 18)).toBe(0);
  });

  test('includes tip in total', () => {
    expect(calculateTotal(200, 15)).toBeCloseTo(230.0);
  });

  test('zero tip means total equals bill', () => {
    expect(calculateTotal(100, 0)).toBeCloseTo(100.0);
  });
});

// --- calculatePerPerson ---

describe('calculatePerPerson', () => {
  test('splits total correctly among 2 people', () => {
    expect(calculatePerPerson(118, 2)).toBeCloseTo(59.0);
  });

  test('splits total correctly among 4 people', () => {
    expect(calculatePerPerson(120, 4)).toBeCloseTo(30.0);
  });

  test('1 person returns full total', () => {
    expect(calculatePerPerson(118, 1)).toBeCloseTo(118.0);
  });

  test('0 people returns full total (guard against divide-by-zero)', () => {
    expect(calculatePerPerson(118, 0)).toBe(118);
  });

  test('NaN numPeople returns full total', () => {
    expect(calculatePerPerson(118, NaN)).toBe(118);
  });

  test('changing number of people updates per-person amount', () => {
    const total = calculateTotal(100, 18); // 118
    expect(calculatePerPerson(total, 1)).toBeCloseTo(118.0);
    expect(calculatePerPerson(total, 2)).toBeCloseTo(59.0);
    expect(calculatePerPerson(total, 4)).toBeCloseTo(29.5);
  });
});

// --- end-to-end acceptance criteria ---

describe('acceptance criteria', () => {
  test('bill 100, 18% tip: tip=18.00, total=118.00, per-person=118.00 (1 person)', () => {
    const tip   = calculateTip(100, 18);
    const total = calculateTotal(100, 18);
    const per   = calculatePerPerson(total, 1);
    expect(tip).toBeCloseTo(18.0);
    expect(total).toBeCloseTo(118.0);
    expect(per).toBeCloseTo(118.0);
  });

  test('bill 100, 18% tip, 2 people: per-person=59.00', () => {
    const total = calculateTotal(100, 18);
    expect(calculatePerPerson(total, 2)).toBeCloseTo(59.0);
  });

  test('custom tip of 13% is applied correctly', () => {
    expect(calculateTip(100, 13)).toBeCloseTo(13.0);
    expect(calculateTotal(100, 13)).toBeCloseTo(113.0);
  });

  test('reset state: all values return to 0', () => {
    // After reset inputs are empty / NaN — all calculations return 0
    expect(calculateTip(NaN, NaN)).toBe(0);
    expect(calculateTotal(NaN, NaN)).toBe(0);
    // per-person with total=0 and 1 person
    expect(calculatePerPerson(0, 1)).toBe(0);
  });
});
