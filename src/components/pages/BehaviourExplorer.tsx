import React, { useState } from 'react';
import { 
  Activity, Users, ShoppingCart, MousePointerClick, 
  ArrowRight, GitFork, Lightbulb, Compass, Filter, Search 
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts';
import { useLanguage } from '../../i18n/LanguageContext';
import { useData } from '../../context/DataContext';
import { computeCustomerClusters, computeAssociationRules, computeFunnelMetrics } from '../../utils/webMiningEngine';
import { CustomerSegmentType } from '../../types';

export const BehaviourExplorer: React.FC = () => {
  const { t } = useLanguage();
  const { filteredRecords } = useData();

  const [segmentFilter, setSegmentFilter] = useState<'all' | CustomerSegmentType>('all');
  const [sessionPage, setSessionPage] = useState(1);
  const [pageSize, setPageSize] = useState<number>(10);
  const [isEditingSize, setIsEditingSize] = useState(false);
  const [customSizeInput, setCustomSizeInput] = useState('10');

  // Web Mining Calculations
  const totalSessions = filteredRecords.length;
  const totalPageViews = filteredRecords.reduce((acc, r) => acc + r.pageViews, 0);
  const bouncedSessions = filteredRecords.filter(r => r.bounced).length;
  const bounceRate = totalSessions > 0 ? ((bouncedSessions / totalSessions) * 100).toFixed(1) : '0';
  const avgDuration = totalSessions > 0 ? Math.round(filteredRecords.reduce((acc, r) => acc + r.sessionDurationSec, 0) / totalSessions) : 0;
  const convertedSessions = filteredRecords.filter(r => r.converted).length;
  const conversionRate = totalSessions > 0 ? ((convertedSessions / totalSessions) * 100).toFixed(1) : '0';

  // Customer Journey Funnel (Dynamic Drop-off Analysis)
  const funnelStages = computeFunnelMetrics(filteredRecords);

  // Customer Segmentation (K-Means)
  const clusterSummaries = computeCustomerClusters(filteredRecords);

  // Association Rule Mining (Apriori)
  const associationRules = computeAssociationRules(filteredRecords);

  // Filtered Sessions
  const matchedSessions = filteredRecords.filter(r => {
    if (segmentFilter !== 'all' && r.customerSegment !== segmentFilter) return false;
    return true;
  });

  const totalPages = Math.ceil(matchedSessions.length / pageSize) || 1;
  const currentSessions = matchedSessions.slice((sessionPage - 1) * pageSize, sessionPage * pageSize);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <span className="text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
          {t.module3}
        </span>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight mt-0.5">
          {t.behaviourTitle}
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          {t.behaviourSub}
        </p>
      </div>

      {/* Web Mining KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{t.totalSessions}</span>
          <div className="text-xl font-black text-slate-900 dark:text-white mt-1">
            {totalSessions.toLocaleString()}
          </div>
          <span className="text-[10px] text-sky-500 font-semibold">Tracked Omnichannel</span>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{t.pageViews}</span>
          <div className="text-xl font-black text-slate-900 dark:text-white mt-1">
            {totalPageViews.toLocaleString()}
          </div>
          <span className="text-[10px] text-slate-400 font-semibold">{(totalPageViews / (totalSessions || 1)).toFixed(1)} / Session</span>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{t.bounceRate}</span>
          <div className="text-xl font-black text-rose-500 mt-1">
            {bounceRate}%
          </div>
          <span className="text-[10px] text-rose-500 font-semibold">Global Exit Point</span>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{t.avgDuration}</span>
          <div className="text-xl font-black text-indigo-600 dark:text-indigo-400 mt-1">
            {Math.floor(avgDuration / 60)}m {avgDuration % 60}s
          </div>
          <span className="text-[10px] text-indigo-500 font-semibold">Dwell Telemetry</span>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{t.conversionRate}</span>
          <div className="text-xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
            {conversionRate}%
          </div>
          <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">{convertedSessions} Converted Orders</span>
        </div>
      </div>

      {/* Customer Journey Funnel */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
          {t.funnelTitle}
        </h3>
        <p className="text-xs text-slate-400 mb-6">
          Sequential drop-off analysis across customer journey milestones
        </p>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {funnelStages.map((stg) => {
            const isFinal = stg.stage === 5;
            return (
              <div 
                key={stg.stage}
                className={`p-4 rounded-xl border flex flex-col justify-between ${
                  isFinal 
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800/60' 
                    : 'bg-sky-50 dark:bg-sky-950/40 border-sky-200 dark:border-sky-800/60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-bold uppercase ${
                    isFinal ? 'text-emerald-700 dark:text-emerald-300' : 'text-sky-700 dark:text-sky-300'
                  }`}>
                    {stg.stage}. {stg.name}
                  </span>
                  {stg.stage > 1 && (
                    <span className="text-[10px] font-semibold text-rose-500">
                      -{stg.dropRate}%
                    </span>
                  )}
                </div>
                <div className={`text-lg font-black my-1 ${
                  isFinal ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-900 dark:text-white'
                }`}>
                  {stg.rate}%
                </div>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                  {stg.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Customer Segmentation: K-Means RFM Clusters */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
          {t.clusterTitle}
        </h3>
        <p className="text-xs text-slate-400 mb-6">
          Algorithmic segmentation of customer behaviour into commercial actionable cohorts
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {clusterSummaries.map((c, idx) => (
            <div 
              key={idx}
              className="p-5 rounded-2xl border border-slate-200/70 dark:border-slate-700/60 bg-slate-50/60 dark:bg-slate-800/40 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: c.color }} />
                  <h4 className="text-xs font-black text-slate-900 dark:text-white">{c.name}</h4>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                  {c.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200/60 dark:border-slate-700/60 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Cohort Size:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{c.userCount} users</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Avg Page Views:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{c.avgPageViews}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Avg Basket Value:</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">${c.avgCartValue}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Conversion Rate:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{c.conversionRate}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Association Rule Mining (Apriori Algorithm) */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="flex items-center space-x-2 mb-1">
          <GitFork className="w-4 h-4 text-sky-500" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            {t.associationTitle}
          </h3>
        </div>
        <p className="text-xs text-slate-400 mb-6">
          Apriori co-occurrence rules identifying products frequently explored or purchased together
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold uppercase text-slate-400">
                <th className="py-3 px-3">{t.antecedent}</th>
                <th className="py-3 px-3">{t.consequent}</th>
                <th className="py-3 px-3">{t.support}</th>
                <th className="py-3 px-3">{t.confidence}</th>
                <th className="py-3 px-3">{t.lift}</th>
                <th className="py-3 px-3">{t.ruleExplanation}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {associationRules.map((rule, idx) => (
                <tr key={idx} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40">
                  <td className="py-3 px-3 font-semibold text-slate-800 dark:text-slate-200">{rule.antecedent}</td>
                  <td className="py-3 px-3 font-semibold text-sky-600 dark:text-sky-400">{rule.consequent}</td>
                  <td className="py-3 px-3 font-mono">{rule.support}%</td>
                  <td className="py-3 px-3 font-mono font-bold">{rule.confidence}%</td>
                  <td className="py-3 px-3">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300">
                      {rule.lift}x Lift
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-500 dark:text-slate-400 max-w-sm">{rule.explanation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Session Explorer */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            {t.sessionExplorer}
          </h3>

          <div className="flex items-center space-x-2">
            <select
              value={segmentFilter}
              onChange={(e) => setSegmentFilter(e.target.value as any)}
              className="px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
            >
              <option value="all">All Customer Segments</option>
              <option value="High-Value Loyalists">High-Value Loyalists</option>
              <option value="At-Risk Casuals">At-Risk Casuals</option>
              <option value="Price-Sensitive Explorers">Price-Sensitive Explorers</option>
              <option value="New Prospects">New Prospects</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold uppercase text-slate-400">
                <th className="py-3 px-3">Session ID</th>
                <th className="py-3 px-3">Customer</th>
                <th className="py-3 px-3">Segment</th>
                <th className="py-3 px-3">Navigation Path</th>
                <th className="py-3 px-3">Duration</th>
                <th className="py-3 px-3">Converted</th>
                <th className="py-3 px-3">Cart Value</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {currentSessions.map(r => (
                <tr key={r.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40">
                  <td className="py-3 px-3 font-mono font-bold text-slate-500">{r.id}</td>
                  <td className="py-3 px-3 font-semibold text-slate-800 dark:text-slate-200">{r.customerName}</td>
                  <td className="py-3 px-3">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      {r.customerSegment}
                    </span>
                  </td>
                  <td className="py-3 px-3 font-mono text-[11px] text-slate-500 dark:text-slate-400 max-w-xs truncate">
                    {r.pagePath}
                  </td>
                  <td className="py-3 px-3 font-mono">{Math.floor(r.sessionDurationSec / 60)}m {r.sessionDurationSec % 60}s</td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      r.converted ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                    }`}>
                      {r.converted ? 'Converted' : 'Abandoned'}
                    </span>
                  </td>
                  <td className="py-3 px-3 font-mono font-bold text-emerald-600 dark:text-emerald-400">
                    {r.cartValue > 0 ? `$${r.cartValue.toFixed(2)}` : '$0.00'}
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
              Showing {matchedSessions.length === 0 ? 0 : (sessionPage - 1) * pageSize + 1} - {Math.min(sessionPage * pageSize, matchedSessions.length)} of {matchedSessions.length} sessions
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
                    setPageSize(matchedSessions.length || 360);
                    setSessionPage(1);
                    setCustomSizeInput(String(matchedSessions.length || 360));
                  } else {
                    const num = Number(val);
                    setPageSize(num);
                    setCustomSizeInput(String(num));
                    setSessionPage(1);
                    setIsEditingSize(false);
                  }
                }}
                className="px-2.5 py-1 text-xs rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-bold focus:outline-none focus:ring-1 focus:ring-sky-500 cursor-pointer"
              >
                <option value={10}>10 rows (Default)</option>
                <option value={15}>15 rows</option>
                <option value={20}>20 rows</option>
                <option value={30}>30 rows</option>
                <option value={50}>50 rows</option>
                <option value={100}>100 rows</option>
                <option value="all">All ({matchedSessions.length})</option>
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
                        const parsed = Math.max(1, Math.min(500, parseInt(customSizeInput) || 10));
                        setPageSize(parsed);
                        setSessionPage(1);
                        setIsEditingSize(false);
                      }
                    }}
                    placeholder="e.g. 25"
                    className="w-16 px-2 py-0.5 text-xs rounded-lg bg-white dark:bg-slate-900 border border-sky-500 text-slate-900 dark:text-white font-bold text-center focus:outline-none"
                    autoFocus
                  />
                  <button
                    onClick={() => {
                      const parsed = Math.max(1, Math.min(500, parseInt(customSizeInput) || 10));
                      setPageSize(parsed);
                      setSessionPage(1);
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
              onClick={() => setSessionPage(p => Math.max(1, p - 1))}
              disabled={sessionPage === 1}
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 transition-colors font-medium cursor-pointer"
            >
              {t.previous}
            </button>
            <span className="font-semibold text-slate-700 dark:text-slate-200 px-1">
              Page {sessionPage} of {totalPages}
            </span>
            <button
              onClick={() => setSessionPage(p => Math.min(totalPages, p + 1))}
              disabled={sessionPage === totalPages}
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
