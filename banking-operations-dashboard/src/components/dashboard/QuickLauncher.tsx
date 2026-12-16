import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Send, FileText, Download, Shield } from 'lucide-react';

interface QuickLauncherProps {
  onNavigate: (tab: string) => void;
}

export const QuickLauncher: React.FC<QuickLauncherProps> = ({ onNavigate }) => {
  return (
    <Card title="Quick Launcher" subtitle="Common operational tasks">
      <div className="grid grid-cols-2 gap-3">
        <Button variant="primary" onClick={() => onNavigate('transfers')}>
          <Send className="w-4 h-4" /> Wire Transfer
        </Button>
        <Button variant="secondary" onClick={() => onNavigate('transactions')}>
          <FileText className="w-4 h-4" /> View Ledger
        </Button>
        <Button variant="outline" onClick={() => alert('Generating Export CSV...')}>
          <Download className="w-4 h-4" /> Export CSV
        </Button>
        <Button variant="outline" onClick={() => alert('Security Audit Passed')}>
          <Shield className="w-4 h-4" /> Audit Security
        </Button>
      </div>
    </Card>
  );
};
