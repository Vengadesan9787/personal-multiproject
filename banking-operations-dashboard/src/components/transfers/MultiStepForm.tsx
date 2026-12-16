import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { TransferReview } from './TransferReview';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { Transaction } from '../../types';

export const MultiStepForm: React.FC = () => {
  const { accounts, beneficiaries, addTransaction, updateAccountBalance } = useApp();
  const [step, setStep] = useState<1 | 2>(1);

  const [fromAccountId, setFromAccountId] = useState(accounts[0]?.id || '');
  const [beneficiaryId, setBeneficiaryId] = useState(beneficiaries[0]?.id || '');
  const [amount, setAmount] = useState('');
  const [reference, setReference] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const sourceAccount = accounts.find(a => a.id === fromAccountId);
  const beneficiary = beneficiaries.find(b => b.id === beneficiaryId);

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const amt = parseFloat(amount);

    if (!amt || amt <= 0) {
      setError('Please enter a valid amount greater than $0.');
      return;
    }

    if (sourceAccount && sourceAccount.balance < amt) {
      setError('Insufficient account funds for this transaction.');
      return;
    }

    setStep(2);
  };

  const handleConfirm = () => {
    const amt = parseFloat(amount);
    updateAccountBalance(fromAccountId, amt);

    const newTxn: Transaction = {
      id: `TXN-${Math.floor(1000 + Math.random() * 9000)}`,
      accountId: fromAccountId,
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      description: `Transfer to ${beneficiary?.name || 'External Payee'}`,
      category: 'Wire Transfer',
      amount: amt,
      type: 'Debit',
      status: 'Completed',
      reference: reference || `REF-${Math.floor(100000 + Math.random() * 900000)}`
    };

    addTransaction(newTxn);
    setSuccess(true);
    setStep(1);
    setAmount('');
    setReference('');
    setTimeout(() => setSuccess(false), 4000);
  };

  if (step === 2) {
    return (
      <TransferReview 
        sourceAccountName={sourceAccount?.name || ''}
        beneficiaryName={beneficiary?.name || ''}
        amount={parseFloat(amount)}
        reference={reference || 'REF-AUTO'}
        onConfirm={handleConfirm}
        onBack={() => setStep(1)}
      />
    );
  }

  return (
    <Card title="Execute External Wire Transfer" subtitle="Multi-step authorization with balance validation">
      {success && (
        <div className="p-4 mb-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-lg flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
          <p className="text-sm">Wire Transfer Successfully Executed & Cleared!</p>
        </div>
      )}

      {error && (
        <div className="p-4 mb-4 bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg flex items-center gap-3">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <p className="text-sm">{error}</p>
        </div>
      )}

      <form onSubmit={handleNext} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">Source Account</label>
          <select 
            value={fromAccountId}
            onChange={e => setFromAccountId(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-blue-500"
          >
            {accounts.map(a => (
              <option key={a.id} value={a.id}>
                {a.name} (${a.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">Select Beneficiary</label>
          <select 
            value={beneficiaryId}
            onChange={e => setBeneficiaryId(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-blue-500"
          >
            {beneficiaries.map(b => (
              <option key={b.id} value={b.id}>{b.name} — {b.bankName}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">Amount ($ USD)</label>
          <input 
            type="number"
            step="0.01"
            placeholder="0.00"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">Payment Reference</label>
          <input 
            type="text"
            placeholder="e.g. INV-8891"
            value={reference}
            onChange={e => setReference(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-blue-500"
          />
        </div>

        <Button type="submit" variant="primary" className="w-full">
          Proceed to Verification
        </Button>
      </form>
    </Card>
  );
};
