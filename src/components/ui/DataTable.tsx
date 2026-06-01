import { useState, useMemo, ReactNode } from 'react';
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';

export interface Column<T> {
  key: keyof T | string;
  header: string;
  sortable?: boolean;
  align?: 'left' | 'center' | 'right';
  render?: (value: any, row: T) => ReactNode;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  rowKey: (row: T) => string;
  emptyMessage?: string;
  id?: string;
}

export function DataTable<T>({ data, columns, rowKey, emptyMessage = 'No data available', id }: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<keyof T | string | null>(null);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const handleSort = (key: keyof T | string) => {
    if (sortKey === key) {
      if (sortOrder === 'asc') {
        setSortOrder('desc');
      } else {
        setSortKey(null);
      }
    } else {
      setSortKey(key);
      setSortOrder('asc');
    }
  };

  const sortedData = useMemo(() => {
    if (!sortKey) return data;

    return [...data].sort((a, b) => {
      // Find value, support top-level key or potential nesting (keep simple)
      const aVal = (a as any)[sortKey];
      const bVal = (b as any)[sortKey];

      if (aVal === undefined || bVal === undefined) return 0;

      let comparison = 0;
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        comparison = aVal.localeCompare(bVal);
      } else if (typeof aVal === 'number' && typeof bVal === 'number') {
        comparison = aVal - bVal;
      } else {
        comparison = String(aVal).localeCompare(String(bVal));
      }

      return sortOrder === 'asc' ? comparison : -comparison;
    });
  }, [data, sortKey, sortOrder]);

  return (
    <div id={id} className="w-full overflow-hidden rounded-xl border border-gray-100 bg-white shadow-xs dark:border-[#222e44] dark:bg-[#0d1523]">
      <div className="w-full overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm text-gray-500 dark:text-gray-400">
          <thead className="bg-gray-50 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:bg-[#111c2e]/60 dark:text-gray-400 border-b border-gray-100 dark:border-[#222e44]">
            <tr>
              {columns.map((col) => {
                const isSorted = sortKey === col.key;
                const canSort = col.sortable !== false;
                const alignClass = 
                  col.align === 'right' 
                    ? 'text-right' 
                    : col.align === 'center' 
                      ? 'text-center' 
                      : 'text-left';

                return (
                  <th
                    key={String(col.key)}
                    scope="col"
                    className={`px-6 py-4 font-semibold ${alignClass} ${
                      canSort ? 'cursor-pointer select-none' : ''
                    }`}
                    onClick={() => canSort && handleSort(col.key)}
                  >
                    <div className={`flex items-center gap-1.5 ${
                      col.align === 'right' 
                        ? 'justify-end' 
                        : col.align === 'center' 
                          ? 'justify-center' 
                          : 'justify-start'
                    }`}>
                      {col.header}
                      {canSort && (
                        <span className="text-gray-400 dark:text-gray-550">
                          {isSorted ? (
                            sortOrder === 'asc' ? (
                              <ArrowUp className="h-3.5 w-3.5 text-blue-500 dark:text-blue-400" />
                            ) : (
                              <ArrowDown className="h-3.5 w-3.5 text-blue-500 dark:text-blue-400" />
                            )
                          ) : (
                            <ArrowUpDown className="h-3.5 w-3.5 opacity-40 hover:opacity-100" />
                          )}
                        </span>
                      )}
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-[#1a2538]">
            {sortedData.length > 0 ? (
              sortedData.map((row, rowIndex) => (
                <tr
                  key={rowKey(row)}
                  className="group hover:bg-gray-50/50 dark:hover:bg-[#121b2b]/40 transition-colors"
                >
                  {columns.map((col) => {
                    const alignClass = 
                      col.align === 'right' 
                        ? 'text-right' 
                        : col.align === 'center' 
                          ? 'text-center' 
                          : 'text-left';

                    const rawValue = (row as any)[col.key];

                    return (
                      <td
                        key={String(col.key)}
                        className={`px-6 py-3.5 whitespace-nowrap text-gray-700 dark:text-gray-300 ${alignClass}`}
                      >
                        {col.render ? col.render(rawValue, row) : String(rawValue ?? '')}
                      </td>
                    );
                  })}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} className="px-6 py-10 text-center text-sm text-gray-400 dark:text-gray-500">
                  {emptyMessage}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
