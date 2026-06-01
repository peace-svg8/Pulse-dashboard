import { useMemo } from 'react';
import { useFilteredData } from '../hooks/useFilteredData';
import { DataTable, Column } from '../components/ui/DataTable';
import { Badge } from '../components/ui/Badge';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Product } from '../types';
import { Flame, TrendingUp, Tags } from 'lucide-react';

const formatCurrency = (val: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(val);
};

export default function Products() {
  const { products } = useFilteredData();

  // Aggregate Category performance for visualization
  const categoryChartData = useMemo(() => {
    const categories: Record<string, { category: string; revenue: number; sales: number }> = {};
    
    products.forEach(p => {
      if (!categories[p.category]) {
        categories[p.category] = { category: p.category, revenue: 0, sales: 0 };
      }
      categories[p.category].revenue += p.revenue;
      categories[p.category].sales += p.sales;
    });

    return Object.values(categories);
  }, [products]);

  // Bestsellers list sorted by unit sales
  const bestsellerList = useMemo(() => {
    return [...products]
      .sort((a, b) => b.sales - a.sales)
      .slice(0, 3);
  }, [products]);

  // Columns for main Products DataTable
  const productColumns: Column<Product>[] = [
    {
      key: 'name',
      header: 'Product Details',
      sortable: true,
      render: (val, row) => (
        <div className="flex flex-col">
          <span className="font-semibold text-gray-900 dark:text-white max-w-[240px] truncate">{row.name}</span>
          <span className="font-mono text-[10px] text-gray-400 dark:text-gray-500 mt-0.5">{row.sku}</span>
        </div>
      )
    },
    {
      key: 'category',
      header: 'Category',
      sortable: true,
      render: (val) => (
        <span className="text-xs font-medium text-gray-600 bg-gray-100 rounded-md px-2.5 py-1 dark:bg-[#15233c]/60 dark:text-gray-350">
          {val}
        </span>
      )
    },
    {
      key: 'price',
      header: 'Base Price',
      sortable: true,
      align: 'right',
      render: (val) => <span className="font-mono font-medium">{formatCurrency(val)}</span>
    },
    {
      key: 'sales',
      header: 'Units Sold',
      sortable: true,
      align: 'right',
      render: (val) => <span className="font-mono font-semibold text-gray-900 dark:text-white">{val}</span>
    },
    {
      key: 'revenue',
      header: 'Revenue Generated',
      sortable: true,
      align: 'right',
      render: (val) => <span className="font-mono font-bold text-blue-600 dark:text-blue-400">{formatCurrency(val)}</span>
    },
    {
      key: 'stock',
      header: 'Inventory State',
      sortable: true,
      align: 'center',
      render: (val) => {
        let label = 'In Stock';
        if (val === 0) label = 'Out of Stock';
        else if (val < 20) label = 'Low Stock';
        return (
          <div className="flex flex-col items-center gap-1">
            <Badge status={label} />
            <span className="font-mono text-[10px] text-gray-450 dark:text-gray-500">({val} units)</span>
          </div>
        );
      }
    }
  ];

  // Colors for Category Bar Chart
  const BAR_COLORS = ['#3b82f6', '#6366f1', '#10b981', '#f59e0b'];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-xl border border-gray-100 bg-white p-3 shadow-lg dark:border-[#222e44] dark:bg-[#070b13]">
          <p className="text-xs font-semibold text-gray-450 dark:text-gray-500 uppercase tracking-wider">{payload[0].payload.category}</p>
          <p className="mt-1 font-mono text-xs font-bold text-gray-800 dark:text-white">
            Revenue: {formatCurrency(payload[0].value)}
          </p>
          <p className="font-mono text-xs text-blue-600 dark:text-blue-400">
            Units: {payload[0].payload.sales} sold
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Visual Analytics Row */}
      <div className="grid gap-6 xl:grid-cols-3">
        {/* Category Revenue Distribution Bar chart */}
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-xs dark:border-[#222e44] dark:bg-[#0d1523] xl:col-span-2">
          <div className="flex items-center gap-2 pb-4">
            <Tags className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            <div>
              <h2 className="text-base font-bold text-gray-900 dark:text-white">Revenue by Product Category</h2>
              <p className="text-xs text-gray-400 dark:text-gray-500">Distribution of income across various categories.</p>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} className="dark:hidden" />
                <CartesianGrid strokeDasharray="3 3" stroke="#1d2737" vertical={false} className="hidden dark:block" />
                <XAxis
                  dataKey="category"
                  stroke="#9ca3af"
                  fontSize={10}
                  fontFamily="JetBrains Mono, monospace"
                  tickLine={false}
                  axisLine={false}
                  dy={8}
                />
                <YAxis
                  tickFormatter={(v) => `$${v >= 1000 ? (v / 1000).toFixed(0) + 'k' : v}`}
                  stroke="#9ca3af"
                  fontSize={10}
                  fontFamily="JetBrains Mono, monospace"
                  tickLine={false}
                  axisLine={false}
                  dx={-8}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(59, 130, 246, 0.05)' }} />
                <Bar dataKey="revenue" radius={[6, 6, 0, 0]} maxBarSize={45}>
                  {categoryChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={BAR_COLORS[index % BAR_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Hot Sellers Ranking Widget */}
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-xs dark:border-[#222e44] dark:bg-[#0d1523] flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 pb-4 border-b border-gray-100 dark:border-[#1d2737]">
              <Flame className="h-5 w-5 text-amber-500 fill-amber-500" />
              <div>
                <h2 className="text-base font-bold text-gray-900 dark:text-white">Active Bestsellers</h2>
                <p className="text-xs text-gray-400 dark:text-gray-500">Top 3 performers in current range.</p>
              </div>
            </div>

            <div className="mt-4 space-y-4">
              {bestsellerList.map((p, idx) => (
                <div key={p.id} className="flex flex-col gap-1.5 p-3 rounded-lg border border-gray-50 bg-gray-50/20 dark:border-[#1d2737]/30 dark:bg-[#121c2e]/10">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-gray-800 dark:text-white truncate max-w-[200px]">
                      {p.name}
                    </span>
                    <span className="flex h-5 w-5 items-center justify-center rounded bg-amber-50 text-[10px] font-bold text-amber-600 dark:bg-amber-950/40 dark:text-amber-400">
                      #{idx + 1}
                    </span>
                  </div>
                  <div className="flex items-end justify-between mt-1">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-gray-400 dark:text-gray-500 uppercase tracking-widest font-mono">Category</span>
                      <span className="text-xs font-medium text-gray-600 dark:text-gray-350">{p.category}</span>
                    </div>
                    <div className="text-right">
                      <span className="block font-mono text-xs font-bold text-gray-900 dark:text-white">
                        {p.sales} Units Sold
                      </span>
                      <span className="block font-mono text-[10px] text-blue-600 dark:text-blue-400">
                        {formatCurrency(p.revenue)} revenue
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-700 p-4 text-white shadow-xs">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-blue-200" />
              <span className="text-xs font-bold uppercase tracking-wider text-blue-200">Growth Optimization</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-blue-50">
              Pricing strategies adjusted by ±5% based on seasonal variations have shown a 12% rise in electronics categories.
            </p>
          </div>
        </div>
      </div>

      {/* Main Sortable Table */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-gray-900 dark:text-white">Full Product Catalog</h2>
            <p className="text-xs text-gray-400 dark:text-gray-500">Monitor pricing, sales numbers, category divisions, and active inventory status.</p>
          </div>
        </div>
        <DataTable
          id="product-catalog-table"
          data={products}
          columns={productColumns}
          rowKey={(row) => row.id}
          emptyMessage="No product sales found in selected date range."
        />
      </div>
    </div>
  );
}
