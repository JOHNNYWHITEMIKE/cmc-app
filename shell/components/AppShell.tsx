import React from 'react';
import { Lightbulb, Settings, Receipt, BarChart3, ShieldCheck, HelpCircle, MessageSquare, Menu, X, Search, Bell, LogOut, Settings as SettingsIcon, LogIn } from 'lucide-react';
import { useState } from 'react';

interface AppShellProps {
  children: React.ReactNode;
  isDarkMode: boolean;
  onThemeToggle: () => void;
  currentSection?: string;
  onNavigate?: (section: string) => void;
  isAuthenticated?: boolean;
  userName?: string;
  userEmail?: string;
  unreadNotifications?: number;
}

export const AppShell: React.FC<AppShellProps> = ({
  children,
  isDarkMode,
  onThemeToggle,
  currentSection = 'advisor',
  onNavigate = () => {},
  isAuthenticated = true,
  userName = 'User',
  userEmail = 'user@example.com',
  unreadNotifications = 0,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const sections = [
    { id: 'advisor', label: 'Payment Method Advisor', icon: Lightbulb },
    { id: 'setup', label: 'Setup Wizard', icon: Settings },
    { id: 'transactions', label: 'Transaction Manager', icon: Receipt },
    { id: 'analytics', label: 'Analytics & Insights', icon: BarChart3 },
    { id: 'compliance', label: 'Compliance & Settings', icon: ShieldCheck },
  ];

  const bgColor = isDarkMode ? 'bg-stone-950' : 'bg-stone-50';
  const textColor = isDarkMode ? 'text-stone-50' : 'text-stone-900';
  const borderColor = isDarkMode ? 'border-stone-800' : 'border-stone-200';
  const hoverBg = isDarkMode ? 'hover:bg-stone-900' : 'hover:bg-stone-100';

  return (
    <div className={`flex h-screen ${bgColor} ${textColor}`}>
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-16 bottom-16 w-60 border-r ${borderColor} transition-transform duration-300 z-40 lg:relative lg:top-0 lg:bottom-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } ${isDarkMode ? 'bg-stone-900' : 'bg-stone-50'}`}
      >
        <nav className="flex flex-col h-full p-4">
          <div className="flex-1 space-y-2">
            {sections.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => {
                  onNavigate(id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  currentSection === id
                    ? `${isDarkMode ? 'bg-blue-900 text-blue-400' : 'bg-blue-50 text-blue-600'}`
                    : `${hoverBg}`
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm font-medium">{label}</span>
              </button>
            ))}
          </div>

          {/* Bottom Navigation */}
          <div className={`border-t ${borderColor} pt-4 space-y-2`}>
            <button
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${hoverBg}`}
              title="Help & Documentation"
            >
              <HelpCircle className="w-5 h-5" />
              <span className="text-sm font-medium">Help</span>
            </button>
            <button
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${hoverBg}`}
              title="Send Feedback"
            >
              <MessageSquare className="w-5 h-5" />
              <span className="text-sm font-medium">Feedback</span>
            </button>
          </div>
        </nav>
      </aside>

      {/* Main Layout */}
      <div className="flex flex-col flex-1">
        {/* Header */}
        <header
          className={`h-16 border-b ${borderColor} flex items-center justify-between px-4 lg:px-6 ${
            isDarkMode ? 'bg-stone-900' : 'bg-stone-50'
          }`}
        >
          {/* Left: Logo & Toggle */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className={`lg:hidden p-2 rounded-lg ${hoverBg}`}
            >
              {sidebarOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
            <div className="font-bold text-lg lg:text-xl">CMC</div>
          </div>

          {/* Center: Search (Desktop only) */}
          <div className="hidden md:flex items-center gap-2 flex-1 max-w-sm mx-8">
            <Search className="w-4 h-4 text-stone-500" />
            <input
              type="text"
              placeholder="Search transactions, methods..."
              className={`w-full bg-transparent text-sm outline-none placeholder-stone-500`}
            />
            <kbd className="text-xs text-stone-500 ml-2">⌘K</kbd>
          </div>

          {/* Right: Notifications & User Menu */}
          <div className="flex items-center gap-4">
            {/* Notifications */}
            <button className="relative p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors">
              <Bell className="w-5 h-5" />
              {unreadNotifications > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-600 rounded-full" />
              )}
            </button>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className={`flex items-center gap-2 p-2 rounded-lg transition-all ${hoverBg}`}
              >
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-semibold">
                  {userName.charAt(0).toUpperCase()}
                </div>
                <span className="hidden sm:inline text-sm font-medium">{userName}</span>
              </button>

              {/* Dropdown Menu */}
              {userMenuOpen && (
                <div
                  className={`absolute right-0 mt-2 w-48 rounded-lg border ${borderColor} shadow-lg z-50 ${
                    isDarkMode ? 'bg-stone-900' : 'bg-white'
                  }`}
                >
                  <div className="p-3 border-b border-stone-200 dark:border-stone-800">
                    <div className="text-sm font-semibold">{userName}</div>
                    <div className="text-xs text-stone-500">{userEmail}</div>
                  </div>
                  <button className={`w-full text-left px-4 py-2 text-sm ${hoverBg} flex items-center gap-2`}>
                    <SettingsIcon className="w-4 h-4" />
                    Account Settings
                  </button>
                  <button className={`w-full text-left px-4 py-2 text-sm ${hoverBg} flex items-center gap-2`}>
                    <HelpCircle className="w-4 h-4" />
                    Help & Docs
                  </button>
                  <div className={`border-t ${borderColor}`} />
                  <button className={`w-full text-left px-4 py-2 text-sm ${hoverBg} text-red-600 dark:text-red-400 flex items-center gap-2`}>
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <div className="w-full max-w-7xl mx-auto px-4 lg:px-8 py-8">
            {children}
          </div>
        </main>

        {/* Footer */}
        <footer
          className={`border-t ${borderColor} ${isDarkMode ? 'bg-stone-900' : 'bg-stone-100'} py-4 px-4 lg:px-6`}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-stone-600 dark:text-stone-400">
            {/* Left */}
            <div className="flex gap-4">
              <span>© 2026 CMC</span>
              <a href="#" className="hover:text-stone-900 dark:hover:text-stone-200">
                Terms
              </a>
              <a href="#" className="hover:text-stone-900 dark:hover:text-stone-200">
                Privacy
              </a>
            </div>

            {/* Center */}
            <div className="flex gap-4 md:justify-center">
              <a href="#" className="hover:text-stone-900 dark:hover:text-stone-200">
                Help Center
              </a>
              <a href="#" className="hover:text-stone-900 dark:hover:text-stone-200">
                API Docs
              </a>
            </div>

            {/* Right */}
            <div className="flex gap-4 md:justify-end">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-500 rounded-full" />
                <span>All systems operational</span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};
