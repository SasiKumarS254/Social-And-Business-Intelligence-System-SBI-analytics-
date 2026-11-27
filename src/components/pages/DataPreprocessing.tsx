import React, { useState } from 'react';
import { 
  Sliders, Sparkles, CheckCircle2, AlertTriangle, Download, 
  Trash2, Search, Filter, ShieldCheck, ArrowRight, RefreshCw 
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { useData } from '../../context/DataContext';

export const DataPreprocessing: React.FC = () => {
  const { t } = useLanguage();
  const { records, preprocessingStats, isCleaning, executeFullCleansingPipeline } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'clean' | 'needs_cleaning' | 'duplicate'>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState<number>(12);
  const [isEditingSize, setIsEditingSize] = useState(false);
  const [customSizeInput, setCustomSizeInput] = useState('12');

  const filtered = records.filter(r => {
    if (statusFilter !== 'all' && r.status !== statusFilter) return false;
    if (searchTerm.trim().length > 0) {
      const q = searchTerm.toLowerCase();
      return r.text.toLowerCase().includes(q) || r.product.toLowerCase().includes(q);
    }
    return true;
  });

  const totalPages = Math.ceil(filtered.length / pageSize) || 1;
  const currentRecords = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleExportCleaned = () => {
    const cleanOnly = records.filter(r => r.status === 'clean');
    const headers = "id,customerId,product,category,cleanText,rating,sentiment,polarityScore,status\n";
    const rows = cleanOnly.map(r => 
      `"${r.id}","${r.customerId}","${r.product}","${r.category}","${(r.cleanText || r.text).replace(/"/g, '""')}",${r.rating},"${r.sentiment}",${r.polarityScore},"${r.status}"`
    ).join("\n");

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sbi_clean_dataset_${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div>
          <span className="text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
            {t.module1}
          </span>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight mt-0.5">
            {t.prepTitle}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {t.prepSub}
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleExportCleaned}
            className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t.exportData}</span>
          </button>
          <button
            onClick={executeFullCleansingPipeline}
            disabled={isCleaning}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold transition-all shadow-md shadow-teal-600/20"
          >
            <Sparkles className={`w-3.5 h-3.5 ${isCleaning ? 'animate-spin' : ''}`} />
            <span>{isCleaning ? t.cleaningInProgress : t.cleanAllButton}</span>
          </button>
        </div>
      </div>

      {/* Before & After Audit Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{t.rawRecords}</span>
          <div className="text-xl font-black text-slate-900 dark:text-white mt-1">
            {preprocessingStats.totalRecords}
          </div>
          <span className="text-[10px] text-slate-400">Captured Payloads</span>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{t.cleanRecords}</span>
          <div className="text-xl font-black text-teal-600 dark:text-teal-400 mt-1">
            {preprocessingStats.cleanRecords}
          </div>
          <span className="text-[10px] text-teal-600 dark:text-teal-400 font-semibold">100% Validated</span>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{t.duplicatesRemoved}</span>
          <div className="text-xl font-black text-rose-500 mt-1">
            {preprocessingStats.duplicatesRemoved}
          </div>
          <span className="text-[10px] text-slate-400">Pruned Exact Hashes</span>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{t.missingHandled}</span>
          <div className="text-xl font-black text-indigo-600 dark:text-indigo-400 mt-1">
            {preprocessingStats.missingValuesHandled}
          </div>
          <span className="text-[10px] text-slate-400">Mean / Mode Imputed</span>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{t.normalizedText}</span>
          <div className="text-xl font-black text-sky-600 dark:text-sky-400 mt-1">
            {preprocessingStats.textNormalizedCount}
          </div>
          <span className="text-[10px] text-slate-400">Whitespace & Regex</span>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{t.retentionRate}</span>
          <div className="text-xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
            {preprocessingStats.retentionRate}%
          </div>
          <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">Integrity Verified</span>
        </div>
      </div>

      {/* Dataset Inspection Table */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        {/* Table Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div className="flex items-center space-x-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              {t.previewDataset}
            </h3>
            <span className="text-xs text-slate-400">({filtered.length} records matching)</span>
          </div>

          <div className="flex items-center space-x-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search raw / clean text..."
                className="pl-8 pr-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-200 focus:outline-none"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
            >
              <option value="all">All Quality States</option>
              <option value="clean">Clean Only</option>
              <option value="needs_cleaning">Needs Cleaning</option>
              <option value="duplicate">Duplicates</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold uppercase text-slate-400">
                <th className="py-3 px-3">{t.colId}</th>
                <th className="py-3 px-3">{t.colProduct}</th>
                <th className="py-3 px-3">Raw Input Text</th>
                <th className="py-3 px-3">Normalized Preprocessed Text</th>
                <th className="py-3 px-3">{t.colStatus}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {currentRecords.map(r => (
                <tr key={r.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 px-3 font-mono font-bold text-slate-500">{r.id}</td>
                  <td className="py-3 px-3 font-semibold text-slate-800 dark:text-slate-200 truncate max-w-[150px]">{r.product}</td>
                  <td className="py-3 px-3 font-mono text-[11px] text-slate-500 dark:text-slate-400 max-w-xs truncate">
                    {r.text}
                  </td>
                  <td className="py-3 px-3 font-mono text-[11px] text-sky-700 dark:text-sky-300 max-w-xs truncate font-medium">
                    {r.cleanText || r.text}
                  </td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      r.status === 'clean'
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : r.status === 'duplicate'
                        ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                        : 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                    }`}>
                      {r.status === 'clean' ? t.cleanStatus : r.status === 'duplicate' ? 'Duplicate' : t.dirtyStatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination & Rows-Per-Page Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex flex-wrap items-center gap-3">
            <span>
              {t.showingRecords} {filtered.length === 0 ? 0 : (currentPage - 1) * pageSize + 1} - {Math.min(currentPage * pageSize, filtered.length)} of {filtered.length}
            </span>

            {/* Rows Per Page Selector & Custom Edit */}
            <div className="flex items-center space-x-2 pl-3 border-l border-slate-200 dark:border-slate-800">
              <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">Show per page:</span>
              
              <select
                value={[10, 15, 20, 30, 50, 100].includes(pageSize) ? pageSize : 'custom'}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val === 'custom') {
                    setIsEditingSize(true);
                  } else if (val === 'all') {
                    setPageSize(filtered.length || 360);
                    setCurrentPage(1);
                    setCustomSizeInput(String(filtered.length || 360));
                  } else {
                    const num = Number(val);
                    setPageSize(num);
                    setCustomSizeInput(String(num));
                    setCurrentPage(1);
                    setIsEditingSize(false);
                  }
                }}
                className="px-2.5 py-1 text-xs rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-bold focus:outline-none focus:ring-1 focus:ring-sky-500 cursor-pointer"
              >
                <option value={10}>10 rows</option>
                <option value={12}>12 rows (Default)</option>
                <option value={15}>15 rows</option>
                <option value={20}>20 rows</option>
                <option value={30}>30 rows</option>
                <option value={50}>50 rows</option>
                <option value={100}>100 rows</option>
                <option value="all">All ({filtered.length})</option>
                <option value="custom">Custom...</option>
              </select>

              {/* Custom Number Input */}
              {isEditingSize ? (
                <div className="flex items-center space-x-1 animate-in fade-in duration-100">
                  <input
                    type="number"
                    min={1}
                    max={500}
                    value={customSizeInput}
                    onChange={(e) => setCustomSizeInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        const parsed = Math.max(1, Math.min(500, parseInt(customSizeInput) || 12));
                        setPageSize(parsed);
                        setCurrentPage(1);
                        setIsEditingSize(false);
                      }
                    }}
                    placeholder="e.g. 25"
                    className="w-16 px-2 py-0.5 text-xs rounded-lg bg-white dark:bg-slate-900 border border-sky-500 text-slate-900 dark:text-white font-bold text-center focus:outline-none"
                    autoFocus
                  />
                  <button
                    onClick={() => {
                      const parsed = Math.max(1, Math.min(500, parseInt(customSizeInput) || 12));
                      setPageSize(parsed);
                      setCurrentPage(1);
                      setIsEditingSize(false);
                    }}
                    className="px-2 py-0.5 text-[11px] font-bold rounded-md bg-sky-600 text-white hover:bg-sky-500 cursor-pointer"
                  >
                    Apply
                  </button>
                  <button
                    onClick={() => setIsEditingSize(false)}
                    className="text-[11px] text-slate-400 hover:text-slate-600 cursor-pointer px-1"
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsEditingSize(true)}
                  className="text-[11px] text-sky-600 dark:text-sky-400 hover:underline font-semibold cursor-pointer"
                  title="Click to enter exact row count"
                >
                  Edit exact
                </button>
              )}
            </div>
          </div>

          {/* Page Navigation */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 transition-colors font-medium cursor-pointer"
            >
              {t.previous}
            </button>
            <span className="font-semibold text-slate-700 dark:text-slate-200 px-1">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 transition-colors font-medium cursor-pointer"
            >
              {t.next}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
