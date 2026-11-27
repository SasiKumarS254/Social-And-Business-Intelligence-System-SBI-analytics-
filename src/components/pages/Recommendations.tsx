import React, { useState } from 'react';
import { 
  Lightbulb, ArrowUpRight, CheckCircle2, AlertTriangle, 
  Sparkles, Target, DollarSign, Filter 
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { useData } from '../../context/DataContext';
import { generateStrategicRecommendations } from '../../utils/trendEngine';

export const Recommendations: React.FC = () => {
  const { t } = useLanguage();
  const { filteredRecords } = useData();

  const [filterCat, setFilterCat] = useState<'all' | 'Marketing' | 'Product' | 'Retention' | 'Content Strategy'>('all');
  const [filterPriority, setFilterPriority] = useState<'all' | 'High' | 'Medium' | 'Low'>('all');

  const recommendations = generateStrategicRecommendations(filteredRecords);

  const filtered = recommendations.filter(r => {
    if (filterCat !== 'all' && r.category !== filterCat) return false;
    if (filterPriority !== 'all' && r.priority !== filterPriority) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div>
          <span className="text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
            {t.module4}
          </span>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight mt-0.5">
            {t.recTitle}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {t.recSub}
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <select
            value={filterCat}
            onChange={(e) => setFilterCat(e.target.value as any)}
            className="px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
          >
            <option value="all">All Domains</option>
            <option value="Marketing">{t.recCategoryMarketing}</option>
            <option value="Product">{t.recCategoryProduct}</option>
            <option value="Retention">{t.recCategoryRetention}</option>
            <option value="Content Strategy">{t.recCategoryContent}</option>
          </select>

          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value as any)}
            className="px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
          >
            <option value="all">All Priorities</option>
            <option value="High">{t.priorityHigh}</option>
            <option value="Medium">{t.priorityMedium}</option>
            <option value="Low">{t.priorityLow}</option>
          </select>
        </div>
      </div>

      {/* Recommendations Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map(rec => (
          <div
            key={rec.id}
            className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                  rec.priority === 'High' ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300' :
                  rec.priority === 'Medium' ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300' :
                  'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}>
                  {rec.priority === 'High' ? t.priorityHigh : rec.priority === 'Medium' ? t.priorityMedium : t.priorityLow}
                </span>

                <span className="text-xs font-semibold text-slate-400">
                  {rec.category}
                </span>
              </div>

              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2 leading-snug">
                {rec.title}
              </h3>

              <p className="text-xs text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
                {rec.description}
              </p>

              {/* Underlying Evidence Box */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 mb-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                  {t.evidence}
                </span>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  {rec.underlyingEvidence}
                </p>
              </div>

              {/* Recommended Action */}
              <div className="p-3 rounded-xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200/80 dark:border-sky-800/60 mb-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300 block mb-0.5">
                  {t.actionSteps}
                </span>
                <p className="text-xs text-sky-900 dark:text-sky-200 font-medium">
                  {rec.recommendedAction}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-400">{t.estimatedImpact}:</span>
              <span className="font-black text-emerald-600 dark:text-emerald-400">
                {rec.estimatedImpact}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
