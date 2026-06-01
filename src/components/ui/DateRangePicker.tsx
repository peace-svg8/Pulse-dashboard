import { ChangeEvent } from 'react';
import { useDateRange } from '../../context/DateRangeContext';
import { Calendar } from 'lucide-react';

export function DateRangePicker() {
  const { dateRange, setPreset, setCustomRange } = useDateRange();
  const { preset, startDate, endDate } = dateRange;

  const handleStartChange = (e: ChangeEvent<HTMLInputElement>) => {
    setCustomRange(e.target.value, endDate);
  };

  const handleEndChange = (e: ChangeEvent<HTMLInputElement>) => {
    setCustomRange(startDate, e.target.value);
  };

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      {/* Preset Buttons */}
      <div className="inline-flex rounded-lg bg-gray-100 p-0.5 dark:bg-[#121c2e] border border-gray-150 dark:border-[#222e44]/80">
        {(['7d', '30d', '90d', 'custom'] as const).map((r) => {
          const isActive = preset === r;
          const displayLabel = r === '7d' ? '7 Days' : r === '30d' ? '30 Days' : r === '90d' ? '90 Days' : 'Custom';
          
          return (
            <button
              key={r}
              onClick={() => setPreset(r)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                isActive
                  ? 'bg-white text-gray-900 shadow-xs dark:bg-blue-600 dark:text-white'
                  : 'text-gray-500 hover:text-gray-900 dark:text-gray-450 dark:hover:text-white'
              }`}
            >
              {displayLabel}
            </button>
          );
        })}
      </div>

      {/* Custom Picker Fields */}
      {preset === 'custom' && (
        <div className="flex items-center gap-2 animate-fade-in">
          <div className="relative flex items-center">
            <span className="absolute left-3 text-gray-400 dark:text-gray-550">
              <Calendar className="h-3.5 w-3.5" />
            </span>
            <input
              type="date"
              value={startDate}
              min="2026-03-04"
              max="2026-06-01"
              onChange={handleStartChange}
              className="pl-9 pr-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-medium text-gray-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-[#222e44] dark:bg-[#0d1523] dark:text-white"
            />
          </div>
          <span className="text-xs text-gray-400 dark:text-gray-550">to</span>
          <div className="relative flex items-center">
            <span className="absolute left-3 text-gray-400 dark:text-gray-550">
              <Calendar className="h-3.5 w-3.5" />
            </span>
            <input
              type="date"
              value={endDate}
              min="2026-03-04"
              max="2026-06-01"
              onChange={handleEndChange}
              className="pl-9 pr-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-medium text-gray-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-[#222e44] dark:bg-[#0d1523] dark:text-white"
            />
          </div>
        </div>
      )}
    </div>
  );
}
