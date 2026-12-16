import React from 'react';
import { Card } from '../ui/Card';
import { flowTrendData } from '../../mock/bankingData';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export const FlowTrendChart: React.FC = () => {
  return (
    <Card title="Treasury Liquidity Trend" subtitle="Monthly inbound vs outbound settlement volume">
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={flowTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="inboundGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="outboundGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
            <YAxis stroke="#64748b" fontSize={12} tickFormatter={val => `$${val / 1000000}M`} />
            <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff' }} />
            <Area type="monotone" dataKey="inbound" stroke="#10b981" fillOpacity={1} fill="url(#inboundGrad)" name="Inbound ($)" />
            <Area type="monotone" dataKey="outbound" stroke="#3b82f6" fillOpacity={1} fill="url(#outboundGrad)" name="Outbound ($)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
