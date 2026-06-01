import { useMemo, useState } from 'react';
import { useFilteredData } from '../hooks/useFilteredData';
import { DataTable, Column } from '../components/ui/DataTable';
import { Badge } from '../components/ui/Badge';
import { OrdersChart } from '../components/charts/OrdersChart';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Order } from '../types';
import { Eye, Receipt, PercentCircle, ClipboardList, PackageCheck } from 'lucide-react';

const formatCurrency = (val: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(val);
};

export default function Orders() {
  const { dailyRevenue, orders } = useFilteredData();
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Status aggregation matching Recharts needs
  const statusSummaryData = useMemo(() => {
    const statuses: Record<string, number> = {
      Delivered: 0,
      Shipped: 0,
      Processing: 0,
      Cancelled: 0,
    };

    orders.forEach((o) => {
      if (statuses[o.status] !== undefined) {
        statuses[o.status]++;
      }
    });

    return Object.entries(statuses)
      .map(([name, value]) => ({ name, value }))
      .filter((item) => item.value > 0);
  }, [orders]);

  // Design tokens colors mapping
  const STATUS_COLORS: Record<string, string> = {
    Delivered: '#10b981', // green-500
    Shipped: '#0284c7',   // sky-600
    Processing: '#f59e0b', // amber-500
    Cancelled: '#f43f5e',  // rose-500
  };

  const columns: Column<Order>[] = [
    {
      key: 'id',
      header: 'ID',
      sortable: true,
      render: (val, row) => (
        <span className="font-mono text-xs font-bold text-gray-900 dark:text-white">{val}</span>
      )
    },
    {
      key: 'customerName',
      header: 'Customer',
      sortable: true,
      render: (val, row) => (
        <div className="flex flex-col">
          <span className="font-medium text-gray-800 dark:text-gray-200">{row.customerName}</span>
          <span className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5">{row.customerEmail}</span>
        </div>
      )
    },
    {
      key: 'date',
      header: 'Order Date',
      sortable: true,
      render: (val) => <span className="font-mono text-xs">{val}</span>
    },
    {
      key: 'quantity',
      header: 'Items Count',
      sortable: true,
      align: 'center',
      render: (val) => <span className="font-mono text-xs">{val} pcs</span>
    },
    {
      key: 'amount',
      header: 'Amount Paid',
      sortable: true,
      align: 'right',
      render: (val) => <span className="font-mono font-bold text-gray-900 dark:text-white">{formatCurrency(val)}</span>
    },
    {
      key: 'status',
      header: 'Fulfillment Status',
      sortable: true,
      align: 'center',
      render: (val) => <Badge status={val} />
    },
    {
      key: 'actions',
      header: 'Details',
      sortable: false,
      align: 'center',
      render: (_, row) => (
        <button
          onClick={() => setSelectedOrder(row)}
          className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-blue-600 dark:text-gray-500 dark:hover:bg-[#15233c]/80 dark:hover:text-blue-400 transition-all"
          title="Inspect order list details"
        >
          <Eye className="h-4 w-4" />
        </button>
      )
    }
  ];

  return (
    <div className="space-y-6">
      {/* Upper Analytics Grid */}
      <div className="grid gap-6 xl:grid-cols-3">
        {/* Order count line trend */}
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-xs dark:border-[#222e44] dark:bg-[#0d1523] xl:col-span-2">
          <div className="flex items-center gap-2 pb-4">
            <Receipt className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            <div>
              <h2 className="text-base font-bold text-gray-900 dark:text-white">Order Volume Trend</h2>
              <p className="text-xs text-gray-400 dark:text-gray-500">Track purchase transactions velocity over the interval.</p>
            </div>
          </div>
          <OrdersChart data={dailyRevenue} />
        </div>

        {/* Fulfillment status percentages pie-chart */}
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-xs dark:border-[#222e44] dark:bg-[#0d1523] flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 pb-4 border-b border-gray-100 dark:border-[#1d2737]">
              <PercentCircle className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              <div>
                <h2 className="text-base font-bold text-gray-900 dark:text-white">Fulfillment Funnel</h2>
                <p className="text-xs text-gray-400 dark:text-gray-500">Distribution of processing transactions.</p>
              </div>
            </div>

            <div className="h-56 mt-4 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusSummaryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={75}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {statusSummaryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={STATUS_COLORS[entry.name] || '#3b82f6'} />
                    ))}
                  </Pie>
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="rounded-lg border border-gray-100 bg-white p-2.5 shadow-md dark:border-[#222e44] dark:bg-[#070b13]">
                            <p className="text-xs font-bold font-mono dark:text-white">
                              {payload[0].name}: {payload[0].value} ({((Number(payload[0].value) / orders.length) * 100).toFixed(0)}%)
                            </p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mt-3.5">
                <span className="text-xl font-extrabold text-gray-900 dark:text-white">{orders.length}</span>
                <span className="text-[10px] text-gray-400 dark:text-gray-500 font-semibold uppercase tracking-wider">Total</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs border-t border-gray-100 p-2 dark:border-[#1d2737]/80">
            {Object.entries(STATUS_COLORS).map(([name, value]) => {
              const count = statusSummaryData.find(s => s.name === name)?.value || 0;
              const perc = orders.length > 0 ? ((count / orders.length) * 100).toFixed(0) : 0;
              return (
                <div key={name} className="flex items-center gap-1.5 py-1">
                  <div className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: value }} />
                  <span className="text-gray-500 dark:text-gray-450 truncate">{name} ({perc}%)</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Sortable Recent Orders List */}
      <div className="space-y-3">
        <div>
          <h2 className="text-base font-bold text-gray-900 dark:text-white">Recent Purchases List</h2>
          <p className="text-xs text-gray-400 dark:text-gray-500">A detailed operational database of buyer activity.</p>
        </div>
        <DataTable
          id="orders-list-table"
          data={orders}
          columns={columns}
          rowKey={(row) => row.id}
          emptyMessage="No customer transactions found in selected date range."
        />
      </div>

      {/* Detailed Slide Drawer / Dialog Box for Inspecting Items */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/40 backdrop-blur-xs transition-opacity animate-fade-in" onClick={() => setSelectedOrder(null)}>
          <div
            className="w-full max-w-md h-full bg-white px-6 py-6 shadow-2xl relative flex flex-col justify-between dark:bg-[#070b13] border-l border-gray-150 dark:border-[#1d2737] overflow-y-auto animate-slide-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-gray-150 dark:border-[#1d2737]">
                <div className="flex items-center gap-2">
                  <ClipboardList className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  <h3 className="font-bold text-gray-900 dark:text-white">Order Receipt Details</h3>
                </div>
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-500 dark:hover:bg-gray-900 transition-all"
                >
                  <span className="text-lg font-bold">×</span>
                </button>
              </div>

              {/* Body */}
              <div className="mt-5 space-y-4">
                <div className="flex justify-between items-center bg-gray-50/50 p-3 rounded-lg border border-dashed border-gray-200 dark:border-[#222e44]/50 dark:bg-[#121c2e]/10">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-gray-400 dark:text-gray-500 uppercase font-mono">Invoice Identifier</span>
                    <span className="text-sm font-bold text-gray-800 dark:text-white font-mono">{selectedOrder.id}</span>
                  </div>
                  <Badge status={selectedOrder.status} />
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] text-gray-400 dark:text-gray-500 uppercase tracking-widest font-mono block">Customer Profile</span>
                  <div className="bg-gray-50/30 border border-gray-100 rounded-lg p-3 dark:border-[#222e44]/40 dark:bg-[#0d1523]/50">
                    <p className="text-xs font-semibold text-gray-800 dark:text-gray-200">{selectedOrder.customerName}</p>
                    <p className="text-[10.5px] text-gray-400 dark:text-gray-500 mt-0.5">{selectedOrder.customerEmail}</p>
                    <p className="text-[10.5px] text-gray-400 dark:text-gray-500 mt-1 font-mono">Date: {selectedOrder.date}</p>
                  </div>
                </div>

                {/* Items Purchased List */}
                <div className="space-y-2.5">
                  <span className="text-[10px] text-gray-400 dark:text-gray-500 uppercase tracking-widest font-mono block">Purchased SKUs</span>
                  <div className="divide-y divide-gray-100 dark:divide-[#1a2538] border-y border-gray-100 dark:border-[#1d2737]">
                    {selectedOrder.items.map((item, index) => (
                      <div key={index} className="flex items-center justify-between py-2.5 text-xs text-gray-700 dark:text-gray-300">
                        <div className="min-w-0 pr-3">
                          <p className="font-semibold text-gray-850 dark:text-gray-200 truncate">{item.productName}</p>
                          <p className="text-[10px] text-gray-400 mt-0.5">{item.quantity} × {formatCurrency(item.price)}</p>
                        </div>
                        <span className="font-mono font-bold shrink-0">{formatCurrency(item.price * item.quantity)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Total summary block */}
            <div className="pt-4 border-t border-gray-150 dark:border-[#1d2737] mt-6">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-400 dark:text-gray-500 uppercase font-mono">Summary Total</span>
                <span className="font-mono text-lg font-extrabold text-blue-600 dark:text-blue-400">
                  {formatCurrency(selectedOrder.amount)}
                </span>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="w-full mt-4 bg-gray-900 border border-gray-800 rounded-lg py-2 text-xs font-semibold text-white hover:bg-gray-850 dark:bg-blue-600 dark:border-blue-500 dark:hover:bg-blue-700 transition"
              >
                Close Inspect View
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
