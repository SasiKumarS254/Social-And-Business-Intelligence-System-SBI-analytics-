import React, { useState } from 'react';
import { 
  Settings, Moon, Sun, Globe, RefreshCw, 
  ShieldCheck, CheckCircle2, Sliders, Database 
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { useData } from '../../context/DataContext';
import { SupportedLanguage } from '../../types';

export const SettingsPage: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const { theme, setTheme } = useTheme();
  const { resetToBaseline, records } = useData();

  const [nlpThreshold, setNlpThreshold] = useState(0.75);
  const [showConfirm, setShowConfirm] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const languages: { code: SupportedLanguage; label: string }[] = [
    { code: 'en', label: 'English (US)' },
    { code: 'es', label: 'Español (ES)' },
    { code: 'fr', label: 'Français (FR)' },
    { code: 'de', label: 'Deutsch (DE)' },
    { code: 'hi', label: 'हिन्दी (Hindi)' },
    { code: 'zh', label: '中文 (Simplified)' }
  ];

  const handleSave = () => {
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
          {t.settingsTitle}
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          {t.settingsSub}
        </p>
      </div>

      {/* Preferences Section */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-6">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
          {t.generalPrefs}
        </h3>

        {/* Theme Selection */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
            {t.themeSelection}
          </label>
          <div className="grid grid-cols-2 gap-3 max-w-md">
            <button
              onClick={() => setTheme('light')}
              className={`p-3 rounded-xl border flex items-center space-x-2.5 text-xs font-bold transition-all ${
                theme === 'light'
                  ? 'border-sky-500 bg-sky-50 dark:bg-sky-950 text-sky-700 dark:text-sky-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Sun className="w-4 h-4 text-amber-500" />
              <span>{t.lightMode}</span>
            </button>

            <button
              onClick={() => setTheme('dark')}
              className={`p-3 rounded-xl border flex items-center space-x-2.5 text-xs font-bold transition-all ${
                theme === 'dark'
                  ? 'border-sky-500 bg-sky-50 dark:bg-sky-950 text-sky-700 dark:text-sky-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Moon className="w-4 h-4 text-sky-400" />
              <span>{t.darkMode}</span>
            </button>
          </div>
        </div>

        {/* Language Selection */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
            {t.languageSelect}
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-w-lg">
            {languages.map((l) => (
              <button
                key={l.code}
                onClick={() => setLanguage(l.code)}
                className={`p-2.5 rounded-xl border text-xs font-bold transition-all text-center ${
                  language === l.code
                    ? 'border-sky-500 bg-sky-50 dark:bg-sky-950 text-sky-700 dark:text-sky-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        {/* NLP Sensitivity Slider */}
        <div className="max-w-md">
          <div className="flex justify-between items-center mb-1">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              NLP Classification Confidence Threshold
            </label>
            <span className="text-xs font-mono font-bold text-sky-600">{nlpThreshold.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min={0.50}
            max={0.95}
            step={0.05}
            value={nlpThreshold}
            onChange={(e) => setNlpThreshold(Number(e.target.value))}
            className="w-full accent-sky-600 cursor-pointer"
          />
          <p className="text-[11px] text-slate-400 mt-1">
            Higher values enforce stricter confidence bounds for positive and negative sentiment assignment.
          </p>
        </div>

        {/* Save button */}
        <div className="pt-2 flex items-center space-x-3">
          <button
            onClick={handleSave}
            className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold transition-all shadow-md shadow-sky-600/20"
          >
            {t.saveChanges}
          </button>
          {savedNotice && (
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center space-x-1">
              <CheckCircle2 className="w-4 h-4" />
              <span>Configuration applied successfully!</span>
            </span>
          )}
        </div>
      </div>

      {/* Danger Zone / Reset Dataset */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-900/60 shadow-xs">
        <h3 className="text-sm font-bold text-rose-600 dark:text-rose-400 mb-1">
          Demonstration Baseline Data Reset
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
          Restore working memory to the clean 360-record demonstration baseline.
        </p>

        {!showConfirm ? (
          <button
            onClick={() => setShowConfirm(true)}
            className="px-4 py-2 rounded-xl bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-900 text-xs font-bold transition-colors"
          >
            {t.resetDefaultData}
          </button>
        ) : (
          <div className="space-y-3">
            <p className="text-xs text-rose-600 dark:text-rose-400 font-semibold">
              {t.resetConfirm}
            </p>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => {
                  resetToBaseline();
                  setShowConfirm(false);
                }}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold"
              >
                Confirm Reset
              </button>
              <button
                onClick={() => setShowConfirm(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
