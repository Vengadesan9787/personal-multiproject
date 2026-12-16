import React from 'react';
import { useApp } from '../../context/AppContext';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { ArrowUpRight, ShieldCheck, DollarSign } from 'lucide-react';

export const AccountSummaryCards: React.FC = () => {
  const { accounts } = useApp();
  const totalBalance = accounts.reduce((acc, curr) => acc + curr.balance, 0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <Card>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Enterprise Treasury</p>
        <h3 className="text-2xl font-bold mt-2 text-white">${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</h3>
        <span className="text-xs text-emerald-400 flex items-center mt-2">
          <ArrowUpRight className="w-3.5 h-3.5 mr-1" /> +2.4% from last period
        </span>
      </Card>
      <Card>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Active Accounts</p>
        <h3 className="text-2xl font-bold mt-2 text-white">{accounts.length} Accounts</h3>
        <div className="mt-2"><Badge variant="success">All Healthy</Badge></div>
      </Card>
      <Card>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Pending Approvals</p>
        <h3 className="text-2xl font-bold mt-2 text-amber-400">1 Wire</h3>
        <div className="mt-2"><Badge variant="warning">Compliance Review</Badge></div>
      </Card>
      <Card>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Security State</p>
        <h3 className="text-2xl font-bold mt-2 text-white">Encrypted</h3>
        <span className="text-xs text-slate-400 flex items-center mt-2">
          <ShieldCheck className="w-3.5 h-3.5 mr-1 text-emerald-400" /> 2FA Active
        </span>
      </Card>
    </div>
  );
};
