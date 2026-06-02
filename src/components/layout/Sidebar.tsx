import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { BarChart3, ShoppingBag, ShoppingCart, Package, ChevronLeft, ChevronRight, Store, Users, Settings } from 'lucide-react';

export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(() => {
    const saved = localStorage.getItem('sidebar_collapsed');
    return saved === 'true';
  });

  useEffect(() => {
    localStorage.setItem('sidebar_collapsed', String(isCollapsed));
  }, [isCollapsed]);

  const navItems = [
    { path: '/', label: 'Overview', icon: BarChart3 },
    { path: '/products', label: 'Products', icon: ShoppingBag },
    { path: '/orders', label: 'Orders', icon: ShoppingCart },
    { path: '/inventory', label: 'Inventory', icon: Package },
    { path: '/customers', label: 'Customers', icon: Users },
    { path: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside
      className={`relative hidden lg:flex flex-col border-r border-gray-100 bg-white dark:border-[#1d2737] dark:bg-[#070b13] transition-all duration-300 ${
        isCollapsed ? 'w-16' : 'w-60'
      }`}
    >
      {/* Brand Logo Header */}
      <div className="flex h-16 items-center justify-between px-4 border-b border-gray-100 dark:border-[#1d2737]">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <div className="rounded-lg bg-blue-600 p-1.5 text-white">
            <Store className="h-5 w-5" />
          </div>
          {!isCollapsed && (
            <span className="font-bold tracking-tight text-gray-900 dark:text-white truncate">
              PulseMetrics
            </span>
          )}
        </div>
      </div>

      {/* Nav Link Lists */}
      <nav className="flex-1 space-y-1.5 px-3 py-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400'
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-450 dark:hover:bg-[#111c2e]/50 dark:hover:text-white'
                }`
              }
              title={item.label}
            >
              <Icon className="h-5 w-5 shrink-0" />
              {!isCollapsed && <span className="truncate">{item.label}</span>}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer Collapse Toggle */}
      <div className="p-3 border-t border-gray-100 dark:border-[#1d2737]">
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="flex w-full items-center justify-center rounded-lg border border-gray-150 py-2 text-gray-400 hover:bg-gray-50 hover:text-gray-900 dark:border-[#222e44]/80 dark:text-gray-550 dark:hover:bg-[#111c2e] dark:hover:text-white transition-all"
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>
    </aside>
  );
}
