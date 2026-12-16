import { describe, it, expect } from 'vitest';
import { mockAccounts, mockTransactions } from './mockData';

describe('Banking Dashboard Unit & Logic Tests', () => {
  it('calculates total portfolio balance correctly', () => {
    const total = mockAccounts.reduce((acc, curr) => acc + curr.balance, 0);
    expect(total).toBeGreaterThan(0);
    expect(total).toBeCloseTo(21645241.50, 2);
  });

  it('filters transactions by search query', () => {
    const query = 'Payroll';
    const filtered = mockTransactions.filter(t => 
      t.description.includes(query) || t.category.includes(query)
    );
    expect(filtered.length).toBe(1);
    expect(filtered[0].category).toBe('Payroll');
  });

  it('validates sufficient transfer balance', () => {
    const sourceAccount = mockAccounts[0];
    const transferAmount = 100000000; // Exceeds balance
    
    const isValid = sourceAccount.balance >= transferAmount;
    expect(isValid).toBe(false);
  });
});
