import { Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { DateRangeProvider } from './context/DateRangeContext';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { BottomNav } from './components/layout/BottomNav';

// Lazy or static pages
import Overview from './pages/Overview';
import Products from './pages/Products';
import Orders from './pages/Orders';
import Inventory from './pages/Inventory';
import Customers from './pages/Customers';
import Settings from './pages/Settings';

export default function App() {
  return (
    <ThemeProvider>
      <DateRangeProvider>
        <div className="flex min-h-screen w-full bg-[#f8fafc] text-slate-850 selection:bg-blue-500/10 selection:text-blue-600 dark:bg-[#03070c] dark:text-slate-200 font-sans transition-colors duration-200">
          
          {/* Desktop Left Sidebar (Hidden on Mobile) */}
          <Sidebar />

          {/* Core Content Shell */}
          <div className="flex flex-1 flex-col min-w-0">
            {/* Header (Search bar, Picker, Theme toggle) */}
            <Header />

            {/* Layout Main Section */}
            <main className="flex-grow px-5 py-6 md:px-8 md:py-8 overflow-y-auto pb-24 lg:pb-8">
              <Routes>
                <Route path="/" element={<Overview />} />
                <Route path="/products" element={<Products />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="/inventory" element={<Inventory />} />
                <Route path="/customers" element={<Customers />} />
                <Route path="/settings" element={<Settings />} />
              </Routes>
            </main>
          </div>

          {/* Mobile Bottom Tab Navigation Panel */}
          <BottomNav />

        </div>
      </DateRangeProvider>
    </ThemeProvider>
  );
}
