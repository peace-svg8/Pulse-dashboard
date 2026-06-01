import { ReactNode } from 'react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface SparklinePoint {
  value: number;
}

interface KPICardProps {
  title: string;
  value: string;
  delta?: number; // percentage, e.g., 14.5 or -3.2
  deltaLabel?: string;
  sparklineData?: number[];
  icon?: ReactNode;
  id?: string;
}

export function KPICard({ title, value, delta, deltaLabel = 'vs prev. period', sparklineData, icon, id }: KPICardProps) {
  const isPositive = delta !== undefined && delta >= 0;
  
  // Transform flat list of numbers to shape Recharts expects
  const chartData = sparklineData?.map((v, i) => ({ value: v })) || [];

  return (
    <div id={id} className="relative overflow-hidden rounded-xl border border-gray-100 bg-white p-5 shadow-xs transition-all hover:border-gray-200/80 dark:border-[#222e44] dark:bg-[#0d1523] dark:hover:border-[#31415e]/80">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">{title}</span>
        {icon && <div className="rounded-lg p-2 text-blue-600 bg-blue-50/50 dark:text-blue-400 dark:bg-blue-950/20">{icon}</div>}
      </div>

      <div className="mt-3 flex items-baseline gap-2">
        <span className="font-mono text-2xl font-bold tracking-tight text-gray-900 dark:text-white md:text-3xl">
          {value}
        </span>
      </div>

      {delta !== undefined && (
        <div className="mt-2 flex items-center gap-1.5">
          <span className={`inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-xs font-semibold ${
            isPositive 
              ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400' 
              : 'bg-rose-50 text-rose-700 dark:bg-rose-950/20 dark:text-rose-400'
          }`}>
            {isPositive ? (
              <ArrowUpRight className="h-3 w-3" />
            ) : (
              <ArrowDownRight className="h-3 w-3" />
            )}
            {isPositive ? '+' : ''}{delta.toFixed(1)}%
          </span>
          <span className="text-xs text-gray-400 dark:text-gray-500">{deltaLabel}</span>
        </div>
      )}

      {sparklineData && sparklineData.length > 0 && (
        <div className="mt-4 h-10 w-full opacity-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <Line
                type="monotone"
                dataKey="value"
                stroke={isPositive ? '#10b981' : '#f43f5e'}
                strokeWidth={1.5}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
