import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

interface TransferReviewProps {
  sourceAccountName: string;
  beneficiaryName: string;
  amount: number;
  reference: string;
  onConfirm: () => void;
  onBack: () => void;
}

export const TransferReview: React.FC<TransferReviewProps> = ({
  sourceAccountName, beneficiaryName, amount, reference, onConfirm, onBack
}) => {
  return (
    <Card title="Review Transfer Authorization" subtitle="Please verify all parameters before committing funds">
      <div className="space-y-3 bg-slate-950 p-4 rounded-lg border border-slate-800 mb-6 text-sm">
        <div className="flex justify-between">
          <span className="text-slate-400">Source Account:</span>
          <span className="font-semibold text-white">{sourceAccountName}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-400">Beneficiary:</span>
          <span className="font-semibold text-white">{beneficiaryName}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-400">Transfer Amount:</span>
          <span className="font-bold text-emerald-400">${amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-400">Payment Reference:</span>
          <span className="font-mono text-blue-400">{reference}</span>
        </div>
      </div>

      <div className="flex gap-3">
        <Button variant="secondary" className="flex-1" onClick={onBack}>Back</Button>
        <Button variant="primary" className="flex-1" onClick={onConfirm}>Confirm & Dispatched</Button>
      </div>
    </Card>
  );
};
