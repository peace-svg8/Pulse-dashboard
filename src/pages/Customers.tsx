import { useMemo } from 'react';
import { useFilteredData } from '../hooks/useFilteredData';
import { DataTable, Column } from '../components/ui/DataTable';
import { KPICard } from '../components/ui/KPICard';
import { Badge } from '../components/ui/Badge';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Users, UserCheck, TrendingUp, Crown, Mail, ShoppingBag } from 'lucide-react';

const formatCurrency = (val: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(val);
};

interface CustomerRow {
  id: string;
  name: string;
  email: string;
  totalOrders: number;
  totalSpent: number;
  avgOrderValue: number;
  lastOrderDate: string;
  tier: string;
}

export default function Customers() {
  const { orders } = useFilteredData();

  // Aggregate customer data from orders
  const { customerRows, stats, spendingDistribution } = useMemo(() => {
    const customerMap = new Map<string, {
      name: string;
      email: string;
      totalOrders: number;
      totalSpent: number;
      lastOrderDate: string;
    }>();

    orders.forEach((order) => {
      const key = order.customerEmail;
      const existing = customerMap.get(key);

      if (existing) {
        existing.totalOrders++;
        existing.totalSpent += order.amount;
        if (order.date > existing.lastOrderDate) {
          existing.lastOrderDate = order.date;
        }
      } else {
        customerMap.set(key, {
          name: order.customerName,
          email: order.customerEmail,
          totalOrders: 1,
          totalSpent: order.amount,
          lastOrderDate: order.date,
        });
      }
    });

    const rows: CustomerRow[] = [];
    let idx = 0;
    customerMap.forEach((val, key) => {
      const avgOrderValue = val.totalOrders > 0 ? val.totalSpent / val.totalOrders : 0;
      let tier = 'Bronze';
      if (val.totalSpent >= 10000) tier = 'Platinum';
      else if (val.totalSpent >= 5000) tier = 'Gold';
      else if (val.totalSpent >= 2000) tier = 'Silver';

      rows.push({
        id: `cust-${idx++}`,
        name: val.name,
        email: val.email,
        totalOrders: val.totalOrders,
        totalSpent: Math.round(val.totalSpent * 100) / 100,
        avgOrderValue: Math.round(avgOrderValue * 100) / 100,
        lastOrderDate: val.lastOrderDate,
        tier,
      });
    });

    rows.sort((a, b) => b.totalSpent - a.totalSpent);

    const totalCustomers = rows.length;
    const repeatCustomers = rows.filter((r) => r.totalOrders > 1).length;
    const retentionRate = totalCustomers > 0 ? (repeatCustomers / totalCustomers) * 100 : 0;
    const totalLifetimeValue = rows.reduce((acc, r) => acc + r.totalSpent, 0);
    const avgLifetimeValue = totalCustomers > 0 ? totalLifetimeValue / totalCustomers : 0;

    // Spending distribution for chart
    const tiers = { Platinum: 0, Gold: 0, Silver: 0, Bronze: 0 };
    rows.forEach((r) => {
      tiers[r.tier as keyof typeof tiers]++;
    });
    const distribution = Object.entries(tiers).map(([name, count]) => ({
      name,
      count,
    }));

    return {
      customerRows: rows,
      stats: {
        totalCustomers,
        repeatCustomers,
        retentionRate,
        avgLifetimeValue,
      },
      spendingDistribution: distribution,
    };
  }, [orders]);

  const TIER_COLORS: Record<string, string> = {
    Platinum: '#818cf8',
    Gold: '#f59e0b',
    Silver: '#94a3b8',
    Bronze: '#d97706',
  };

  const columns: Column<CustomerRow>[] = [
    {
      key: 'name',
      header: 'Customer',
      sortable: true,
      render: (val, row) => (
        <div className="flex flex-col">
          <span className="font-semibold text-gray-900 dark:text-white">{row.name}</span>
          <span className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5 flex items-center gap-1">
            <Mail className="h-2.5 w-2.5" />
            {row.email}
          </span>
        </div>
      ),
    },
    {
      key: 'totalOrders',
      header: 'Orders',
      sortable: true,
      align: 'center',
      render: (val) => (
        <span className="font-mono text-xs font-bold text-gray-900 dark:text-white">{val}</span>
      ),
    },
    {
      key: 'totalSpent',
      header: 'Total Spent',
      sortable: true,
      align: 'right',
      render: (val) => (
        <span className="font-mono font-bold text-gray-900 dark:text-white">
          {formatCurrency(val)}
        </span>
      ),
    },
    {
      key: 'avgOrderValue',
      header: 'Avg. Order',
      sortable: true,
      align: 'right',
      render: (val) => (
        <span className="font-mono text-xs">{formatCurrency(val)}</span>
      ),
    },
    {
      key: 'lastOrderDate',
      header: 'Last Activity',
      sortable: true,
      render: (val) => <span className="font-mono text-xs">{val}</span>,
    },
    {
      key: 'tier',
      header: 'Tier',
      sortable: true,
      align: 'center',
      render: (val) => <Badge status={val} />,
    },
  ];

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <KPICard
          title="Total Customers"
          value={stats.totalCustomers.toLocaleString()}
          deltaLabel="unique buyers"
          icon={<Users className="h-5 w-5" />}
        />
        <KPICard
          title="Repeat Buyers"
          value={stats.repeatCustomers.toLocaleString()}
          deltaLabel="returning customers"
          icon={<UserCheck className="h-5 w-5" />}
        />
        <KPICard
          title="Retention Rate"
          value={`${stats.retentionRate.toFixed(1)}%`}
          deltaLabel="repeat purchase ratio"
          icon={<TrendingUp className="h-5 w-5" />}
        />
        <KPICard
          title="Avg. Lifetime Value"
          value={formatCurrency(stats.avgLifetimeValue)}
          deltaLabel="per customer"
          icon={<Crown className="h-5 w-5" />}
        />
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 xl:grid-cols-3">
        {/* Spending Tier Distribution */}
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-xs dark:border-[#222e44] dark:bg-[#0d1523]">
          <div className="flex items-center gap-2 pb-4 border-b border-gray-100 dark:border-[#1d2737]">
            <Crown className="h-5 w-5 text-amber-500" />
            <div>
              <h2 className="text-base font-bold text-gray-900 dark:text-white">Customer Tiers</h2>
              <p className="text-xs text-gray-400 dark:text-gray-500">Breakdown by spending level.</p>
            </div>
          </div>
          <div className="h-56 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={spendingDistribution} layout="vertical" barCategoryGap="20%">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="var(--color-gray-100, #f1f5f9)" />
                <XAxis type="number" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 11, fill: '#94a3b8', fontWeight: 600 }} axisLine={false} tickLine={false} width={70} />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="rounded-lg border border-gray-100 bg-white p-2.5 shadow-md dark:border-[#222e44] dark:bg-[#070b13]">
                          <p className="text-xs font-bold font-mono dark:text-white">
                            {payload[0].payload.name}: {payload[0].value} customers
                          </p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="count" radius={[0, 6, 6, 0]}>
                  {spendingDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={TIER_COLORS[entry.name] || '#3b82f6'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs border-t border-gray-100 pt-3 mt-2 dark:border-[#1d2737]/80">
            {spendingDistribution.map((item) => (
              <div key={item.name} className="flex items-center gap-1.5 py-1">
                <div className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: TIER_COLORS[item.name] }} />
                <span className="text-gray-500 dark:text-gray-450 truncate">
                  {item.name} ({item.count})
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Spenders */}
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-xs dark:border-[#222e44] dark:bg-[#0d1523] xl:col-span-2">
          <div className="flex items-center gap-2 pb-4 border-b border-gray-100 dark:border-[#1d2737]">
            <ShoppingBag className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            <div>
              <h2 className="text-base font-bold text-gray-900 dark:text-white">Top 10 Spenders</h2>
              <p className="text-xs text-gray-400 dark:text-gray-500">Highest value customers by total spend.</p>
            </div>
          </div>
          <div className="mt-4 divide-y divide-gray-50 dark:divide-[#1a2538]">
            {customerRows.slice(0, 10).map((c, idx) => (
              <div key={c.id} className="flex items-center justify-between py-2.5">
                <div className="flex items-center gap-3 min-w-0">
                  <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                    idx < 3
                      ? 'bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400'
                      : 'bg-gray-50 text-gray-500 dark:bg-gray-800 dark:text-gray-400'
                  }`}>
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-gray-800 dark:text-gray-200">{c.name}</p>
                    <p className="text-[10px] text-gray-400 dark:text-gray-500">{c.totalOrders} orders</p>
                  </div>
                </div>
                <div className="text-right pl-3 shrink-0">
                  <p className="font-mono text-xs font-bold text-gray-800 dark:text-gray-200">
                    {formatCurrency(c.totalSpent)}
                  </p>
                  <p className="font-mono text-[10px] text-gray-400 dark:text-gray-500">
                    avg {formatCurrency(c.avgOrderValue)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Full Customer Table */}
      <div className="space-y-3">
        <div>
          <h2 className="text-base font-bold text-gray-900 dark:text-white">Customer Directory</h2>
          <p className="text-xs text-gray-400 dark:text-gray-500">
            Complete list of customers with purchase history and tier classification.
          </p>
        </div>
        <DataTable
          id="customer-directory-table"
          data={customerRows}
          columns={columns}
          rowKey={(row) => row.id}
          emptyMessage="No customers found in selected date range."
        />
      </div>
    </div>
  );
}
