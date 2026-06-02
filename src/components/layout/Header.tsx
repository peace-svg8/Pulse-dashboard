import { useLocation } from 'react-router-dom';
import { DateRangePicker } from '../ui/DateRangePicker';
import { ThemeToggle } from '../ui/ThemeToggle';

export function Header() {
  const location = useLocation();

  const getPageTitle = () => {
    switch (location.pathname) {
      case '/':
        return 'Overview Analytics';
      case '/products':
        return 'Product Intelligence';
      case '/orders':
        return 'Sales & Orders';
      case '/inventory':
        return 'Inventory & Logistics';
      case '/customers':
        return 'Customer Demographics';
      case '/settings':
        return 'Platform Settings';
      default:
        return 'E-Commerce Analytics';
    }
  };

  const getPageDesc = () => {
    switch (location.pathname) {
      case '/':
        return 'Monitor vital sales channels and growth metrics.';
      case '/products':
        return 'Evaluate product sales, velocity, and category performance.';
      case '/orders':
        return 'Track transaction records, volumes, and fulfillment states.';
      case '/inventory':
        return 'Manage catalog stock levels, low item alerts, and values.';
      case '/customers':
        return 'Analyze customer behavior, retention, and lifetime value.';
      case '/settings':
        return 'Configure your application preferences and profile.';
      default:
        return 'Overview of performance.';
    }
  };

  return (
    <header className="flex flex-col gap-4 border-b border-gray-100 bg-white/75 backdrop-blur-md px-6 py-5 sticky top-0 z-30 dark:border-[#1d2737] dark:bg-[#070b13]/85">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white md:text-2xl">
            {getPageTitle()}
          </h1>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-450 hidden sm:block">
            {getPageDesc()}
          </p>
        </div>
        <div className="flex items-center gap-3 self-end sm:self-auto">
          <DateRangePicker />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
