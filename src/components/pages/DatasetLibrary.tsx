import React from 'react';
import { 
  FolderArchive, Download, RefreshCw, FileText, 
  CheckCircle2, HardDrive, ShieldCheck 
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { useData } from '../../context/DataContext';

export const DatasetLibrary: React.FC = () => {
  const { t } = useLanguage();
  const { records, resetToBaseline, preprocessingStats } = useData();

  const datasets = [
    {
      title: "Master Customer Intelligence Corpus",
      type: "Primary Production",
      records: records.length,
      size: `${Math.round(records.length * 0.72)} KB`,
      format: "JSON & CSV",
      desc: "Full multi-channel telemetry dataset spanning ratings, reviews, clickstreams, and segments.",
      isPrimary: true
    },
    {
      title: "Cleaned Preprocessed NLP Corpus",
      type: "Sanitized Working Set",
      records: preprocessingStats.cleanRecords,
      size: `${Math.round(preprocessingStats.cleanRecords * 0.58)} KB`,
      format: "CSV",
      desc: "Deduplicated, regex-normalized strings ready for sentiment classification and TF-IDF scoring."
    },
    {
      title: "Clickstream & Web Telemetry Log",
      type: "Web Mining",
      records: records.length,
      size: `${Math.round(records.length * 0.44)} KB`,
      format: "JSON",
      desc: "Pageview depths, session durations, dwell times, and conversion paths."
    },
    {
      title: "Apriori Co-occurrence Transaction Matrix",
      type: "Association Mining",
      records: records.length,
      size: "88 KB",
      format: "CSV",
      desc: "Basket co-occurrence pairs for market basket analysis and cross-sell rules."
    }
  ];

  const handleDownload = (name: string) => {
    const jsonStr = JSON.stringify(records, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${name.toLowerCase().replace(/\s+/g, '_')}.json`;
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
            {t.libraryTitle}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {t.librarySub}
          </p>
        </div>

        <button
          onClick={resetToBaseline}
          className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>{t.resetDefaultData}</span>
        </button>
      </div>

      {/* Dataset Asset Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {datasets.map((d, i) => (
          <div 
            key={i}
            className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300">
                  {d.type}
                </span>
                <span className="text-xs font-mono text-slate-400">{d.format}</span>
              </div>

              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                {d.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                {d.desc}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div className="text-xs">
                <span className="font-bold text-slate-800 dark:text-slate-200">{d.records}</span> records • <span className="text-slate-400">{d.size}</span>
              </div>
              <button
                onClick={() => handleDownload(d.title)}
                className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 text-xs font-bold hover:bg-sky-100 transition-colors"
              >
                <Download className="w-3 h-3" />
                <span>Export</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
