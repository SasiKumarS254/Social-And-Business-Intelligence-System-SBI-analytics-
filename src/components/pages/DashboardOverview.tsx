import React from 'react';
import { 
  Database, Smile, Frown, Meh, TrendingUp, Users, 
  ShoppingCart, Activity, ArrowUpRight, ArrowDownRight, RefreshCw, 
  Sparkles, CheckCircle2, AlertCircle, BarChart3, Filter
} from 'lucide-react';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, 
  BarChart, Bar, PieChart, Pie, Cell, Legend 
} from 'recharts';
import { useLanguage } from '../../i18n/LanguageContext';
import { useData } from '../../context/DataContext';
import { computeDatasetTFIDF } from '../../utils/nlpEngine';
import { computeCustomerClusters } from '../../utils/webMiningEngine';
import { computeTimeDemandForecast } from '../../utils/trendEngine';

interface DashboardOverviewProps {
  onNavigate: (page: any) => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const { filteredRecords, resetFilters, filters, setFilters } = useData();

  // Metrics computation from active filtered dataset
  const totalRecords = filteredRecords.length;
  const positiveCount = filteredRecords.filter(r => r.sentiment === 'Positive').length;
  const neutralCount = filteredRecords.filter(r => r.sentiment === 'Neutral').length;
  const negativeCount = filteredRecords.filter(r => r.sentiment === 'Negative').length;

  const posPct = totalRecords > 0 ? Math.round((positiveCount / totalRecords) * 100) : 0;
  const neuPct = totalRecords > 0 ? Math.round((neutralCount / totalRecords) * 100) : 0;
  const negPct = totalRecords > 0 ? Math.round((negativeCount / totalRecords) * 100) : 0;

  const totalClicks = filteredRecords.reduce((acc, r) => acc + r.clicks, 0);
  const avgEngagementRate = totalRecords > 0 ? (totalClicks / totalRecords).toFixed(1) : '0';

  const avgRating = totalRecords > 0 
    ? (filteredRecords.reduce((acc, r) => acc + r.rating, 0) / totalRecords).toFixed(1) 
    : '0';
  const csatScore = totalRecords > 0 ? Math.round((Number(avgRating) / 5) * 100) : 0;

  // Sentiment Distribution Chart Data
  const sentimentPieData = [
    { name: t.positive, value: positiveCount, color: '#10b981' },
    { name: t.neutral, value: neutralCount, color: '#94a3b8' },
    { name: t.negative, value: negativeCount, color: '#f43f5e' }
  ];

  // Time Series Forecast & Historical Data
  const forecastData = computeTimeDemandForecast(filteredRecords);

  // Top Keywords via TF-IDF
  const tfidfWords = computeDatasetTFIDF(filteredRecords).slice(0, 7);
  const keywordChartData = tfidfWords.map(w => ({
    keyword: w.word,
    tfidf: w.tfidf,
    freq: w.freq
  }));

  // Traffic Source Engagement
  const sourceAgg: Record<string, { source: string; sessions: number; conversions: number }> = {};
  filteredRecords.forEach(r => {
    if (!sourceAgg[r.trafficSource]) {
      sourceAgg[r.trafficSource] = { source: r.trafficSource, sessions: 0, conversions: 0 };
    }
    sourceAgg[r.trafficSource].sessions++;
    if (r.converted) sourceAgg[r.trafficSource].conversions++;
  });
  const sourceChartData = Object.values(sourceAgg);

  // Product Category Affinity
  const catAgg: Record<string, { category: string; count: number; posCount: number }> = {};
  filteredRecords.forEach(r => {
    if (!catAgg[r.category]) {
      catAgg[r.category] = { category: r.category, count: 0, posCount: 0 };
    }
    catAgg[r.category].count++;
    if (r.sentiment === 'Positive') catAgg[r.category].posCount++;
  });
  const categoryChartData = Object.values(catAgg);

  // Customer Segments
  const clusterSummaries = computeCustomerClusters(filteredRecords);
  const clusterPieData = clusterSummaries.map(c => ({
    name: c.name,
    value: c.userCount,
    color: c.color
  }));

  return (
    <div className="space-y-6">
      {/* Top Banner / Welcome & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300">
              Live Analytics Engine
            </span>
            <span className="text-xs text-slate-400">• Updated in Real Time</span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            {t.appTitle}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {t.appSubtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Category Filter */}
          <select
            value={filters.category}
            onChange={(e) => setFilters(f => ({ ...f, category: e.target.value as any }))}
            className="px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 focus:outline-none"
          >
            <option value="all">{t.allCategories}</option>
            <option value="Smart Electronics">Smart Electronics</option>
            <option value="Cloud & Software">Cloud & Software</option>
            <option value="Home & Living">Home & Living</option>
            <option value="Fitness & Health">Fitness & Health</option>
          </select>

          {/* Reset Filters */}
          <button
            onClick={resetFilters}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 transition-colors"
            title="Reset Filters"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 6 Executive KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {/* KPI 1: Total Records */}
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {t.kpiTotalRecords}
            </span>
            <div className="w-8 h-8 rounded-lg bg-sky-50 dark:bg-sky-950/60 flex items-center justify-center text-sky-600 dark:text-sky-400">
              <Database className="w-4 h-4" />
            </div>
          </div>
          <div className="my-2">
            <div className="text-2xl font-black text-slate-900 dark:text-white">
              {totalRecords.toLocaleString()}
            </div>
            <div className="flex items-center text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 mt-0.5">
              <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" />
              <span>100% Ingested</span>
            </div>
          </div>
          <p className="text-[10px] text-slate-400 truncate">{t.kpiTotalRecordsSub}</p>
        </div>

        {/* KPI 2: Sentiment Distribution */}
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {t.kpiSentimentRatio}
            </span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <Smile className="w-4 h-4" />
            </div>
          </div>
          <div className="my-2">
            <div className="text-xl font-black text-slate-900 dark:text-white flex items-center space-x-1">
              <span className="text-emerald-600 dark:text-emerald-400">{posPct}%</span>
              <span className="text-slate-300 dark:text-slate-600">/</span>
              <span className="text-slate-500">{neuPct}%</span>
              <span className="text-slate-300 dark:text-slate-600">/</span>
              <span className="text-rose-500">{negPct}%</span>
            </div>
            <div className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 mt-0.5">
              Net Positive (+{(posPct - negPct)}%)
            </div>
          </div>
          <p className="text-[10px] text-slate-400 truncate">{t.kpiSentimentRatioSub}</p>
        </div>

        {/* KPI 3: Engagement Rate */}
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {t.kpiEngagementRate}
            </span>
            <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <Activity className="w-4 h-4" />
            </div>
          </div>
          <div className="my-2">
            <div className="text-2xl font-black text-slate-900 dark:text-white">
              {avgEngagementRate} <span className="text-xs font-normal text-slate-400">clicks</span>
            </div>
            <div className="flex items-center text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 mt-0.5">
              <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" />
              <span>+18.4% WoW</span>
            </div>
          </div>
          <p className="text-[10px] text-slate-400 truncate">{t.kpiEngagementRateSub}</p>
        </div>

        {/* KPI 4: Emerging Trends */}
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {t.kpiEmergingTrends}
            </span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 dark:bg-amber-950/60 flex items-center justify-center text-amber-600 dark:text-amber-400">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="my-2">
            <div className="text-2xl font-black text-slate-900 dark:text-white">
              6 Active
            </div>
            <div className="text-[11px] font-semibold text-amber-600 dark:text-amber-400 mt-0.5">
              3 Breakout Clusters
            </div>
          </div>
          <p className="text-[10px] text-slate-400 truncate">{t.kpiEmergingTrendsSub}</p>
        </div>

        {/* KPI 5: Customer Satisfaction (CSAT) */}
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {t.kpiSatisfactionScore}
            </span>
            <div className="w-8 h-8 rounded-lg bg-teal-50 dark:bg-teal-950/60 flex items-center justify-center text-teal-600 dark:text-teal-400">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="my-2">
            <div className="text-2xl font-black text-slate-900 dark:text-white">
              {csatScore}%
            </div>
            <div className="text-[11px] font-semibold text-teal-600 dark:text-teal-400 mt-0.5">
              {avgRating} / 5.0 Rating Avg
            </div>
          </div>
          <p className="text-[10px] text-slate-400 truncate">{t.kpiSatisfactionScoreSub}</p>
        </div>

        {/* KPI 6: Predicted Trend Growth */}
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {t.kpiTrendGrowth}
            </span>
            <div className="w-8 h-8 rounded-lg bg-purple-50 dark:bg-purple-950/60 flex items-center justify-center text-purple-600 dark:text-purple-400">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
          <div className="my-2">
            <div className="text-2xl font-black text-slate-900 dark:text-white">
              +28.4%
            </div>
            <div className="flex items-center text-[11px] font-semibold text-purple-600 dark:text-purple-400 mt-0.5">
              <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" />
              <span>Q4 Projected Surge</span>
            </div>
          </div>
          <p className="text-[10px] text-slate-400 truncate">{t.kpiTrendGrowthSub}</p>
        </div>
      </div>

      {/* Primary Visualizations Grid - Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart 1: Customer Sentiment Trend Line/Area Chart */}
        <div className="lg:col-span-2 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {t.chartSentimentTrend}
              </h3>
              <p className="text-xs text-slate-400">
                Historical monthly customer interaction volume and algorithmic forecast
              </p>
            </div>
            <button 
              onClick={() => onNavigate('trends')}
              className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline flex items-center"
            >
              <span>{t.forecastTitle}</span>
              <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
            </button>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={forecastData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="histGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0284c7" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#0284c7" stopOpacity={0.0}/>
                  </linearGradient>
                  <linearGradient id="foreGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0}/>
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
                  strokeWidth={2.5} 
                  fillOpacity={1} 
                  fill="url(#histGrad)" 
                  name={t.historicalSeries}
                />
                <Area 
                  type="monotone" 
                  dataKey="forecast" 
                  stroke="#10b981" 
                  strokeWidth={2.5} 
                  strokeDasharray="4 4"
                  fillOpacity={1} 
                  fill="url(#foreGrad)" 
                  name={t.forecastSeries}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Sentiment Distribution Doughnut */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
              {t.chartSentimentDist}
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              NLP polarity classification breakdown
            </p>
          </div>

          <div className="h-52 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sentimentPieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {sentimentPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#0f172a', 
                    borderColor: '#1e293b', 
                    borderRadius: '0.75rem', 
                    color: '#f8fafc',
                    fontSize: '12px' 
                  }} 
                />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100 dark:border-slate-800 text-center">
            <div>
              <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400">{posPct}%</div>
              <div className="text-[10px] text-slate-400">{t.positive}</div>
            </div>
            <div>
              <div className="text-xs font-bold text-slate-500">{neuPct}%</div>
              <div className="text-[10px] text-slate-400">{t.neutral}</div>
            </div>
            <div>
              <div className="text-xs font-bold text-rose-500">{negPct}%</div>
              <div className="text-[10px] text-slate-400">{t.negative}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Secondary Visualizations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Chart 3: Top Trending Keywords (TF-IDF) */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {t.chartTrendingKeywords}
              </h3>
              <p className="text-xs text-slate-400">Weighted TF-IDF importance scores</p>
            </div>
            <button 
              onClick={() => onNavigate('sentiment')}
              className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline"
            >
              {t.viewAll}
            </button>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={keywordChartData} layout="vertical" margin={{ top: 5, right: 10, left: 20, bottom: 5 }}>
                <XAxis type="number" stroke="#94a3b8" fontSize={10} tickLine={false} />
                <YAxis dataKey="keyword" type="category" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#0f172a', 
                    borderColor: '#1e293b', 
                    borderRadius: '0.75rem', 
                    color: '#f8fafc',
                    fontSize: '12px' 
                  }} 
                />
                <Bar dataKey="tfidf" fill="#0284c7" radius={[0, 4, 4, 0]} name="TF-IDF Weight" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4: Customer Engagement by Channel Source */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {t.chartEngagementBySource}
              </h3>
              <p className="text-xs text-slate-400">Sessions and conversion volume by channel</p>
            </div>
            <button 
              onClick={() => onNavigate('behaviour')}
              className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline"
            >
              {t.viewAll}
            </button>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sourceChartData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                <XAxis dataKey="source" stroke="#94a3b8" fontSize={10} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#0f172a', 
                    borderColor: '#1e293b', 
                    borderRadius: '0.75rem', 
                    color: '#f8fafc',
                    fontSize: '12px' 
                  }} 
                />
                <Bar dataKey="sessions" fill="#38bdf8" radius={[4, 4, 0, 0]} name="Sessions" />
                <Bar dataKey="conversions" fill="#10b981" radius={[4, 4, 0, 0]} name="Conversions" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 5: Behavioural Customer Segmentation (K-Means) */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {t.chartCustomerSegments}
              </h3>
              <p className="text-xs text-slate-400">K-Means RFM behavioural clusters</p>
            </div>
            <button 
              onClick={() => onNavigate('behaviour')}
              className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline"
            >
              {t.viewAll}
            </button>
          </div>

          <div className="h-56 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={clusterPieData}
                  cx="50%"
                  cy="50%"
                  outerRadius={75}
                  dataKey="value"
                  label={({ percent }) => `${((percent || 0) * 100).toFixed(0)}%`}
                  labelLine={false}
                >
                  {clusterPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#0f172a', 
                    borderColor: '#1e293b', 
                    borderRadius: '0.75rem', 
                    color: '#f8fafc',
                    fontSize: '12px' 
                  }} 
                />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Row 3: Executive Insights & System Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: AI Strategic Recommendations */}
        <div className="lg:col-span-2 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {t.recentInsightsTitle}
              </h3>
            </div>
            <button
              onClick={() => onNavigate('recommendations')}
              className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline"
            >
              {t.viewAll} ({4})
            </button>
          </div>

          <div className="space-y-3">
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60 flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                    High Priority
                  </span>
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                    Remediate Bluetooth Connectivity Latency
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Customer feedback reveals 24% of negative reviews in Smart Electronics cite pairing hiccups.
                </p>
              </div>
              <button
                onClick={() => onNavigate('recommendations')}
                className="shrink-0 text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline"
              >
                Review Action
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60 flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300">
                    Growth
                  </span>
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                    Bundle UltraSlim Laptop X + Noise-Cancelling Headphones Pro
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Apriori association algorithm identified a 2.45x lift with 48.6% co-browsing confidence.
                </p>
              </div>
              <button
                onClick={() => onNavigate('behaviour')}
                className="shrink-0 text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline"
              >
                Inspect Lift
              </button>
            </div>
          </div>
        </div>

        {/* Right: Pipeline Activity Log */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">
            {t.systemActivityTitle}
          </h3>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
              <div>
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  ETL Preprocessing Pipeline Synced
                </p>
                <p className="text-[11px] text-slate-400">360 records verified & indexed</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 rounded-full bg-sky-500 mt-1.5 shrink-0" />
              <div>
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  TF-IDF Vocabulary Recomputed
                </p>
                <p className="text-[11px] text-slate-400">30 key tokens extracted</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 shrink-0" />
              <div>
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  K-Means RFM Clusters Refreshed
                </p>
                <p className="text-[11px] text-slate-400">4 distinct clusters categorized</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 rounded-full bg-purple-500 mt-1.5 shrink-0" />
              <div>
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  Time-Series Demand Forecast Updated
                </p>
                <p className="text-[11px] text-slate-400">3-month projected confidence bound</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
