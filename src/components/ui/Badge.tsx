import { FulfillmentStatus } from '../../types';

interface BadgeProps {
  status: FulfillmentStatus | 'In Stock' | 'Low Stock' | 'Out of Stock' | string;
}

export function Badge({ status }: BadgeProps) {
  let bgColor = 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200';
  
  switch (status) {
    case 'Delivered':
    case 'In Stock':
      bgColor = 'bg-emerald-50 text-emerald-700 border border-emerald-200/50 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-900/30';
      break;
    case 'Shipped':
      bgColor = 'bg-sky-50 text-sky-700 border border-sky-200/50 dark:bg-sky-950/40 dark:text-sky-450 dark:border-sky-900/30';
      break;
    case 'Processing':
    case 'Low Stock':
      bgColor = 'bg-amber-50 text-amber-700 border border-amber-200/50 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-900/30';
      break;
    case 'Cancelled':
    case 'Out of Stock':
      bgColor = 'bg-rose-50 text-rose-700 border border-rose-200/50 dark:bg-rose-950/40 dark:text-rose-450 dark:border-rose-900/30';
      break;
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide ${bgColor}`}>
      {status}
    </span>
  );
}
