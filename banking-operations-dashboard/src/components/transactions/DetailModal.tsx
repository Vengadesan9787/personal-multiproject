import React from 'react';
import { useApp } from '../../context/AppContext';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { X } from 'lucide-react';

export const DetailModal: React.FC = () => {
  const { selectedTransaction, setSelectedTransaction } = useApp();

  if (!selectedTransaction) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="w-full max-w-lg">
        <Card>
          <div className="flex justify-between items-center border-b border-slate-800 pb-3 mb-4">
            <h3 className="font-bold text-lg text-white">Transaction Details</h3>
            <button onClick={() => setSelectedTransaction(null)} className="text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between py-1 border-b border-slate-800">
              <span className="text-slate-400">Reference Number</span>
              <span className="font-mono text-blue-400">{selectedTransaction.reference}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800">
              <span className="text-slate-400">Description</span>
              <span className="font-medium text-white">{selectedTransaction.description}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800">
              <span className="text-slate-400">Category</span>
              <span className="text-slate-200">{selectedTransaction.category}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800">
              <span className="text-slate-400">Timestamp</span>
              <span className="text-slate-200">{selectedTransaction.date}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800">
              <span className="text-slate-400">Status</span>
              <Badge variant={selectedTransaction.status === 'Completed' ? 'success' : 'warning'}>{selectedTransaction.status}</Badge>
            </div>
            <div className="flex justify-between py-2 text-lg font-bold">
              <span className="text-slate-300">Amount</span>
              <span className={selectedTransaction.type === 'Credit' ? 'text-emerald-400' : 'text-white'}>
                ${selectedTransaction.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <Button variant="secondary" onClick={() => setSelectedTransaction(null)}>Close</Button>
          </div>
        </Card>
      </div>
    </div>
  );
};
