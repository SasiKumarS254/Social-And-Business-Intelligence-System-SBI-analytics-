import React, { useState } from 'react';
import { 
  Search, Bell, Moon, Sun, Globe, RotateCcw, 
  HelpCircle, Sparkles, Filter, ChevronDown, Check, User,
  LogOut, Settings, ShieldCheck, KeyRound
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { SupportedLanguage } from '../../types';

interface HeaderProps {
  onOpenSearch: () => void;
  onOpenNotifications: () => void;
  onOpenTour: () => void;
  onNavigate?: (page: any) => void;
  collapsed: boolean;
}

export const Header: React.FC<HeaderProps> = ({ 
  onOpenSearch, 
  onOpenNotifications, 
  onOpenTour,
  onNavigate,
  collapsed 
}) => {
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const { filters, setFilters, resetFilters, unreadNotificationCount, isCleaning, executeFullCleansingPipeline } = useData();
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const languages: { code: SupportedLanguage; label: string; flag: string }[] = [
    { code: 'en', label: 'English (US)', flag: '🇺🇸' },
    { code: 'es', label: 'Español (ES)', flag: '🇪🇸' },
    { code: 'fr', label: 'Français (FR)', flag: '🇫🇷' },
    { code: 'de', label: 'Deutsch (DE)', flag: '🇩🇪' },
    { code: 'hi', label: 'हिन्दी (Hindi)', flag: '🇮🇳' },
    { code: 'zh', label: '中文 (Simplified)', flag: '🇨🇳' }
  ];

  return (
    <header 
      className={`fixed top-0 right-0 z-20 h-16 transition-all duration-300 border-b bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-slate-200 dark:border-slate-800 flex items-center justify-between px-6 ${
        collapsed ? 'left-20' : 'left-68'
      }`}
    >
      {/* Left: Global Search Bar */}
      <div className="flex items-center space-x-4 flex-1 max-w-xl">
        <button
          onClick={onOpenSearch}
          className="w-full flex items-center justify-between px-3.5 py-2 rounded-xl bg-slate-100/90 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/60 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-sm transition-all shadow-xs"
        >
          <div className="flex items-center space-x-2.5">
            <Search className="w-4 h-4 text-sky-500" />
            <span className="truncate">{filters.searchQuery ? `"${filters.searchQuery}"` : t.searchPlaceholder}</span>
          </div>
          <kbd className="hidden sm:inline-block px-2 py-0.5 text-[11px] font-semibold text-slate-400 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md">
            Ctrl + K
          </kbd>
        </button>

        {filters.searchQuery && (
          <button 
            onClick={() => setFilters(f => ({ ...f, searchQuery: '' }))}
            className="text-xs text-sky-600 dark:text-sky-400 font-medium hover:underline shrink-0"
          >
            Clear Search
          </button>
        )}
      </div>

      {/* Right: Controls & Actions */}
      <div className="flex items-center space-x-3 ml-4">
        {/* Date Window Filter */}
        <div className="hidden lg:flex items-center">
          <select
            value={filters.dateRange}
            onChange={(e) => setFilters(f => ({ ...f, dateRange: e.target.value as any }))}
            className="px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer"
          >
            <option value="all">{t.allTime}</option>
            <option value="7d">{t.last7Days}</option>
            <option value="30d">{t.last30Days}</option>
            <option value="90d">{t.last90Days}</option>
          </select>
        </div>

        {/* Quick Preprocessing Pipeline Trigger */}
        <button
          onClick={executeFullCleansingPipeline}
          disabled={isCleaning}
          className="hidden md:flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800/60 hover:bg-teal-100 transition-colors shadow-xs"
          title="Run complete data sanitization & deduplication"
        >
          <Sparkles className={`w-3.5 h-3.5 text-teal-600 dark:text-teal-400 ${isCleaning ? 'animate-spin' : ''}`} />
          <span>{isCleaning ? t.cleaningInProgress : t.cleanPipelineTitle}</span>
        </button>

        {/* Language Selector Dropdown */}
        <div className="relative">
          <button
            onClick={() => setLangDropdownOpen(!langDropdownOpen)}
            className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-xs font-semibold border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
            title={t.languageSelect}
          >
            <Globe className="w-4 h-4 text-sky-500" />
            <span className="uppercase">{language}</span>
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </button>

          {langDropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 py-1 z-50 animate-in fade-in zoom-in-95 duration-100">
              <div className="px-3 py-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 dark:border-slate-700">
                {t.languageSelect}
              </div>
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => {
                    setLanguage(l.code);
                    setLangDropdownOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 text-xs text-left transition-colors ${
                    language === l.code
                      ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-300 font-semibold'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700/60'
                  }`}
                >
                  <span className="flex items-center space-x-2">
                    <span>{l.flag}</span>
                    <span>{l.label}</span>
                  </span>
                  {language === l.code && <Check className="w-3.5 h-3.5 text-sky-600" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          title={theme === 'dark' ? t.lightMode : t.darkMode}
        >
          {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
        </button>

        {/* Guided Tour Trigger Button */}
        <button
          onClick={onOpenTour}
          className="p-2 rounded-lg text-slate-500 hover:text-sky-600 dark:text-slate-400 dark:hover:text-sky-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          title={t.tourButton}
        >
          <HelpCircle className="w-4 h-4" />
        </button>

        {/* Notifications Trigger */}
        <button
          onClick={onOpenNotifications}
          className="relative p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          title={t.notifications}
        >
          <Bell className="w-4 h-4" />
          {unreadNotificationCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900 animate-pulse" />
          )}
        </button>

        {/* User Profile Pill & Dropdown */}
        <div className="relative pl-2 border-l border-slate-200 dark:border-slate-800">
          <button
            onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
            className="flex items-center space-x-2 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer text-left focus:outline-none"
            title="Account Profile & Settings"
          >
            <div className={`w-8 h-8 rounded-full bg-gradient-to-tr ${user.avatarColor} flex items-center justify-center text-white text-xs font-bold shadow-xs shrink-0 ring-2 ring-white/20`}>
              {user.avatarInitials}
            </div>
            <div className="hidden xl:flex flex-col text-left">
              <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-tight">
                {user.name}
              </span>
              <span className="text-[10px] text-slate-400 dark:text-slate-500">
                {user.role}
              </span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
          </button>

          {profileDropdownOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 py-2 z-50 animate-in fade-in zoom-in-95 duration-100">
              {/* Dropdown Header */}
              <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center space-x-3 mb-1">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${user.avatarColor} flex items-center justify-center text-white text-sm font-bold shadow-xs shrink-0`}>
                    {user.avatarInitials}
                  </div>
                  <div className="truncate">
                    <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                      {user.name}
                    </p>
                    <p className="text-[10px] text-slate-400 truncate">
                      {user.email}
                    </p>
                  </div>
                </div>
                <div className="mt-2 flex items-center space-x-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                    Session Active
                  </span>
                </div>
              </div>

              {/* Menu items */}
              <div className="py-1">
                <button
                  onClick={() => {
                    setProfileDropdownOpen(false);
                    onNavigate?.('profile');
                  }}
                  className="w-full flex items-center space-x-2.5 px-4 py-2.5 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors text-left"
                >
                  <User className="w-4 h-4 text-sky-500" />
                  <div className="flex-1">
                    <span className="font-semibold block">My Profile</span>
                    <span className="text-[10px] text-slate-400">Credentials, bio & security</span>
                  </div>
                </button>

                <button
                  onClick={() => {
                    setProfileDropdownOpen(false);
                    onNavigate?.('settings');
                  }}
                  className="w-full flex items-center space-x-2.5 px-4 py-2.5 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors text-left"
                >
                  <Settings className="w-4 h-4 text-teal-500" />
                  <div className="flex-1">
                    <span className="font-semibold block">Platform Settings</span>
                    <span className="text-[10px] text-slate-400">Algorithm thresholds & feeds</span>
                  </div>
                </button>
              </div>

              {/* Sign out */}
              <div className="pt-1 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => {
                    setProfileDropdownOpen(false);
                    logout();
                  }}
                  className="w-full flex items-center space-x-2.5 px-4 py-2.5 text-xs text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors text-left font-semibold"
                >
                  <LogOut className="w-4 h-4 text-rose-500" />
                  <span>Sign Out / Switch Account</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
