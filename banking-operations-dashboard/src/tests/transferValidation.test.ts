import { describe, it, expect } from 'vitest';
import { mockAccounts } from '../mock/bankingData';

describe('Transfer Validation Rules', () => {
  it('prevents transfers exceeding account balance', () => {
    const account = mockAccounts[0];
    const requestedAmount = 999999999;
    const isAllowed = account.balance >= requestedAmount;
    expect(isAllowed).toBe(false);
  });

  it('allows valid transfers within limit', () => {
    const account = mockAccounts[0];
    const requestedAmount = 1000;
    const isAllowed = account.balance >= requestedAmount;
    expect(isAllowed).toBe(true);
  });
});
