import React from 'react';
import { 
  TrendingUp, Sparkles, ArrowUpRight, BarChart3, 
  ShieldCheck, AlertCircle, Compass, Zap 
} from 'lucide-react';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, 
  Tooltip, Legend, BarChart, Bar, LineChart, Line 
} from 'recharts';
import { useLanguage } from '../../i18n/LanguageContext';
import { useData } from '../../context/DataContext';
import { computeTimeDemandForecast, computeEmergingTrends } from '../../utils/trendEngine';

export const TrendIntelligence: React.FC = () => {
  const { t } = useLanguage();
  const { filteredRecords } = useData();

  const forecastData = computeTimeDemandForecast(filteredRecords);
  const emergingTrends = computeEmergingTrends(filteredRecords);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <span className="text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
          {t.module4}
        </span>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight mt-0.5">
          {t.trendTitle}
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          {t.trendSub}
        </p>
      </div>

      {/* Main Forecast Chart with Upper/Lower Bounds */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {t.forecastTitle}
            </h3>
            <p className="text-xs text-slate-400">
              {t.historicalVsForecast}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300">
              95% Confidence Interval
            </span>
          </div>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={forecastData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="trendHist" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0284c7" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#0284c7" stopOpacity={0.0}/>
                </linearGradient>
                <linearGradient id="trendFore" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0.0}/>
                </linearGradient>
                <linearGradient id="boundGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a855f7" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0.0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#0f172a', 
                  borderColor: '#1e293b', 
                  borderRadius: '0.75rem', 
                  color: '#f8fafc',
                  fontSize: '12px' 
                }} 
              />
              <Area 
                type="monotone" 
                dataKey="historical" 
                stroke="#0284c7" 
                strokeWidth={3} 
                fillOpacity={1} 
                fill="url(#trendHist)" 
                name={t.historicalSeries}
              />
              <Area 
                type="monotone" 
                dataKey="forecast" 
                stroke="#10b981" 
                strokeWidth={3} 
                strokeDasharray="4 4"
                fillOpacity={1} 
                fill="url(#trendFore)" 
                name={t.forecastSeries}
              />
              <Area 
                type="monotone" 
                dataKey="upperBound" 
                stroke="#c084fc" 
                strokeWidth={1} 
                strokeDasharray="2 2"
                fillOpacity={0.4} 
                fill="url(#boundGrad)" 
                name="Upper Bound (95% CI)"
              />
              <Area 
                type="monotone" 
                dataKey="lowerBound" 
                stroke="#c084fc" 
                strokeWidth={1} 
                strokeDasharray="2 2"
                fill="none" 
                name="Lower Bound (95% CI)"
              />
              <Legend verticalAlign="bottom" height={36} iconType="circle" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Emerging Topics Table */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="flex items-center space-x-2 mb-1">
          <Zap className="w-4 h-4 text-amber-500" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            {t.emergingTopicsTitle}
          </h3>
        </div>
        <p className="text-xs text-slate-400 mb-6">
          Clusters exhibiting rapid statistical acceleration in customer conversation and demand
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold uppercase text-slate-400">
                <th className="py-3 px-3">Emerging Topic / Concept</th>
                <th className="py-3 px-3">Product Category</th>
                <th className="py-3 px-3">{t.momentum}</th>
                <th className="py-3 px-3">Recent Mentions</th>
                <th className="py-3 px-3">Net Sentiment</th>
                <th className="py-3 px-3">Velocity Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {emergingTrends.map((tr, idx) => (
                <tr key={idx} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40">
                  <td className="py-3 px-3 font-bold text-slate-900 dark:text-white">{tr.topic}</td>
                  <td className="py-3 px-3 text-slate-600 dark:text-slate-300">{tr.category}</td>
                  <td className="py-3 px-3 font-mono font-bold text-emerald-600 dark:text-emerald-400">
                    +{tr.growthPct}%
                  </td>
                  <td className="py-3 px-3 font-mono">{tr.volume} events</td>
                  <td className="py-3 px-3 font-mono text-emerald-600 dark:text-emerald-400 font-semibold">{tr.sentimentScore}% Positive</td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      tr.status === 'Hot' ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300' :
                      tr.status === 'Rising' ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300' :
                      'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}>
                      {tr.status === 'Hot' ? t.statusHot : tr.status === 'Rising' ? t.statusRising : t.statusStable}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
