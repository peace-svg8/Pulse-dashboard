import { useTheme } from '../context/ThemeContext';
import { Moon, Sun, Bell, Shield, User, Globe, CreditCard } from 'lucide-react';

export default function Settings() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Profile Section */}
      <div className="rounded-xl border border-gray-100 bg-white shadow-xs dark:border-[#222e44] dark:bg-[#0d1523] overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100 dark:border-[#1d2737] flex items-center gap-3">
          <User className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          <div>
            <h2 className="text-base font-bold text-gray-900 dark:text-white">Account Profile</h2>
            <p className="text-xs text-gray-400 dark:text-gray-500">Manage your personal information and preferences.</p>
          </div>
        </div>
        <div className="p-6">
          <div className="flex items-center gap-6">
            <div className="h-20 w-20 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 text-2xl font-bold">
              JS
            </div>
            <div className="space-y-4 flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
                  <input type="text" defaultValue="Jane Smith" className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111c2e] border border-gray-200 dark:border-[#222e44] rounded-lg text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Email Address</label>
                  <input type="email" defaultValue="jane.smith@pulsemametrics.com" className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111c2e] border border-gray-200 dark:border-[#222e44] rounded-lg text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50" />
                </div>
              </div>
              <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors">
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Preferences Section */}
      <div className="rounded-xl border border-gray-100 bg-white shadow-xs dark:border-[#222e44] dark:bg-[#0d1523] overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100 dark:border-[#1d2737] flex items-center gap-3">
          <Globe className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
          <div>
            <h2 className="text-base font-bold text-gray-900 dark:text-white">App Preferences</h2>
            <p className="text-xs text-gray-400 dark:text-gray-500">Customize your dashboard experience.</p>
          </div>
        </div>
        <div className="p-6 space-y-6">
          {/* Theme Toggle inside settings */}
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                {theme === 'dark' ? <Moon className="h-4 w-4 text-blue-400" /> : <Sun className="h-4 w-4 text-amber-500" />}
                Appearance (Theme)
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-450 mt-1">
                Toggle between light and dark mode.
              </p>
            </div>
            <button
              onClick={toggleTheme}
              className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-[#0d1523] bg-gray-200 dark:bg-blue-600"
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  theme === 'dark' ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="h-px bg-gray-100 dark:bg-[#1d2737]" />

          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <Bell className="h-4 w-4 text-rose-500" />
                Email Notifications
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-450 mt-1">
                Receive daily summaries and low stock alerts.
              </p>
            </div>
            <button
              className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-[#0d1523] bg-blue-600 dark:bg-blue-600"
            >
              <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Billing & Security */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-xs dark:border-[#222e44] dark:bg-[#0d1523]">
          <div className="flex items-center gap-2 mb-4">
            <CreditCard className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            <h3 className="text-sm font-bold text-gray-900 dark:text-white">Billing Details</h3>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-450 mb-4">
            You are currently on the <span className="font-semibold text-gray-900 dark:text-white">Pro Plan</span>.
          </p>
          <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 dark:bg-[#111c2e] dark:hover:bg-[#1a2538] text-gray-700 dark:text-gray-200 text-xs font-semibold rounded-lg transition-colors w-full">
            Manage Subscription
          </button>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-xs dark:border-[#222e44] dark:bg-[#0d1523]">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            <h3 className="text-sm font-bold text-gray-900 dark:text-white">Security</h3>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-450 mb-4">
            Update your password and 2FA settings.
          </p>
          <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 dark:bg-[#111c2e] dark:hover:bg-[#1a2538] text-gray-700 dark:text-gray-200 text-xs font-semibold rounded-lg transition-colors w-full">
            Security Settings
          </button>
        </div>
      </div>
    </div>
  );
}
