const { calculate, calculateRate } = require('../src/script');

describe('calculate', () => {
  it('calculates simple interest and the total using numeric inputs', () => {
    const result = calculate(10000, 5, 2);
    expect(result.interest).toBe(1000);
    expect(result.total).toBe(11000);
    expect(result.principal.toFixed(2)).toBe('10000.00');
    expect(calculate(1500, 0, 3).total).toBe(1500);
    expect(calculateRate(10000, 11000, 2).rate).toBeCloseTo(5, 10);
  });

  it('converts input strings to numbers and rejects invalid values', () => {
    const result = calculate('1200', '7.5', '3');
    expect(result.interest).toBeCloseTo(270, 10);
    expect(result.total).toBeCloseTo(1470, 10);
    expect(typeof result.principal).toBe('number');
    expect(result.total.toFixed(2)).toBe('1470.00');
    expect(() => calculate('', 5, 2)).toThrowError(TypeError);
    expect(() => calculate(1000, 'invalid', 2)).toThrowError(TypeError);
    expect(() => calculate(1000, 5, 0)).toThrowError(RangeError);
  });
});
