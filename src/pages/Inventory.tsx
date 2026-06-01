import { useMemo } from 'react';
import { useFilteredData } from '../hooks/useFilteredData';
import { DataTable, Column } from '../components/ui/DataTable';
import { KPICard } from '../components/ui/KPICard';
import { Badge } from '../components/ui/Badge';
import { Product } from '../types';
import { HardHat, DollarSign, Archive, HelpCircle, Hammer } from 'lucide-react';

const formatCurrency = (val: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(val);
};

export default function Inventory() {
  const { inventory, products } = useFilteredData();

  // Aggregate stats: Total stock value, units counts
  const stockStats = useMemo(() => {
    let totalValue = 0;
    let totalUnits = 0;
    let lowStockCount = 0;
    let outOfStockCount = 0;

    inventory.forEach((p) => {
      totalValue += p.price * p.stock;
      totalUnits += p.stock;
      if (p.stock === 0) {
        outOfStockCount++;
      } else if (p.stock < 20) {
        lowStockCount++;
      }
    });

    return {
      totalValue,
      totalUnits,
      lowStockCount,
      outOfStockCount,
    };
  }, [inventory]);

  // Merge dynamic interval sales data into stock table listing so managers see velocity!
  const tableDataWithVelocity = useMemo(() => {
    return inventory.map((invItem) => {
      // Find matching item sales in this range
      const salesItem = products.find((p) => p.sku === invItem.sku);
      return {
        ...invItem,
        intervalSales: salesItem ? salesItem.sales : 0,
        intervalRevenue: salesItem ? salesItem.revenue : 0,
      };
    });
  }, [inventory, products]);

  const columns: Column<typeof tableDataWithVelocity[number]>[] = [
    {
      key: 'name',
      header: 'Product Particulars',
      sortable: true,
      render: (val, row) => (
        <div className="flex flex-col">
          <span className="font-semibold text-gray-950 dark:text-white max-w-[240px] truncate">{row.name}</span>
          <span className="font-mono text-[10px] text-gray-400 dark:text-gray-500 mt-0.5">{row.sku}</span>
        </div>
      )
    },
    {
      key: 'category',
      header: 'Category',
      sortable: true,
      render: (val) => (
        <span className="text-xs text-gray-500 dark:text-gray-400">
          {val}
        </span>
      )
    },
    {
      key: 'price',
      header: 'Unit Cost',
      sortable: true,
      align: 'right',
      render: (val) => <span className="font-mono text-xs">{formatCurrency(val)}</span>
    },
    {
      key: 'stock',
      header: 'Current Stock',
      sortable: true,
      align: 'center',
      render: (val) => <span className="font-mono font-bold text-gray-900 dark:text-white">{val} units</span>
    },
    {
      key: 'totalValue',
      header: 'Total Assets Worth',
      sortable: true,
      align: 'right',
      render: (_, row) => <span className="font-mono font-semibold">{formatCurrency(row.price * row.stock)}</span>
    },
    {
      key: 'intervalSales',
      header: 'Inter. Velocity',
      sortable: true,
      align: 'center',
      render: (val) => (
        <span className="font-mono font-bold text-blue-600 dark:text-blue-400">
          {val} sold
        </span>
      )
    },
    {
      key: 'status',
      header: 'Urgency Action',
      sortable: true,
      align: 'center',
      render: (_, row) => {
        let label = 'In Stock';
        if (row.stock === 0) label = 'Out of Stock';
        else if (row.stock < 20) label = 'Low Stock';
        return <Badge status={label} />;
      }
    }
  ];

  return (
    <div className="space-y-6">
      {/* Financial Capitalization & Units alerts metrics */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <KPICard
          title="Inventory Assets Worth"
          value={formatCurrency(stockStats.totalValue)}
          deltaLabel="total stock capital"
          icon={<DollarSign className="h-5 w-5" />}
        />
        <KPICard
          title="Total Units on Hand"
          value={stockStats.totalUnits.toLocaleString()}
          deltaLabel="active physical items"
          icon={<Archive className="h-5 w-5" />}
        />
        <KPICard
          title="Low Stock Items"
          value={String(stockStats.lowStockCount)}
          deltaLabel="stock units < 20 count"
          icon={<HardHat className="h-5 w-5 text-amber-500" />}
        />
        <KPICard
          title="Depleted stock count"
          value={String(stockStats.outOfStockCount)}
          deltaLabel="out of stock items"
          icon={<Hammer className="h-5 w-5 text-rose-500" />}
        />
      </div>

      {/* Main Stock Table */}
      <div className="space-y-3">
        <div>
          <h2 className="text-base font-bold text-gray-900 dark:text-white">Active Warehouse Catalog</h2>
          <p className="text-xs text-gray-400 dark:text-gray-500">
            Compare unit reserves with current date range purchase velocity to avoid stockouts.
          </p>
        </div>
        <DataTable
          id="active-warehouse-catalog-table"
          data={tableDataWithVelocity}
          columns={columns}
          rowKey={(row) => row.id}
          emptyMessage="No catalog matches."
        />
      </div>
    </div>
  );
}
