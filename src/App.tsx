import React, { useState, useEffect } from 'react';
import { LanguageProvider } from './i18n/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { DataProvider } from './context/DataContext';
import { AuthProvider, useAuth } from './context/AuthContext';

import { Sidebar, NavPage } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { GlobalSearchModal } from './components/common/GlobalSearchModal';
import { NotificationsDrawer } from './components/common/NotificationsDrawer';
import { UserTourModal } from './components/layout/UserTourModal';

// Pages
import { LoginPage } from './components/pages/LoginPage';
import { DashboardOverview } from './components/pages/DashboardOverview';
import { DataSources } from './components/pages/DataSources';
import { DataPreprocessing } from './components/pages/DataPreprocessing';
import { SentimentStudio } from './components/pages/SentimentStudio';
import { BehaviourExplorer } from './components/pages/BehaviourExplorer';
import { TrendIntelligence } from './components/pages/TrendIntelligence';
import { ReportsCentre } from './components/pages/ReportsCentre';
import { Recommendations } from './components/pages/Recommendations';
import { DatasetLibrary } from './components/pages/DatasetLibrary';
import { SettingsPage } from './components/pages/SettingsPage';
import { ProfilePage } from './components/pages/ProfilePage';

const AppContent: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [activePage, setActivePage] = useState<NavPage>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);

  // Global Ctrl+K shortcut for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Show login page if user is not authenticated
  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      {/* Collapsible Left Sidebar */}
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
      />

      {/* Top Header */}
      <Header
        onOpenSearch={() => setSearchOpen(true)}
        onOpenNotifications={() => setNotifOpen(true)}
        onOpenTour={() => setTourOpen(true)}
        onNavigate={setActivePage}
        collapsed={sidebarCollapsed}
      />

      {/* Main Content Area */}
      <main 
        className={`flex-1 transition-all duration-300 pt-20 px-6 pb-12 ${
          sidebarCollapsed ? 'ml-20' : 'ml-68'
        }`}
      >
        <div className="max-w-7xl mx-auto">
          {activePage === 'dashboard' && <DashboardOverview onNavigate={setActivePage} />}
          {activePage === 'sources' && <DataSources />}
          {activePage === 'preprocessing' && <DataPreprocessing />}
          {activePage === 'sentiment' && <SentimentStudio />}
          {activePage === 'behaviour' && <BehaviourExplorer />}
          {activePage === 'trends' && <TrendIntelligence />}
          {activePage === 'reports' && <ReportsCentre />}
          {activePage === 'recommendations' && <Recommendations />}
          {activePage === 'library' && <DatasetLibrary />}
          {activePage === 'settings' && <SettingsPage />}
          {activePage === 'profile' && <ProfilePage />}
        </div>
      </main>

      {/* Global Modals & Drawers */}
      <GlobalSearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={setActivePage}
      />

      <NotificationsDrawer
        isOpen={notifOpen}
        onClose={() => setNotifOpen(false)}
      />

      <UserTourModal
        isOpen={tourOpen}
        onClose={() => setTourOpen(false)}
        onNavigate={setActivePage}
      />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <LanguageProvider>
          <DataProvider>
            <AppContent />
          </DataProvider>
        </LanguageProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
