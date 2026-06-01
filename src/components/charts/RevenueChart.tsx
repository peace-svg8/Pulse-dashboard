import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { DailyRevenue } from '../../types';

interface RevenueChartProps {
  data: DailyRevenue[];
}

const formatCurrency = (val: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(val);
};

const formatDateDay = (dateStr: string) => {
  try {
    const parts = dateStr.split('-');
    const date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
  } catch (e) {
    return dateStr;
  }
};

export function RevenueChart({ data }: RevenueChartProps) {
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-xl border border-gray-100 bg-white p-3 shadow-lg dark:border-[#222e44] dark:bg-[#070b13] animate-fade-in">
          <p className="text-xs font-semibold text-gray-450 dark:text-gray-500 uppercase tracking-wider">{label ? formatDateDay(label) : ''}</p>
          <p className="mt-1 font-mono text-sm font-bold text-blue-600 dark:text-blue-450">
            Revenue: {formatCurrency(payload[0].value)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-72 md:h-80">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} className="dark:hidden" />
          <CartesianGrid strokeDasharray="3 3" stroke="#1d2737" vertical={false} className="hidden dark:block" />
          <XAxis
            dataKey="date"
            tickFormatter={formatDateDay}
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
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#3b82f6', strokeWidth: 1, strokeDasharray: '4 4' }} />
          <Area
            type="monotone"
            dataKey="revenue"
            stroke="#3b82f6"
            strokeWidth={2.5}
            fillOpacity={1}
            fill="url(#revenueGrad)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
