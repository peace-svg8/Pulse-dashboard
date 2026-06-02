import { NavLink } from 'react-router-dom';
import { BarChart3, ShoppingBag, ShoppingCart, Package, Users, Settings } from 'lucide-react';

export function BottomNav() {
  const navItems = [
    { path: '/', label: 'Overview', icon: BarChart3 },
    { path: '/products', label: 'Products', icon: ShoppingBag },
    { path: '/orders', label: 'Orders', icon: ShoppingCart },
    { path: '/inventory', label: 'Inventory', icon: Package },
    { path: '/customers', label: 'Customers', icon: Users },
    { path: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 flex h-16 border-t border-gray-150 bg-white/95 pb-safe backdrop-blur-md dark:border-[#1d2737] dark:bg-[#070b13]/95">
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex flex-1 flex-col items-center justify-center gap-1.5 transition-all text-gray-500 ${
                isActive
                  ? 'text-blue-600 dark:text-blue-400 font-semibold'
                  : 'text-gray-400 hover:text-gray-900 dark:text-gray-550 dark:hover:text-gray-200'
              }`
            }
          >
            <Icon className="h-5 w-5" />
            <span className="text-[10px] uppercase tracking-wider">{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}
