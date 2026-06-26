import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dashboard } from './pages/Dashboard';
import { Search } from './pages/Search';
import { Templates } from './pages/Templates';
import { ABReport } from './pages/ABReport';
import { Blacklist } from './pages/Blacklist';
import { Outreach } from './pages/Outreach';
import { Audit } from './pages/Audit';
import { Settings } from './pages/Settings';

type Page = 'dashboard' | 'search' | 'templates' | 'abreport' | 'blacklist' | 'outreach' | 'audit' | 'settings';

interface NavItem {
  id: Page;
  label: string;
  icon: string;
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: '📊' },
  { id: 'search', label: 'Search', icon: '🔍' },
  { id: 'templates', label: 'Templates', icon: '📋' },
  { id: 'abreport', label: 'A/B Report', icon: '📈' },
  { id: 'blacklist', label: 'Blacklist', icon: '🛡️' },
  { id: 'outreach', label: 'Outreach', icon: '📧' },
  { id: 'audit', label: 'Audit', icon: '📋' },
  { id: 'settings', label: 'Settings', icon: '⚙️' },
];

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'search':
        return <Search />;
      case 'templates':
        return <Templates />;
      case 'abreport':
        return <ABReport />;
      case 'blacklist':
        return <Blacklist />;
      case 'outreach':
        return <Outreach />;
      case 'audit':
        return <Audit />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-bg-primary">
      {/* Sidebar */}
      <aside className="w-64 bg-bg-surface border-r border-border flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gold-primary rounded-lg flex items-center justify-center">
              <span className="text-bg-primary font-bold text-xl">A</span>
            </div>
            <div>
              <h1 className="text-lg font-bold text-primary">AgencyScout</h1>
              <p className="text-xs text-muted">Premium Edition</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                currentPage === item.id
                  ? 'bg-gold-primary text-bg-primary'
                  : 'text-secondary hover:bg-bg-hover hover:text-primary'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="w-8 h-8 bg-gold-primary rounded-full flex items-center justify-center">
              <span className="text-bg-primary font-bold text-sm">AI</span>
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-primary">AI Agent</div>
              <div className="text-xs text-muted">Active</div>
            </div>
            <div className="w-2 h-2 bg-success rounded-full"></div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

export default App;
