import { Account, Transaction, Beneficiary } from '../types';

export const mockAccounts: Account[] = [
  { id: 'acc-1', accountNumber: '**** 4829', name: 'Primary Operating Account', type: 'Checking', balance: 4850290.50, currency: 'USD', status: 'Active' },
  { id: 'acc-2', accountNumber: '**** 9102', name: 'Liquidity & Reserve Vault', type: 'Treasury', balance: 12400000.00, currency: 'USD', status: 'Active' },
  { id: 'acc-3', accountNumber: '**** 3381', name: 'Global Payroll Disbursement', type: 'Checking', balance: 890450.25, currency: 'USD', status: 'Active' },
  { id: 'acc-4', accountNumber: '**** 7712', name: 'Capital Investments Fund', type: 'Investment', balance: 3500000.75, currency: 'USD', status: 'Active' }
];

export const mockTransactions: Transaction[] = [
  { id: 'TXN-9021', accountId: 'acc-1', date: '2026-10-22 14:32', description: 'Acme Corp Vendor Settlement', category: 'Vendor Payment', amount: 145000.00, type: 'Debit', status: 'Completed', reference: 'REF-889102' },
  { id: 'TXN-9022', accountId: 'acc-1', date: '2026-10-22 12:15', description: 'Inbound Treasury Repatriation', category: 'Wire Transfer', amount: 500000.00, type: 'Credit', status: 'Completed', reference: 'REF-339101' },
  { id: 'TXN-9023', accountId: 'acc-3', date: '2026-10-21 18:00', description: 'Bi-Weekly Global Payroll Exec', category: 'Payroll', amount: 320450.00, type: 'Debit', status: 'Completed', reference: 'REF-441092' },
  { id: 'TXN-9024', accountId: 'acc-2', date: '2026-10-21 09:45', description: 'Cross-Border Compliance Fee', category: 'Compliance Fee', amount: 12500.00, type: 'Debit', status: 'Flagged', reference: 'REF-992013' },
  { id: 'TXN-9025', accountId: 'acc-1', date: '2026-10-20 16:20', description: 'Internal Reserve Rebalancing', category: 'Internal Transfer', amount: 250000.00, type: 'Credit', status: 'Completed', reference: 'REF-110293' },
  { id: 'TXN-9026', accountId: 'acc-4', date: '2026-10-20 11:10', description: 'Short-Term Yield Sweep', category: 'Internal Transfer', amount: 100000.00, type: 'Debit', status: 'Pending', reference: 'REF-558291' }
];

export const mockBeneficiaries: Beneficiary[] = [
  { id: 'ben-1', name: 'Apex Logistics LLC', bankName: 'JPMorgan Chase', accountNumber: '**** 8821', routingNumber: '021000021', swiftCode: 'CHASUS33XXX' },
  { id: 'ben-2', name: 'CloudScale Systems', bankName: 'Bank of America', accountNumber: '**** 3391', routingNumber: '121000358', swiftCode: 'BOFAUS3NXXX' },
  { id: 'ben-3', name: 'Starlight Media Group', bankName: 'Wells Fargo', accountNumber: '**** 1029', routingNumber: '121000248', swiftCode: 'WFBIUS6SXXX' }
];

export const flowTrendData = [
  { month: 'May', inbound: 4200000, outbound: 3100000 },
  { month: 'Jun', inbound: 5100000, outbound: 3800000 },
  { month: 'Jul', inbound: 4800000, outbound: 4200000 },
  { month: 'Aug', inbound: 6200000, outbound: 4900000 },
  { month: 'Sep', inbound: 5900000, outbound: 4100000 },
  { month: 'Oct', inbound: 7100000, outbound: 5300000 }
];

export const categoryBreakdown = [
  { name: 'Vendor Payments', value: 45 },
  { name: 'Wire Transfers', value: 25 },
  { name: 'Payroll', value: 20 },
  { name: 'Compliance & Tax', value: 10 }
];
