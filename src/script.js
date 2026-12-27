'use strict';

/**
 * Calculate simple interest from the principal, annual percentage rate
 * and time in years. Accepts numeric strings from HTML inputs.
 */
function calculate(principal, rate, years) {
  const p = toNumber(principal, 'Principal');
  const r = toNumber(rate, 'Interest rate');
  const t = toNumber(years, 'Time');
  if (p <= 0 || r < 0 || t <= 0) {
    throw new RangeError('Enter a positive principal and time, and a non-negative rate.');
  }
  // Simple interest = P × (R / 100) × T.
  const interest = p * (r / 100) * t;
  const total = p + interest;
  if (!Number.isFinite(interest) || !Number.isFinite(total)) {
    throw new RangeError('The entered amounts are too large.');
  }
  return { principal: p, rate: r, years: t, interest, total };
}

function toNumber(value, label) {
  if (typeof value !== 'number' && (typeof value !== 'string' || value.trim() === '')) {
    throw new TypeError(label + ' must be a number.');
  }
  const number = Number(value);
  if (!Number.isFinite(number)) {
    throw new TypeError(label + ' must be a finite number.');
  }
  return number;
}

function calculateRate(principal, total, years) {
  const p = toNumber(principal, 'Principal');
  const a = toNumber(total, 'Total amount');
  const t = toNumber(years, 'Time');
  if (p <= 0 || a < p || t <= 0) {
    throw new RangeError('Enter positive principal and time, and a total at least equal to the principal.');
  }
  return calculate(p, ((a - p) / p / t) * 100, t);
}

// Keep DOM access out of the business logic so Jasmine can import it in Node.
function initializeCalculator() {
  const form = document.getElementById('calculator-form');
  if (!form) return;

  const byId = (id) => document.getElementById(id);
  const mode = byId('mode');
  const rate = byId('rate');
  const total = byId('total');
  const error = byId('error');
  const clearResults = () => {
    ['principal', 'rate', 'interest', 'total'].forEach((name) => {
      byId(name + '-result').textContent = '—';
    });
  };

  mode.addEventListener('change', () => {
    const rateMode = mode.value === 'rate';
    byId('interest-field').hidden = rateMode;
    byId('total-field').hidden = !rateMode;
    rate.disabled = rateMode;
    rate.required = !rateMode;
    total.disabled = !rateMode;
    total.required = rateMode;
    error.textContent = '';
    clearResults();
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    error.textContent = '';
    try {
      // HTML input values are strings: explicitly convert before calculations.
      const p = Number(byId('principal').value);
      const t = Number(byId('years').value);
      const result = mode.value === 'rate'
        ? calculateRate(p, Number(total.value), t)
        : calculate(p, Number(rate.value), t);
      // toFixed() is safe because every returned amount is numeric.
      byId('principal-result').textContent = result.principal.toFixed(2);
      byId('rate-result').textContent = result.rate.toFixed(2) + '%';
      byId('interest-result').textContent = result.interest.toFixed(2);
      byId('total-result').textContent = result.total.toFixed(2);
    } catch (err) {
      clearResults();
      error.textContent = err.message;
    }
  });
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeCalculator);
  } else {
    initializeCalculator();
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { calculate, calculateRate };
}
