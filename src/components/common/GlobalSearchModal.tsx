import React, { useState } from 'react';
import { Search, X, MessageSquare, TrendingUp, Package, ArrowRight, CornerDownLeft } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { useData } from '../../context/DataContext';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: any) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({ 
  isOpen, 
  onClose,
  onNavigate 
}) => {
  const { t } = useLanguage();
  const { records, setFilters } = useData();
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const filteredProducts = Array.from(new Set(records.map(r => r.product)))
    .filter(p => p.toLowerCase().includes(query.toLowerCase()))
    .slice(0, 4);

  const matchedRecords = records
    .filter(r => (r.cleanText || r.text).toLowerCase().includes(query.toLowerCase()))
    .slice(0, 5);

  const handleSelectProduct = (prod: string) => {
    setFilters(f => ({ ...f, searchQuery: prod }));
    onNavigate('sentiment');
    onClose();
  };

  const handleSelectRecord = (recText: string) => {
    setFilters(f => ({ ...f, searchQuery: recText.slice(0, 20) }));
    onNavigate('sentiment');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-slate-950/50 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        {/* Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-200 dark:border-slate-800">
          <Search className="w-5 h-5 text-sky-500 mr-3 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            autoFocus
            className="w-full bg-transparent text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none"
          />
          <button 
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results Area */}
        <div className="max-h-96 overflow-y-auto p-4 space-y-4">
          {query.trim().length === 0 ? (
            <div className="text-center py-8">
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                Type product names, customer comments, or trend topics to search instantly.
              </p>
              <div className="flex items-center justify-center space-x-2 mt-4 text-xs text-slate-400">
                <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 font-mono">Headphones</span>
                <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 font-mono">Battery</span>
                <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 font-mono">Automation</span>
              </div>
            </div>
          ) : (
            <>
              {/* Matched Products */}
              {filteredProducts.length > 0 && (
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Products & Entities
                  </h4>
                  <div className="space-y-1">
                    {filteredProducts.map(p => (
                      <div
                        key={p}
                        onClick={() => handleSelectProduct(p)}
                        className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/80 cursor-pointer transition-colors"
                      >
                        <div className="flex items-center space-x-2.5">
                          <Package className="w-4 h-4 text-sky-500" />
                          <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">{p}</span>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Matched Customer Feedback */}
              {matchedRecords.length > 0 && (
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Customer Comments & Feedback
                  </h4>
                  <div className="space-y-2">
                    {matchedRecords.map(r => (
                      <div
                        key={r.id}
                        onClick={() => handleSelectRecord(r.cleanText || r.text)}
                        className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition-colors border border-slate-200/60 dark:border-slate-700/60"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-semibold text-sky-600 dark:text-sky-400">{r.product}</span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            r.sentiment === 'Positive' 
                              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300' 
                              : r.sentiment === 'Negative'
                              ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                              : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                          }`}>
                            {r.sentiment}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                          "{r.cleanText || r.text}"
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-800/60 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <span>Search across 360+ verified records</span>
          <div className="flex items-center space-x-1">
            <span>Press</span>
            <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 font-mono text-[10px]">ESC</kbd>
            <span>to exit</span>
          </div>
        </div>
      </div>
    </div>
  );
};
