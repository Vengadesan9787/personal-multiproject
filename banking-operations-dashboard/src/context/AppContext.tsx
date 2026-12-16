import React, { createContext, useContext, useState } from 'react';
import { Account, Transaction, Beneficiary } from '../types';
import { mockAccounts, mockTransactions, mockBeneficiaries } from '../mock/bankingData';

interface AppContextType {
  accounts: Account[];
  transactions: Transaction[];
  beneficiaries: Beneficiary[];
  selectedTransaction: Transaction | null;
  setSelectedTransaction: (txn: Transaction | null) => void;
  addTransaction: (txn: Transaction) => void;
  updateAccountBalance: (accountId: string, amount: number) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [accounts, setAccounts] = useState<Account[]>(mockAccounts);
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);
  const [beneficiaries] = useState<Beneficiary[]>(mockBeneficiaries);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);

  const addTransaction = (txn: Transaction) => {
    setTransactions(prev => [txn, ...prev]);
  };

  const updateAccountBalance = (accountId: string, amount: number) => {
    setAccounts(prev => prev.map(acc => acc.id === accountId ? { ...acc, balance: acc.balance - amount } : acc));
  };

  return (
    <AppContext.Provider value={{
      accounts,
      transactions,
      beneficiaries,
      selectedTransaction,
      setSelectedTransaction,
      addTransaction,
      updateAccountBalance
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
