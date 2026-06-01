import { useFilteredData } from '../hooks/useFilteredData';
import { KPICard } from '../components/ui/KPICard';
import { RevenueChart } from '../components/charts/RevenueChart';
import { DollarSign, ShoppingBag, CreditCard, AlertTriangle, ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const formatCurrency = (val: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(val);
};

export default function Overview() {
  const { dailyRevenue, orders, products, inventory, summary } = useFilteredData();

  // Find low stock items count (< 20 units)
  const lowStockCount = inventory.filter(item => item.stock < 20).length;

  // Find top 5 bestselling products by sales volume in selected range
  const topProducts = [...products]
    .sort((a, b) => b.sales - a.sales)
    .slice(0, 5);

  // Sparkline data mapping
  const revenueSparklineData = dailyRevenue.map(d => d.revenue);
  const ordersSparklineData = dailyRevenue.map(d => d.orders);

  return (
    <div className="space-y-6">
      {/* KPI Cards Grid */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <KPICard
          title="Total Revenue"
          value={formatCurrency(summary.totalRevenue)}
          delta={summary.revenueDelta}
          sparklineData={revenueSparklineData}
          icon={<DollarSign className="h-5 w-5" />}
        />
        <KPICard
          title="Orders Count"
          value={summary.totalOrders.toLocaleString()}
          delta={summary.ordersDelta}
          sparklineData={ordersSparklineData}
          icon={<ShoppingBag className="h-5 w-5" />}
        />
        <KPICard
          title="Average Order Value"
          value={formatCurrency(summary.averageOrderValue)}
          delta={summary.aovDelta}
          icon={<CreditCard className="h-5 w-5" />}
        />
        <KPICard
          title="Low Stock Warning"
          value={String(lowStockCount)}
          deltaLabel="items require attention"
          icon={<AlertTriangle className="h-5 w-5 text-amber-500" />}
        />
      </div>

      {/* Main Charts Block */}
      <div className="grid gap-6 xl:grid-cols-3">
        {/* Sales Trend Linechart */}
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-xs dark:border-[#222e44] dark:bg-[#0d1523] xl:col-span-2">
          <div className="flex items-center justify-between pb-4">
            <div>
              <h2 className="text-base font-bold text-gray-900 dark:text-white">Revenue Performance Over Time</h2>
              <p className="text-xs text-gray-400 dark:text-gray-500">Evaluating product income trends based on the current interval.</p>
            </div>
          </div>
          <RevenueChart data={dailyRevenue} />
        </div>

        {/* Top 5 Products Summary Card */}
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-xs dark:border-[#222e44] dark:bg-[#0d1523] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-[#1d2737]">
              <div>
                <h2 className="text-base font-bold text-gray-900 dark:text-white">Top 5 Bestsellers</h2>
                <p className="text-xs text-gray-400 dark:text-gray-500">Products with highest volume sales.</p>
              </div>
              <Link
                to="/products"
                className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
              >
                View Catalog <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-4 divide-y divide-gray-50 dark:divide-[#1a2538]">
              {topProducts.map((p, idx) => (
                <div key={p.id} className="flex items-center justify-between py-2.5">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[11px] font-bold text-blue-600 dark:bg-blue-950/40 dark:text-blue-450">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-gray-800 dark:text-gray-200">
                        {p.name}
                      </p>
                      <p className="text-[10px] text-gray-450 dark:text-gray-500">
                        {p.category}
                      </p>
                    </div>
                  </div>
                  <div className="text-right pl-3 shrink-0">
                    <p className="font-mono text-xs font-bold text-gray-800 dark:text-gray-200">
                      {p.sales} sold
                    </p>
                    <p className="font-mono text-[10px] text-gray-450 dark:text-gray-500">
                      {formatCurrency(p.revenue)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 rounded-lg bg-gray-50/50 p-3.5 dark:bg-[#121c2e]/20 border border-dashed border-gray-150 dark:border-[#222e44]/50 flex items-center gap-3">
            <Star className="h-5 w-5 text-amber-400 fill-amber-400 shrink-0" />
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              Top performing products occupy <span className="font-bold text-gray-800 dark:text-gray-200">~60%</span> of the overall generated income on this period.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
