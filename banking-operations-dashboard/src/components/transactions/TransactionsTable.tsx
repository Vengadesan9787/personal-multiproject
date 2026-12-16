import React from 'react';
import { useApp } from '../../context/AppContext';
import { Badge } from '../ui/Badge';
import { Transaction } from '../../types';

interface TransactionsTableProps {
  transactions: Transaction[];
}

export const TransactionsTable: React.FC<TransactionsTableProps> = ({ transactions }) => {
  const { setSelectedTransaction } = useApp();

  const getBadgeVariant = (status: string) => {
    if (status === 'Completed') return 'success';
    if (status === 'Pending') return 'warning';
    return 'error';
  };

  return (
    <div className="overflow-x-auto border border-slate-800 rounded-xl bg-slate-900">
      <table className="w-full text-left text-sm text-slate-300">
        <thead className="bg-slate-950 text-slate-400 text-xs uppercase border-b border-slate-800">
          <tr>
            <th className="p-3.5">Timestamp</th>
            <th className="p-3.5">Reference</th>
            <th className="p-3.5">Description</th>
            <th className="p-3.5">Category</th>
            <th className="p-3.5">Status</th>
            <th className="p-3.5 text-right">Amount</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800">
          {transactions.length > 0 ? (
            transactions.map(t => (
              <tr 
                key={t.id} 
                onClick={() => setSelectedTransaction(t)}
                className="hover:bg-slate-800/60 cursor-pointer transition"
              >
                <td className="p-3.5 text-xs text-slate-400">{t.date}</td>
                <td className="p-3.5 font-mono text-xs text-blue-400">{t.reference}</td>
                <td className="p-3.5 font-medium text-white">{t.description}</td>
                <td className="p-3.5"><span className="text-xs px-2.5 py-1 bg-slate-800 rounded text-slate-300">{t.category}</span></td>
                <td className="p-3.5"><Badge variant={getBadgeVariant(t.status)}>{t.status}</Badge></td>
                <td className={`p-3.5 text-right font-semibold ${t.type === 'Credit' ? 'text-emerald-400' : 'text-slate-200'}`}>
                  {t.type === 'Credit' ? '+' : '-'}${t.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={6} className="p-8 text-center text-slate-500">No transactions match the filter criteria.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
