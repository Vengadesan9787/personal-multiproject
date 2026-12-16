import React from 'react';
import { Search } from 'lucide-react';

interface FilterBarProps {
  searchTerm: string;
  setSearchTerm: (s: string) => void;
  categoryFilter: string;
  setCategoryFilter: (c: string) => void;
  statusFilter: string;
  setStatusFilter: (st: string) => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  searchTerm, setSearchTerm, categoryFilter, setCategoryFilter, statusFilter, setStatusFilter
}) => {
  return (
    <div className="flex flex-col md:flex-row gap-3 items-center justify-between bg-slate-900 p-4 rounded-xl border border-slate-800">
      <div className="relative w-full md:w-72">
        <Search className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
        <input 
          type="text" 
          placeholder="Search payee or reference..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-4 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500"
        />
      </div>

      <div className="flex gap-3 w-full md:w-auto">
        <select 
          value={categoryFilter} 
          onChange={e => setCategoryFilter(e.target.value)}
          className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:border-blue-500 flex-1 md:flex-none"
        >
          <option value="All">All Categories</option>
          <option value="Wire Transfer">Wire Transfer</option>
          <option value="Payroll">Payroll</option>
          <option value="Vendor Payment">Vendor Payment</option>
          <option value="Compliance Fee">Compliance Fee</option>
          <option value="Internal Transfer">Internal Transfer</option>
        </select>

        <select 
          value={statusFilter} 
          onChange={e => setStatusFilter(e.target.value)}
          className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:border-blue-500 flex-1 md:flex-none"
        >
          <option value="All">All Statuses</option>
          <option value="Completed">Completed</option>
          <option value="Pending">Pending</option>
          <option value="Flagged">Flagged</option>
        </select>
      </div>
    </div>
  );
};
