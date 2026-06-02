import { useState, useMemo, useEffect, ReactNode } from 'react';
import { ArrowUpDown, ArrowUp, ArrowDown, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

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
  pageSize?: number;
}

export function DataTable<T>({ data, columns, rowKey, emptyMessage = 'No data available', id, pageSize = 15 }: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<keyof T | string | null>(null);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [currentPage, setCurrentPage] = useState(1);

  // Reset to page 1 when data changes (e.g. date range filter)
  useEffect(() => {
    setCurrentPage(1);
  }, [data]);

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
    setCurrentPage(1);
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

  // Pagination logic
  const totalRows = sortedData.length;
  const totalPages = Math.max(1, Math.ceil(totalRows / pageSize));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const startIndex = (safeCurrentPage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, totalRows);
  const pageData = sortedData.slice(startIndex, endIndex);

  // Generate visible page numbers (show max 5 around current)
  const pageNumbers = useMemo(() => {
    const pages: number[] = [];
    let start = Math.max(1, safeCurrentPage - 2);
    let end = Math.min(totalPages, start + 4);
    start = Math.max(1, end - 4);
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  }, [safeCurrentPage, totalPages]);

  const needsPagination = totalRows > pageSize;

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
            {pageData.length > 0 ? (
              pageData.map((row, rowIndex) => (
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

      {/* Pagination Controls */}
      {needsPagination && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-gray-100 dark:border-[#222e44] px-5 py-3 bg-gray-50/50 dark:bg-[#0a1018]">
          {/* Row count info */}
          <p className="text-xs text-gray-400 dark:text-gray-500 font-mono tabular-nums">
            Showing <span className="font-semibold text-gray-600 dark:text-gray-300">{startIndex + 1}–{endIndex}</span> of{' '}
            <span className="font-semibold text-gray-600 dark:text-gray-300">{totalRows.toLocaleString()}</span> rows
          </p>

          {/* Page navigation */}
          <div className="flex items-center gap-1">
            {/* First page */}
            <button
              onClick={() => setCurrentPage(1)}
              disabled={safeCurrentPage === 1}
              className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700 disabled:opacity-30 disabled:cursor-not-allowed dark:text-gray-500 dark:hover:bg-[#15233c] dark:hover:text-gray-200 transition-all"
              title="First page"
            >
              <ChevronsLeft className="h-4 w-4" />
            </button>

            {/* Previous */}
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={safeCurrentPage === 1}
              className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700 disabled:opacity-30 disabled:cursor-not-allowed dark:text-gray-500 dark:hover:bg-[#15233c] dark:hover:text-gray-200 transition-all"
              title="Previous page"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            {/* Page numbers */}
            {pageNumbers[0] > 1 && (
              <span className="px-1 text-xs text-gray-300 dark:text-gray-600">…</span>
            )}
            {pageNumbers.map((p) => (
              <button
                key={p}
                onClick={() => setCurrentPage(p)}
                className={`min-w-[32px] rounded-lg px-2 py-1 text-xs font-semibold transition-all ${
                  p === safeCurrentPage
                    ? 'bg-blue-600 text-white shadow-sm dark:bg-blue-500'
                    : 'text-gray-500 hover:bg-gray-100 hover:text-gray-800 dark:text-gray-400 dark:hover:bg-[#15233c] dark:hover:text-white'
                }`}
              >
                {p}
              </button>
            ))}
            {pageNumbers[pageNumbers.length - 1] < totalPages && (
              <span className="px-1 text-xs text-gray-300 dark:text-gray-600">…</span>
            )}

            {/* Next */}
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={safeCurrentPage === totalPages}
              className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700 disabled:opacity-30 disabled:cursor-not-allowed dark:text-gray-500 dark:hover:bg-[#15233c] dark:hover:text-gray-200 transition-all"
              title="Next page"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            {/* Last page */}
            <button
              onClick={() => setCurrentPage(totalPages)}
              disabled={safeCurrentPage === totalPages}
              className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700 disabled:opacity-30 disabled:cursor-not-allowed dark:text-gray-500 dark:hover:bg-[#15233c] dark:hover:text-gray-200 transition-all"
              title="Last page"
            >
              <ChevronsRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
