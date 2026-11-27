import React from 'react';
import { 
  LayoutDashboard, Database, Sliders, MessageSquareText, Activity, 
  TrendingUp, FileBarChart2, Lightbulb, FolderArchive, Settings, 
  ChevronLeft, ChevronRight, ShieldCheck, Sparkles, Award, User 
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';

export type NavPage = 
  | 'dashboard' 
  | 'sources' 
  | 'preprocessing' 
  | 'sentiment' 
  | 'behaviour' 
  | 'trends' 
  | 'recommendations' 
  | 'reports' 
  | 'library' 
  | 'settings'
  | 'profile';

interface SidebarProps {
  activePage: NavPage;
  setActivePage: (page: NavPage) => void;
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  activePage, 
  setActivePage, 
  collapsed, 
  setCollapsed 
}) => {
  const { t } = useLanguage();
  const { dataQualityScore } = useData();
  const { user } = useAuth();

  const navGroups = [
    {
      label: 'EXECUTIVE INTELLIGENCE',
      items: [
        { id: 'dashboard' as NavPage, label: t.navDashboard, icon: LayoutDashboard, badge: null }
      ]
    },
    {
      label: 'DATA MANAGEMENT',
      items: [
        { id: 'sources' as NavPage, label: t.navDataSources, icon: Database, badge: 'ETL' },
        { id: 'preprocessing' as NavPage, label: t.navPreprocessing, icon: Sliders, badge: null },
        { id: 'library' as NavPage, label: t.navDatasetLibrary, icon: FolderArchive, badge: null }
      ]
    },
    {
      label: 'ANALYTICAL WORKSPACES',
      items: [
        { id: 'sentiment' as NavPage, label: t.navSentiment, icon: MessageSquareText, badge: 'NLP' },
        { id: 'behaviour' as NavPage, label: t.navBehaviour, icon: Activity, badge: 'Mining' }
      ]
    },
    {
      label: 'STRATEGY & ACTIONS',
      items: [
        { id: 'trends' as NavPage, label: t.navTrends, icon: TrendingUp, badge: 'AI' },
        { id: 'recommendations' as NavPage, label: t.navRecommendations, icon: Lightbulb, badge: 'ROI' },
        { id: 'reports' as NavPage, label: t.navReports, icon: FileBarChart2, badge: null }
      ]
    },
    {
      label: 'ACCOUNT & SYSTEM',
      items: [
        { id: 'profile' as NavPage, label: 'User Profile & Access', icon: User, badge: 'Active' },
        { id: 'settings' as NavPage, label: t.navSettings, icon: Settings, badge: null }
      ]
    }
  ];

  return (
    <aside 
      className={`fixed left-0 top-0 bottom-0 z-30 flex flex-col transition-all duration-300 border-r ${
        collapsed ? 'w-20' : 'w-68'
      } bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm`}
    >
      {/* Brand Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center space-x-3 overflow-hidden cursor-pointer" onClick={() => setActivePage('dashboard')}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-600 via-sky-500 to-teal-400 flex items-center justify-center text-white font-bold shadow-md shadow-sky-500/20 shrink-0">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          {!collapsed && (
            <div className="flex flex-col truncate">
              <span className="font-extrabold text-base tracking-tight text-slate-900 dark:text-white leading-none">
                {t.brandName}
              </span>
              <span className="text-[11px] font-semibold text-sky-600 dark:text-sky-400 tracking-wide mt-1 uppercase">
                Enterprise Suite
              </span>
            </div>
          )}
        </div>

        <button 
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation List */}
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-6 scrollbar-thin">
        {navGroups.map((group, gIdx) => (
          <div key={gIdx} className="space-y-1">
            {!collapsed && (
              <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                {group.label}
              </p>
            )}
            {group.items.map(item => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActivePage(item.id)}
                  title={collapsed ? item.label : undefined}
                  className={`w-full flex items-center ${
                    collapsed ? 'justify-center px-0' : 'justify-between px-3'
                  } py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 font-semibold shadow-xs border border-sky-200/60 dark:border-sky-800/60'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100/70 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <div className="flex items-center space-x-3 truncate">
                    <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-sky-600 dark:text-sky-400' : 'text-slate-400 dark:text-slate-500'}`} />
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </div>
                  {!collapsed && item.badge && (
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                      isActive 
                        ? 'bg-sky-600 text-white' 
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Data Health Status Indicator Card */}
      {!collapsed ? (
        <div className="p-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
          {/* User Profile Card button */}
          <button
            onClick={() => setActivePage('profile')}
            className={`w-full flex items-center space-x-2.5 p-2 rounded-xl transition-all text-left ${
              activePage === 'profile'
                ? 'bg-sky-50 dark:bg-sky-950/60 border border-sky-300 dark:border-sky-800 text-sky-700 dark:text-sky-300'
                : 'hover:bg-slate-100 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-300'
            }`}
            title="Open Profile Page"
          >
            <div className={`w-8 h-8 rounded-lg bg-gradient-to-tr ${user.avatarColor} flex items-center justify-center text-white text-xs font-bold shrink-0 shadow-xs`}>
              {user.avatarInitials}
            </div>
            <div className="flex-1 truncate">
              <p className="text-xs font-bold truncate leading-tight">
                {user.name}
              </p>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 truncate mt-0.5">
                {user.role}
              </p>
            </div>
          </button>

          <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 flex items-center space-x-1">
                <ShieldCheck className="w-3.5 h-3.5 text-teal-500" />
                <span>{t.dataQualityHealth}</span>
              </span>
              <span className="text-[11px] font-bold text-teal-600 dark:text-teal-400">
                {dataQualityScore}%
              </span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-gradient-to-r from-teal-500 to-sky-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${dataQualityScore}%` }}
              />
            </div>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1.5">
              {t.healthExcellent}
            </p>
          </div>
        </div>
      ) : (
        <div className="p-2 border-t border-slate-200 dark:border-slate-800 flex flex-col items-center space-y-2">
          <button
            onClick={() => setActivePage('profile')}
            className={`w-9 h-9 rounded-xl bg-gradient-to-tr ${user.avatarColor} flex items-center justify-center text-white text-xs font-bold shadow-xs`}
            title={`Signed in as ${user.name}`}
          >
            {user.avatarInitials}
          </button>
          <div className="w-2.5 h-2.5 rounded-full bg-teal-500 ring-4 ring-teal-500/20" title={`Data Health: ${dataQualityScore}%`} />
        </div>
      )}
    </aside>
  );
};
