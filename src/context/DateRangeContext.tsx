import { createContext, useContext, useState, ReactNode } from 'react';
import { DateRange, PresetRange } from '../types';
import { formatToYYYYMMDD } from '../data/mockData';

interface DateRangeContextType {
  dateRange: DateRange;
  setPreset: (preset: PresetRange) => void;
  setCustomRange: (start: string, end: string) => void;
}

const DateRangeContext = createContext<DateRangeContextType | undefined>(undefined);

// Anchored base date: June 1, 2026 as "today" matching the sandbox mock data
export const BASE_TODAY = new Date('2026-06-01');

export function getDatesForPreset(preset: PresetRange): { start: string; end: string } {
  const end = new Date(BASE_TODAY);
  const start = new Date(BASE_TODAY);

  if (preset === '7d') {
    start.setDate(end.getDate() - 6); // 7 days total (inclusive)
  } else if (preset === '30d') {
    start.setDate(end.getDate() - 29); // 30 days total (inclusive)
  } else if (preset === '90d') {
    start.setDate(end.getDate() - 89); // 90 days total (inclusive)
  }

  return {
    start: formatToYYYYMMDD(start),
    end: formatToYYYYMMDD(end),
  };
}

export function DateRangeProvider({ children }: { children: ReactNode }) {
  const [dateRange, setDateRange] = useState<DateRange>(() => {
    const { start, end } = getDatesForPreset('30d');
    return {
      preset: '30d',
      startDate: start,
      endDate: end,
    };
  });

  const setPreset = (preset: PresetRange) => {
    if (preset === 'custom') {
      setDateRange(prev => ({
        ...prev,
        preset: 'custom',
      }));
    } else {
      const { start, end } = getDatesForPreset(preset);
      setDateRange({
        preset,
        startDate: start,
        endDate: end,
      });
    }
  };

  const setCustomRange = (start: string, end: string) => {
    setDateRange({
      preset: 'custom',
      startDate: start,
      endDate: end,
    });
  };

  return (
    <DateRangeContext.Provider value={{ dateRange, setPreset, setCustomRange }}>
      {children}
    </DateRangeContext.Provider>
  );
}

export function useDateRange() {
  const context = useContext(DateRangeContext);
  if (!context) {
    throw new Error('useDateRange must be used within a DateRangeProvider');
  }
  return context;
}
export { formatToYYYYMMDD };
