export type FulfillmentStatus = 'Delivered' | 'Shipped' | 'Processing' | 'Cancelled';

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  sales: number;
  revenue: number;
  stock: number;
}

export interface OrderItem {
  productName: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  date: string; // YYYY-MM-DD
  amount: number;
  quantity: number;
  status: FulfillmentStatus;
  items: OrderItem[];
}

export interface DailyRevenue {
  date: string; // YYYY-MM-DD
  revenue: number;
  orders: number;
}

export type PresetRange = '7d' | '30d' | '90d' | 'custom';

export interface DateRange {
  preset: PresetRange;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
}
