import { useTheme } from '../../context/ThemeContext';
import { Sun, Moon } from 'lucide-react';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="rounded-lg border border-gray-150 p-2 text-gray-500 hover:bg-gray-150 dark:border-[#222e44]/80 dark:text-gray-400 dark:hover:bg-[#121c2e] transition-colors"
      aria-label="Toggle visual theme"
    >
      {theme === 'dark' ? (
        <Sun className="h-4.5 w-4.5 text-amber-400 animate-pulse-slow" />
      ) : (
        <Moon className="h-4.5 w-4.5 text-blue-600" />
      )}
    </button>
  );
}
