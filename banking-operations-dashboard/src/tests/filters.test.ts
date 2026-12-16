import { describe, it, expect } from 'vitest';
import { mockTransactions } from '../mock/bankingData';

describe('Transaction Filter Logic', () => {
  it('filters transactions by keyword correctly', () => {
    const query = 'Payroll';
    const results = mockTransactions.filter(t => t.description.includes(query) || t.category.includes(query));
    expect(results.length).toBe(1);
    expect(results[0].category).toBe('Payroll');
  });

  it('filters by category dropdown', () => {
    const category = 'Vendor Payment';
    const results = mockTransactions.filter(t => t.category === category);
    expect(results.length).toBe(1);
  });
});
