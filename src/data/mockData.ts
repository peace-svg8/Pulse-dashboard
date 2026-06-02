import { Product, Order, DailyRevenue } from '../types';

// Let's create a linear congruential generator (LCG) for deterministic pseudo-random logic.
// This ensures our "seed" remains identical across builds.
function createRandom(seed: number) {
  let s = seed;
  return function () {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

const random = createRandom(42);

// Product Catalog (25 realistic items across 4 categories)
export const PRODUCTS_CATALOG: Product[] = [
  // Electronics
  { id: 'p1', name: 'SonicBuds Pro Wireless Earphones', sku: 'EL-SB-01', category: 'Electronics', price: 129.99, sales: 340, revenue: 44196.6, stock: 45 },
  { id: 'p2', name: 'ChargePad Duo Wireless Charger', sku: 'EL-CP-02', category: 'Electronics', price: 49.99, sales: 512, revenue: 25594.88, stock: 12 },
  { id: 'p3', name: 'AeroView 4K Ultra Webcam', sku: 'EL-WC-03', category: 'Electronics', price: 189.99, sales: 198, revenue: 37618.02, stock: 4 },
  { id: 'p4', name: 'Keystroke Mechanical Keyboard', sku: 'EL-KB-04', category: 'Electronics', price: 159.99, sales: 230, revenue: 36797.7, stock: 28 },
  { id: 'p5', name: 'GlideForce Ergonomic RGB Mouse', sku: 'EL-MS-05', category: 'Electronics', price: 79.99, sales: 310, revenue: 24796.9, stock: 75 },
  { id: 'p6', name: 'Lumina RGB Desk Light Strip', sku: 'EL-LS-06', category: 'Electronics', price: 29.99, sales: 480, revenue: 14395.2, stock: 0 },

  // Apparel
  { id: 'p7', name: 'CoreFit Crewneck Sweatshirt', sku: 'AP-SW-01', category: 'Apparel', price: 59.99, sales: 410, revenue: 24595.9, stock: 120 },
  { id: 'p8', name: 'Apex Breathable Running Shorts', sku: 'AP-SH-02', category: 'Apparel', price: 34.99, sales: 290, revenue: 10147.1, stock: 65 },
  { id: 'p9', name: 'ThermalShell Insulated Jacket', sku: 'AP-JK-03', category: 'Apparel', price: 199.99, sales: 112, revenue: 22398.88, stock: 18 },
  { id: 'p10', name: 'Stratus Comfort Knit Joggers', sku: 'AP-JG-04', category: 'Apparel', price: 44.99, sales: 380, revenue: 17096.2, stock: 95 },
  { id: 'p11', name: 'Nomad Merino Wool Hiking Socks', sku: 'AP-SK-05', category: 'Apparel', price: 18.99, sales: 620, revenue: 11773.8, stock: 210 },
  { id: 'p12', name: 'Transit Canvas Everyday Backpack', sku: 'AP-BP-06', category: 'Apparel', price: 89.99, sales: 245, revenue: 22047.55, stock: 8 },

  // Home
  { id: 'p13', name: 'AromaSpa Ultrasonic Diffuser', sku: 'HM-DF-01', category: 'Home', price: 39.99, sales: 310, revenue: 12396.9, stock: 85 },
  { id: 'p14', name: 'HydroGlow smart Water Bottle', sku: 'HM-WB-02', category: 'Home', price: 54.99, sales: 175, revenue: 9623.25, stock: 32 },
  { id: 'p15', name: 'EmberGlow Candle Warmer Lamp', sku: 'HM-WL-03', category: 'Home', price: 49.99, sales: 250, revenue: 12497.5, stock: 15 },
  { id: 'p16', name: 'BambooFiber Cooling Pillow Set', sku: 'HM-PL-04', category: 'Home', price: 69.99, sales: 180, revenue: 12598.2, stock: 48 },
  { id: 'p17', name: 'Eclipse Total Blackout Curtains', sku: 'HM-CR-05', category: 'Home', price: 79.99, sales: 140, revenue: 11198.6, stock: 19 },
  { id: 'p18', name: 'Verdant Ceramic Succulent Pots', sku: 'HM-PT-06', category: 'Home', price: 24.99, sales: 310, revenue: 7746.9, stock: 111 },

  // Accessories
  { id: 'p19', name: 'Apex Leather Minimalist Wallet', sku: 'AC-WL-01', category: 'Accessories', price: 45.00, sales: 490, revenue: 22050.0, stock: 52 },
  { id: 'p20', name: 'Fortress TSA Cable Luggage Lock', sku: 'AC-LK-02', category: 'Accessories', price: 15.99, sales: 710, revenue: 11352.9, stock: 150 },
  { id: 'p21', name: 'Nomad Glass Protective Phone Case', sku: 'AC-PC-03', category: 'Accessories', price: 29.99, sales: 840, revenue: 25191.6, stock: 180 },
  { id: 'p22', name: 'SleekLoop Premium Leather Keychain', sku: 'AC-KC-04', category: 'Accessories', price: 19.99, sales: 390, revenue: 7796.1, stock: 11 },
  { id: 'p23', name: 'AeroGuard Anti-Fog Lens Cleaner Kit', sku: 'AC-CK-05', category: 'Accessories', price: 12.49, sales: 550, revenue: 6869.5, stock: 240 },
  { id: 'p24', name: 'FocusBand Blue Light Glasses', sku: 'AC-BG-06', category: 'Accessories', price: 39.99, sales: 220, revenue: 8797.8, stock: 6 },
  { id: 'p25', name: 'ShieldForce RFID Passport Sleeve', sku: 'AC-PS-07', category: 'Accessories', price: 9.99, sales: 630, revenue: 6293.7, stock: 3 }
];

// Helper to format dates to YYYY-MM-DD
export function formatToYYYYMMDD(date: Date): string {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

// Generate past 90 days. We start from 2026-06-01.
export function generateMockDatabase() {
  const dbDailyRevenue: DailyRevenue[] = [];
  const dbOrders: Order[] = [];
  const dbProducts = [...PRODUCTS_CATALOG];

  const currentDate = new Date('2026-06-01');
  const firstNames = ['James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda', 'William', 'Elizabeth', 'Aiden', 'Mia', 'Lucas', 'Ella', 'Alexander', 'Sophia', 'Ethan', 'Oliver', 'Charlotte', 'Noah'];
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Anderson', 'Taylor', 'Thomas', 'Hernandez', 'Moore', 'Martin', 'Jackson', 'Thompson', 'White', 'Lopez'];

  const customerPool = Array.from({ length: 60 }).map((_, idx) => {
    const fn = firstNames[Math.floor(random() * firstNames.length)];
    const ln = lastNames[Math.floor(random() * lastNames.length)];
    return {
      name: `${fn} ${ln}`,
      email: `${fn.toLowerCase()}.${ln.toLowerCase()}@example.com`
    };
  });

  // Fulfillment status options
  const statuses: ('Delivered' | 'Shipped' | 'Processing' | 'Cancelled')[] = [
    'Delivered', 'Delivered', 'Delivered', 'Delivered', 'Delivered', 'Delivered', 'Delivered', // 70%
    'Shipped', 'Shipped', // 15%
    'Processing', // 10%
    'Cancelled' // 5%
  ];

  for (let i = 89; i >= 0; i--) {
    const targetDate = new Date(currentDate);
    targetDate.setDate(currentDate.getDate() - i);
    const dateStr = formatToYYYYMMDD(targetDate);

    // Business behaviors: weekday peaks (Tue-Thu), weekend dips (Sat-Sun), random flash sales
    const dayOfWeek = targetDate.getDay();
    let baseVolumeMultiplier = 1.0;
    if (dayOfWeek === 0 || dayOfWeek === 6) {
      baseVolumeMultiplier = 0.65; // Weekend dip
    } else if (dayOfWeek === 2 || dayOfWeek === 3 || dayOfWeek === 4) {
      baseVolumeMultiplier = 1.25; // Midweek spike
    }

    // Gentle upward trend over 90 days (growing store)
    const trendMultiplier = 1.0 + (90 - i) * 0.0035;

    // Flash sale check (e.g. days with high volume)
    const isFlashSale = (90 - i) % 20 === 12; // every 20 days
    const flashSaleMultiplier = isFlashSale ? 1.8 : 1.0;

    const finalMultiplier = baseVolumeMultiplier * trendMultiplier * flashSaleMultiplier;

    // Number of orders for the day (average 40-120 per day)
    const orderCount = Math.floor((45 + random() * 65) * finalMultiplier);

    let dailyRevAccumulator = 0;

    for (let o = 0; o < orderCount; o++) {
      const orderId = `ORD-${100000 + dbOrders.length}`;
      const customer = customerPool[Math.floor(random() * customerPool.length)];

      // Create realistic items list (1 to 4 items)
      const numberOfItems = Math.floor(random() * 3) + 1;
      const orderItems = [];
      let orderAmount = 0;
      let orderQty = 0;

      const chosenProducts = new Set<string>();

      for (let itemIdx = 0; itemIdx < numberOfItems; itemIdx++) {
        const prod = dbProducts[Math.floor(random() * dbProducts.length)];
        if (chosenProducts.has(prod.id)) continue;
        chosenProducts.add(prod.id);

        const qty = Math.floor(random() * 2) + 1; // 1 or 2 items
        orderItems.push({
          productName: prod.name,
          quantity: qty,
          price: prod.price
        });
        orderAmount += prod.price * qty;
        orderQty += qty;

        // Accumulate product sales and revenues over the mock history
        prod.sales += qty;
        prod.revenue += prod.price * qty;
      }

      const status = statuses[Math.floor(random() * statuses.length)];

      // Format order amount to 2 decimal places to avoid floating inaccuracies
      orderAmount = Math.round(orderAmount * 100) / 100;

      dbOrders.push({
        id: orderId,
        customerName: customer.name,
        customerEmail: customer.email,
        date: dateStr,
        amount: orderAmount,
        quantity: orderQty,
        status,
        items: orderItems
      });

      if (status !== 'Cancelled') {
        dailyRevAccumulator += orderAmount;
      }
    }

    dbDailyRevenue.push({
      date: dateStr,
      revenue: Math.round(dailyRevAccumulator * 100) / 100,
      orders: orderCount
    });
  }

  // Cap product values nicely
  dbProducts.forEach(p => {
    p.revenue = Math.round(p.revenue * 100) / 100;
  });

  return {
    dailyRevenue: dbDailyRevenue,
    orders: dbOrders,
    products: dbProducts
  };
}

// Instantiate database once
const database = generateMockDatabase();

// Filters any dataset (by checking elements containing a 'date' field)
export function getFilteredDailyRevenue(startDate: string, endDate: string): DailyRevenue[] {
  return database.dailyRevenue.filter(r => r.date >= startDate && r.date <= endDate);
}

export function getFilteredOrders(startDate: string, endDate: string): Order[] {
  return database.orders.filter(o => o.date >= startDate && o.date <= endDate);
}

// Products sales are dynamic in real-life. To mock correctly relative to filters,
// let's compute real sales & revenue in the current interval from orders!
export function getFilteredProducts(startDate: string, endDate: string): Product[] {
  // We want to calculate how much of each product was sold during the specified date range.
  const intervalOrders = getFilteredOrders(startDate, endDate);
  
  // Clone original products to start from empty sales/revenue in this interval
  const intervalProducts = PRODUCTS_CATALOG.map(p => ({
    ...p,
    sales: 0,
    revenue: 0
  }));

  // Build a Map for O(1) lookups instead of O(n) .find() per item
  const productsByName = new Map<string, Product>();
  intervalProducts.forEach(p => productsByName.set(p.name, p));

  intervalOrders.forEach(order => {
    if (order.status === 'Cancelled') return;
    order.items.forEach(item => {
      const p = productsByName.get(item.productName);
      if (p) {
        p.sales += item.quantity;
        p.revenue += item.price * item.quantity;
      }
    });
  });

  intervalProducts.forEach(p => {
    p.revenue = Math.round(p.revenue * 100) / 100;
  });

  return intervalProducts;
}

// Returns the full product catalog (including standard stock, which doesn't reflect timing dynamic changes)
export function getInventoryCatalog(): Product[] {
  return database.products; // Returns standard inventory stock states
}
