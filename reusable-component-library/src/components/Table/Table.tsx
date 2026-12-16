import React, { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown, Search } from 'lucide-react';

export interface Column<T> {
  header: string;
  accessor: keyof T | ((row: T) => React.ReactNode);
  sortable?: boolean;
  sortValue?: (row: T) => string | number;
  searchValue?: (row: T) => string | number;
}

export interface TableProps<T> {
  data: T[];
  columns: Column<T>[];
  keyExtractor: (item: T) => string;
  searchPlaceholder?: string;
  emptyMessage?: string;
}

export function Table<T>({
  data,
  columns,
  keyExtractor,
  searchPlaceholder = 'Filter rows...',
  emptyMessage = 'No data available'
}: TableProps<T>) {
  const [filter, setFilter] = useState('');
  const [sort, setSort] = useState<{ columnIndex: number; direction: 'asc' | 'desc' } | null>(null);

  const visibleRows = useMemo(() => {
    const filtered = data.filter((row) => {
      const query = filter.trim().toLowerCase();
      if (!query) return true;
      return columns.some((column) => {
        const value = column.searchValue
          ? column.searchValue(row)
          : typeof column.accessor === 'function'
            ? column.accessor(row)
          : row[column.accessor];
        return String(value ?? '').toLowerCase().includes(query);
      });
    });

    if (!sort) return filtered;
    const column = columns[sort.columnIndex];
    if (!column) return filtered;
    const getValue = (row: T): string | number => {
      if (column.sortValue) return column.sortValue(row);
      if (typeof column.accessor !== 'function') {
        const value = row[column.accessor];
        return typeof value === 'number' ? value : String(value ?? '');
      }
      return '';
    };
    return [...filtered].sort((a, b) => {
      const left = getValue(a);
      const right = getValue(b);
      const comparison = typeof left === 'number' && typeof right === 'number'
        ? left - right
        : String(left).localeCompare(String(right), undefined, { numeric: true, sensitivity: 'base' });
      return sort.direction === 'asc' ? comparison : -comparison;
    });
  }, [columns, data, filter, sort]);

  function toggleSort(columnIndex: number) {
    setSort((current) => current?.columnIndex === columnIndex
      ? { columnIndex, direction: current.direction === 'asc' ? 'desc' : 'asc' }
      : { columnIndex, direction: 'asc' });
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
      <div className="border-b border-slate-800 p-3">
        <label className="relative block max-w-sm">
          <span className="sr-only">Filter table rows</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
          <input
            type="search"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            placeholder={searchPlaceholder}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 py-2 pl-9 pr-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
          />
        </label>
      </div>
      <div className="overflow-x-auto">
      <table className="w-full text-left text-sm text-slate-300">
        <thead className="bg-slate-950 text-slate-400 text-xs uppercase border-b border-slate-800">
          <tr>
            {columns.map((col, idx) => {
              const sortable = col.sortable !== false && (typeof col.accessor !== 'function' || Boolean(col.sortValue));
              const direction = sort?.columnIndex === idx ? sort.direction : undefined;
              return (
              <th
                key={`${col.header}-${idx}`}
                scope="col"
                aria-sort={direction === 'asc' ? 'ascending' : direction === 'desc' ? 'descending' : sortable ? 'none' : undefined}
                className="px-4 py-3 font-semibold"
              >
                {sortable ? (
                  <button
                    type="button"
                    onClick={() => toggleSort(idx)}
                    className="inline-flex items-center gap-2 text-left hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    {col.header}
                    {direction === 'asc' ? <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" /> :
                      direction === 'desc' ? <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" /> :
                        <ArrowUpDown className="h-3.5 w-3.5 opacity-50" aria-hidden="true" />}
                  </button>
                ) : col.header}
              </th>
              );
            })}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800">
          {visibleRows.length > 0 ? (
            visibleRows.map((row) => (
              <tr key={keyExtractor(row)} className="hover:bg-slate-800/50 transition">
                {columns.map((col, idx) => (
                  <td key={`${col.header}-${idx}`} className="px-4 py-3">
                    {typeof col.accessor === 'function'
                      ? col.accessor(row)
                      : String(row[col.accessor] ?? '')}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className="px-4 py-8 text-center text-slate-500">
                {filter ? 'No matching rows' : emptyMessage}
              </td>
            </tr>
          )}
        </tbody>
      </table>
      </div>
    </div>
  );
}
