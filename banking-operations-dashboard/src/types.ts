export interface Account {
  id: string;
  accountNumber: string;
  name: string;
  type: 'Checking' | 'Savings' | 'Treasury' | 'Investment';
  balance: number;
  currency: string;
  status: 'Active' | 'Frozen' | 'Under Review';
}

export interface Transaction {
  id: string;
  accountId: string;
  date: string;
  description: string;
  category: 'Wire Transfer' | 'Payroll' | 'Vendor Payment' | 'Compliance Fee' | 'Internal Transfer';
  amount: number;
  type: 'Credit' | 'Debit';
  status: 'Completed' | 'Pending' | 'Flagged' | 'Rejected';
  reference: string;
}

export interface Beneficiary {
  id: string;
  name: string;
  bankName: string;
  accountNumber: string;
  routingNumber: string;
  swiftCode: string;
}
