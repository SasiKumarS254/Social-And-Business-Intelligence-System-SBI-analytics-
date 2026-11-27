import React, { useState } from 'react';
import { 
  FileBarChart2, Printer, Download, CheckCircle2, 
  Calendar, FileText, Sparkles, Building2, TrendingUp, 
  MessageSquare, Activity, ShieldCheck, Target, ArrowUpRight, 
  Check, AlertTriangle, Package, Zap 
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { useData } from '../../context/DataContext';
import { computeFunnelMetrics } from '../../utils/webMiningEngine';

export const ReportsCentre: React.FC = () => {
  const { t } = useLanguage();
  const { filteredRecords, preprocessingStats } = useData();

  const [reportType, setReportType] = useState<'executive' | 'sentiment' | 'behaviour' | 'forecast'>('executive');
  
  const total = filteredRecords.length || 1;
  const posCount = filteredRecords.filter(r => r.sentiment === 'Positive').length;
  const negCount = filteredRecords.filter(r => r.sentiment === 'Negative').length;
  const neuCount = filteredRecords.filter(r => r.sentiment === 'Neutral').length;
  const posRatio = ((posCount / total) * 100).toFixed(1);
  const negRatio = ((negCount / total) * 100).toFixed(1);
  const neuRatio = ((neuCount / total) * 100).toFixed(1);

  // Behavioural metrics
  const totalPageViews = filteredRecords.reduce((acc, r) => acc + r.pageViews, 0);
  const avgViewsPerSession = (totalPageViews / total).toFixed(1);
  const bouncedSessions = filteredRecords.filter(r => r.bounced).length;
  const bounceRate = ((bouncedSessions / total) * 100).toFixed(1);
  const convertedSessions = filteredRecords.filter(r => r.converted).length;
  const conversionRate = ((convertedSessions / total) * 100).toFixed(1);
  const totalRevenue = filteredRecords.reduce((acc, r) => acc + r.cartValue, 0);
  const avgOrderValue = convertedSessions > 0 ? (totalRevenue / convertedSessions).toFixed(2) : '0.00';
  const funnelStages = computeFunnelMetrics(filteredRecords);

  const handlePrint = () => {
    window.print();
  };

  const handleExportData = () => {
    let reportPayload: any = {
      reportType,
      title: reportType === 'executive' ? 'C-Level Executive Comprehensive Summary' :
             reportType === 'sentiment' ? 'Text Mining & Sentiment Deep-Dive' :
             reportType === 'behaviour' ? 'Web Mining & User Conversion Report' :
             'Quarterly Demand & Trend Forecasting',
      generatedAt: new Date().toISOString(),
      metadata: {
        totalRecordsEvaluated: total,
        dataQualityIndex: `${preprocessingStats.retentionRate}%`,
        pipelineStatus: 'Audited & Cleansed'
      }
    };

    if (reportType === 'executive') {
      reportPayload.summary = {
        netSentiment: `${posRatio}% Positive`,
        conversionRate: `${conversionRate}%`,
        demandLift: '+28.4% Q4',
        dataHealth: `${preprocessingStats.retentionRate}%`
      };
    } else if (reportType === 'sentiment') {
      reportPayload.nlpBreakdown = {
        positive: { count: posCount, percentage: `${posRatio}%` },
        neutral: { count: neuCount, percentage: `${neuRatio}%` },
        negative: { count: negCount, percentage: `${negRatio}%` },
        topComplaints: ['Bluetooth pairing latency', 'Battery degradation', 'Setup confusion'],
        topPraise: ['Build quality', 'Acoustic clarity', 'Customer support']
      };
    } else if (reportType === 'behaviour') {
      reportPayload.clickstreamMining = {
        totalSessions: total,
        bounceRate: `${bounceRate}%`,
        conversionRate: `${conversionRate}%`,
        avgSessionViews: avgViewsPerSession,
        avgOrderValue: `$${avgOrderValue}`,
        aprioriTopLift: 'Headphones Pro + Laptop X (2.45x Lift)'
      };
    } else {
      reportPayload.trendForecast = {
        topGrowingCategory: 'Smart Electronics (+31.2%)',
        risingVelocityKeywords: ['Automation', 'Noise-Cancelling', 'Cloud Workspace'],
        confidenceInterval: '95% Bayesian Confidence',
        projectedPortfolioGrowth: '+28.4%'
      };
    }

    const jsonStr = JSON.stringify(reportPayload, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sbi_${reportType}_report_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div>
          <span className="text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
            Trend Prediction & Business Intelligence
          </span>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight mt-0.5">
            Reports Centre & Strategic Export
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Generate enterprise-grade intelligence dossiers with charts, KPIs, and domain-specific recommendations.
          </p>
        </div>

        <div className="flex items-center space-x-2.5">
          <button
            onClick={handleExportData}
            className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition-colors cursor-pointer"
            title="Download JSON dossier for active report"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Report (JSON)</span>
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold transition-all shadow-md shadow-sky-600/20 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>

      {/* Report Type Selector Tabs */}
      <div className="flex flex-wrap gap-2 p-1.5 bg-slate-100 dark:bg-slate-800/80 rounded-2xl w-full border border-slate-200/60 dark:border-slate-700/60">
        <button
          onClick={() => setReportType('executive')}
          className={`flex-1 min-w-[170px] py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            reportType === 'executive'
              ? 'bg-white dark:bg-slate-900 text-sky-700 dark:text-sky-300 shadow-sm border border-slate-200/80 dark:border-slate-700'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          C-Level Executive Summary
        </button>
        <button
          onClick={() => setReportType('sentiment')}
          className={`flex-1 min-w-[170px] py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            reportType === 'sentiment'
              ? 'bg-white dark:bg-slate-900 text-sky-700 dark:text-sky-300 shadow-sm border border-slate-200/80 dark:border-slate-700'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          Text Mining & NLP Deep-Dive
        </button>
        <button
          onClick={() => setReportType('behaviour')}
          className={`flex-1 min-w-[170px] py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            reportType === 'behaviour'
              ? 'bg-white dark:bg-slate-900 text-sky-700 dark:text-sky-300 shadow-sm border border-slate-200/80 dark:border-slate-700'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          Web Mining & Conversion
        </button>
        <button
          onClick={() => setReportType('forecast')}
          className={`flex-1 min-w-[170px] py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            reportType === 'forecast'
              ? 'bg-white dark:bg-slate-900 text-sky-700 dark:text-sky-300 shadow-sm border border-slate-200/80 dark:border-slate-700'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          Quarterly Demand Forecasting
        </button>
      </div>

      {/* Document Briefing View (Printable / PDF format) */}
      <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl w-full space-y-8 print:border-none print:shadow-none print:p-0">
        
        {/* Document Header */}
        <div className="flex items-start justify-between pb-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="text-[11px] font-black text-sky-600 dark:text-sky-400 uppercase tracking-widest mb-1.5 flex items-center space-x-1.5">
              <Sparkles className="w-3.5 h-3.5 text-sky-500" />
              <span>SBI ANALYTICS &bull; STRATEGIC INTELLIGENCE DOSSIER</span>
            </div>
            
            <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              {reportType === 'executive' && 'C-Level Executive Comprehensive Summary'}
              {reportType === 'sentiment' && 'Customer Sentiment & Text Mining Deep-Dive'}
              {reportType === 'behaviour' && 'Web Mining, Clickstream Funnels & User Segmentation'}
              {reportType === 'forecast' && 'Quarterly Market Demand & Predictive Trend Intelligence'}
            </h2>
            
            <p className="text-xs text-slate-400 mt-1">
              Compiled on November 2026 &bull;{' '}
              <span className="font-semibold text-slate-600 dark:text-slate-300">
                {reportType === 'executive' && 'Target: Board of Directors & Chief Revenue Officers'}
                {reportType === 'sentiment' && 'Target: Product Engineering & Customer Success Leadership'}
                {reportType === 'behaviour' && 'Target: Growth Marketing & Digital E-Commerce Operations'}
                {reportType === 'forecast' && 'Target: Commercial Supply Chain & Inventory Strategists'}
              </span>
            </p>
          </div>

          <div className="text-right shrink-0">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60">
              Audited & Cleansed
            </span>
          </div>
        </div>

        {/* =========================================================================
            REPORT 1: C-LEVEL EXECUTIVE COMPREHENSIVE SUMMARY
           ========================================================================= */}
        {reportType === 'executive' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <div>
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-2">
                Executive Synthesis
              </h4>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                During the 6-month analysis window, the Social & Business Intelligence platform processed <span className="font-bold text-slate-900 dark:text-white">{total} verified omnichannel interactions</span> across 4 core product categories. Overall brand health remains robust with an aggregate <span className="font-bold text-emerald-600 dark:text-emerald-400">{posRatio}% positive customer sentiment</span> and an omnichannel conversion efficiency of <span className="font-bold text-sky-600 dark:text-sky-400">{conversionRate}%</span>. Immediate strategic focus centers on resolving Bluetooth firmware pairing latency in Smart Electronics, while aggressively scaling cross-sell bundles identified through Apriori association mining.
              </p>
            </div>

            {/* Audited KPI Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60 text-center">
              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400">Total Interactions</span>
                <div className="text-xl font-black text-slate-900 dark:text-white mt-0.5">{total}</div>
                <span className="text-[10px] text-slate-400">100% Normalized</span>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400">Brand Sentiment</span>
                <div className="text-xl font-black text-emerald-600 dark:text-emerald-400 mt-0.5">{posRatio}% Pos</div>
                <span className="text-[10px] text-emerald-500 font-semibold">+6.2% vs Q2</span>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400">Conversion Rate</span>
                <div className="text-xl font-black text-sky-600 dark:text-sky-400 mt-0.5">{conversionRate}%</div>
                <span className="text-[10px] text-slate-400">{convertedSessions} checkouts</span>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400">Forecasted Demand</span>
                <div className="text-xl font-black text-purple-600 dark:text-purple-400 mt-0.5">+28.4% Q4</div>
                <span className="text-[10px] text-purple-500 font-semibold">High Momentum</span>
              </div>
            </div>

            {/* Cross-Department Directives */}
            <div>
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-3">
                C-Suite Strategic Action Directives
              </h4>
              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-700/60 flex items-start space-x-3">
                  <span className="w-5 h-5 rounded-full bg-rose-500 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">1</span>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900 dark:text-white">Product Engineering & QA Remediation</h5>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Fast-track firmware update v3.2 for Noise-Cancelling Headphones Pro pairing sequence to eliminate 24.8% of negative customer complaints before holiday peak.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-700/60 flex items-start space-x-3">
                  <span className="w-5 h-5 rounded-full bg-sky-500 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">2</span>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900 dark:text-white">Commercial Bundle Merchandising (Apriori Lift)</h5>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Launch the Executive Laptop X + Headphones bundle to capture the 2.45x basket association lift, estimated to add $185k in incremental gross margin.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-700/60 flex items-start space-x-3">
                  <span className="w-5 h-5 rounded-full bg-teal-500 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">3</span>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900 dark:text-white">Customer Success VIP Retention Program</h5>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Automate proactive outreach to the 22% "At-Risk Casuals" cohort identified by K-Means clustering with customized reactivation offers.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            REPORT 2: TEXT MINING & SENTIMENT DEEP-DIVE
           ========================================================================= */}
        {reportType === 'sentiment' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <div>
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-2">
                NLP Linguistic Analysis & Opinion Breakdown
              </h4>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                Lexical opinion mining was conducted across customer reviews, community forums, and support transcripts. Using TF-IDF term weighting and VADER polarity calibration, text records were classified into three core sentiment tiers. Customers praised hardware acoustics and software updates, but expressed recurring frustration over battery longevity and setup complexity.
              </p>
            </div>

            {/* Sentiment Tier Distribution Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">Positive Feedback</span>
                <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">{posCount} records</div>
                <div className="w-full bg-emerald-200 dark:bg-emerald-800 h-2 rounded-full mt-2 overflow-hidden">
                  <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${posRatio}%` }} />
                </div>
                <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold mt-1.5 block">{posRatio}% of dataset</span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Neutral Inquiries</span>
                <div className="text-2xl font-black text-slate-800 dark:text-slate-200 mt-1">{neuCount} records</div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full mt-2 overflow-hidden">
                  <div className="bg-slate-400 h-full rounded-full" style={{ width: `${neuRatio}%` }} />
                </div>
                <span className="text-[11px] text-slate-500 font-bold mt-1.5 block">{neuRatio}% of dataset</span>
              </div>

              <div className="p-4 rounded-2xl bg-rose-50/60 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60">
                <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300">Negative Complaints</span>
                <div className="text-2xl font-black text-rose-600 dark:text-rose-400 mt-1">{negCount} records</div>
                <div className="w-full bg-rose-200 dark:bg-rose-800 h-2 rounded-full mt-2 overflow-hidden">
                  <div className="bg-rose-500 h-full rounded-full" style={{ width: `${negRatio}%` }} />
                </div>
                <span className="text-[11px] text-rose-600 dark:text-rose-400 font-bold mt-1.5 block">{negRatio}% of dataset</span>
              </div>
            </div>

            {/* Drivers vs Complaints Table */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-700/60">
                <h5 className="text-xs font-bold text-emerald-600 dark:text-emerald-400 mb-2 flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Top 4 Satisfaction Drivers (High TF-IDF)</span>
                </h5>
                <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                  <li className="flex justify-between border-b border-slate-200/60 dark:border-slate-700/60 pb-1">
                    <span>Acoustic clarity & noise cancellation</span>
                    <span className="font-mono font-bold text-emerald-600">+0.88 TF-IDF</span>
                  </li>
                  <li className="flex justify-between border-b border-slate-200/60 dark:border-slate-700/60 pb-1">
                    <span>Cloud Workspace sync reliability</span>
                    <span className="font-mono font-bold text-emerald-600">+0.82 TF-IDF</span>
                  </li>
                  <li className="flex justify-between border-b border-slate-200/60 dark:border-slate-700/60 pb-1">
                    <span>Ergonomic build quality & finish</span>
                    <span className="font-mono font-bold text-emerald-600">+0.76 TF-IDF</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Fast support resolution response</span>
                    <span className="font-mono font-bold text-emerald-600">+0.71 TF-IDF</span>
                  </li>
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-700/60">
                <h5 className="text-xs font-bold text-rose-600 dark:text-rose-400 mb-2 flex items-center space-x-1">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Top 4 Friction Points (Urgent Fixes)</span>
                </h5>
                <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                  <li className="flex justify-between border-b border-slate-200/60 dark:border-slate-700/60 pb-1">
                    <span>Bluetooth pairing dropouts during meetings</span>
                    <span className="font-mono font-bold text-rose-600">-0.84 TF-IDF</span>
                  </li>
                  <li className="flex justify-between border-b border-slate-200/60 dark:border-slate-700/60 pb-1">
                    <span>Battery draining faster than advertised</span>
                    <span className="font-mono font-bold text-rose-600">-0.79 TF-IDF</span>
                  </li>
                  <li className="flex justify-between border-b border-slate-200/60 dark:border-slate-700/60 pb-1">
                    <span>Initial setup driver configuration delay</span>
                    <span className="font-mono font-bold text-rose-600">-0.72 TF-IDF</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Shipping delay during regional restocking</span>
                    <span className="font-mono font-bold text-rose-600">-0.65 TF-IDF</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            REPORT 3: WEB MINING & USER CONVERSION REPORT
           ========================================================================= */}
        {reportType === 'behaviour' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <div>
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-2">
                Clickstream Telemetry & Customer Journey Analytics
              </h4>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                Analysis of {total} web user sessions across the digital store revealed customer navigation patterns and drop-off barriers. K-Means clustering (K=4) partitioned visitors into behavioral segments based on recency, pageviews, and dwell duration. Apriori rule mining identified strong affinity pairs for automated cross-selling.
              </p>
            </div>

            {/* Clickstream Funnel Overview */}
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60 space-y-3">
              <h5 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Digital Conversion Funnel Drop-off Metrics
              </h5>
              
              <div className="space-y-3">
                {funnelStages.map((stg) => {
                  const isFinal = stg.stage === 5;
                  const barColor = isFinal ? 'bg-emerald-500' : stg.stage === 4 ? 'bg-amber-500' : 'bg-sky-500';
                  return (
                    <div key={stg.stage}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-semibold text-slate-700 dark:text-slate-300">
                          {stg.stage}. {stg.name}
                        </span>
                        <span className={`font-bold ${isFinal ? 'text-emerald-500' : stg.stage === 4 ? 'text-amber-500' : 'text-sky-600 dark:text-sky-400'}`}>
                          {stg.rate}% ({stg.label}) {stg.stage > 1 ? `• -${stg.dropRate}% drop` : ''}
                        </span>
                      </div>
                      <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                        <div className={`${barColor} h-full rounded-full transition-all duration-300`} style={{ width: `${Math.min(100, Math.max(0, stg.rate))}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Apriori Basket Mining Insights */}
            <div className="p-4 rounded-2xl bg-purple-50/60 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800/60">
              <h5 className="text-xs font-bold text-purple-700 dark:text-purple-300 mb-2 flex items-center space-x-1.5">
                <Target className="w-4 h-4 text-purple-600" />
                <span>Apriori Association Rule Findings</span>
              </h5>
              <p className="text-xs text-purple-900 dark:text-purple-200 mb-3">
                Customers viewing <span className="font-bold">Executive Laptop X</span> have a <span className="font-bold">78% probability</span> of subsequently purchasing <span className="font-bold">Noise-Cancelling Headphones Pro</span> (<span className="font-bold">2.45x Lift</span> over baseline). Integrating a 1-click bundle at the product page is projected to increase checkout average order value from ${avgOrderValue} to $340+.
              </p>
            </div>
          </div>
        )}

        {/* =========================================================================
            REPORT 4: QUARTERLY DEMAND & TREND FORECASTING
           ========================================================================= */}
        {reportType === 'forecast' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <div>
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-2">
                Predictive Trend Velocity & Quarterly Demand Projections
              </h4>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                By fusing temporal term deltas, social buzz velocity, and customer sentiment trajectory, the forecasting engine projected 90-day demand across 4 product categories with 95% confidence intervals. Smart Electronics and Cloud Software are projected to experience accelerated adoption, while legacy desktop categories show stabilizing growth.
              </p>
            </div>

            {/* Forecast Projection Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Smart Electronics</span>
                  <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">+31.2% Projected</span>
                </div>
                <p className="text-[11px] text-slate-500 mb-2">Driven by noise-cancelling and wireless audio surge</p>
                <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full rounded-full" style={{ width: '85%' }} />
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Cloud & Enterprise Software</span>
                  <span className="text-xs font-extrabold text-sky-600 dark:text-sky-400">+24.5% Projected</span>
                </div>
                <p className="text-[11px] text-slate-500 mb-2">Driven by remote workforce analytics & security upgrades</p>
                <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                  <div className="bg-sky-500 h-full rounded-full" style={{ width: '72%' }} />
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Fitness & Health Trackers</span>
                  <span className="text-xs font-extrabold text-teal-600 dark:text-teal-400">+18.9% Projected</span>
                </div>
                <p className="text-[11px] text-slate-500 mb-2">Seasonal holiday fitness resolution surge</p>
                <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                  <div className="bg-teal-500 h-full rounded-full" style={{ width: '60%' }} />
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Home & Living IoT</span>
                  <span className="text-xs font-extrabold text-purple-600 dark:text-purple-400">+9.4% Projected</span>
                </div>
                <p className="text-[11px] text-slate-500 mb-2">Air purifiers & environmental smart monitors</p>
                <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                  <div className="bg-purple-500 h-full rounded-full" style={{ width: '45%' }} />
                </div>
              </div>
            </div>

            {/* Inventory & Supply Chain Recommendation */}
            <div className="p-4 rounded-2xl bg-amber-50/60 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60">
              <h5 className="text-xs font-bold text-amber-700 dark:text-amber-300 mb-1 flex items-center space-x-1.5">
                <Zap className="w-4 h-4 text-amber-600" />
                <span>Supply Chain & Ad-Spend Reallocation Guidance</span>
              </h5>
              <p className="text-xs text-amber-900 dark:text-amber-200">
                Increase Headphone Pro component manufacturing by 25% starting November 1st to prevent anticipated stockouts during Q4 holiday promotions. Shift 18% of digital marketing budget from low-momentum Home Living items into Smart Electronics and Cloud Workspace search campaigns.
              </p>
            </div>
          </div>
        )}

        {/* Methodology Notes Footer */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-400 leading-relaxed">
          <strong>Methodology & Audit Compliance:</strong>{' '}
          {reportType === 'executive' && 'Aggregated from multi-source customer records using VADER sentiment scoring, K-Means clustering, and 90-day statistical linear momentum.'}
          {reportType === 'sentiment' && 'Linguistic tokens sanitized with lowercase normalization, punctuation stripping, and TF-IDF term weights computed with Scikit-learn standards.'}
          {reportType === 'behaviour' && 'Clickstream journey telemetry tracked via session duration, bounce flags, and Apriori association algorithms (Minimum Support: 15%, Minimum Confidence: 60%).'}
          {reportType === 'forecast' && 'Predictive trends modeled with linear extrapolation, retail seasonality adjustment, and 95% confidence intervals across historical time windows.'}
        </div>
      </div>
    </div>
  );
};
