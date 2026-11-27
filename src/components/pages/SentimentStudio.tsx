import React, { useState } from 'react';
import { 
  MessageSquareText, Sparkles, Smile, Frown, Meh, 
  Search, Filter, ArrowUpRight, CheckCircle2, AlertOctagon, HelpCircle 
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts';
import { useLanguage } from '../../i18n/LanguageContext';
import { useData } from '../../context/DataContext';
import { analyzeCustomText, computeDatasetTFIDF, POSITIVE_LEXICON, NEGATIVE_LEXICON } from '../../utils/nlpEngine';
import { SentimentType } from '../../types';

export const SentimentStudio: React.FC = () => {
  const { t } = useLanguage();
  const { filteredRecords } = useData();

  // Live Instant NLP Tester State
  const [testInput, setTestInput] = useState('Absolutely blown away by the phenomenal battery life on Headphones Pro!');
  const [analysisResult, setAnalysisResult] = useState(() => analyzeCustomText(testInput));
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Table filtering
  const [sentimentFilter, setSentimentFilter] = useState<'all' | SentimentType>('all');
  const [searchWord, setSearchWord] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<number>(10);
  const [isEditingSize, setIsEditingSize] = useState(false);
  const [customSizeInput, setCustomSizeInput] = useState('10');

  const handleRunAnalysis = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setAnalysisResult(analyzeCustomText(testInput));
      setIsAnalyzing(false);
    }, 250);
  };

  // Precomputed TF-IDF terms
  const tfidfWords = computeDatasetTFIDF(filteredRecords);
  const top10Keywords = tfidfWords.slice(0, 10).map(w => ({
    name: w.word,
    score: w.tfidf,
    bias: w.sentimentBias
  }));

  // Filtered records
  const matchedRecords = filteredRecords.filter(r => {
    if (sentimentFilter !== 'all' && r.sentiment !== sentimentFilter) return false;
    if (searchWord.trim().length > 0) {
      const q = searchWord.toLowerCase();
      return (r.cleanText || r.text).toLowerCase().includes(q) || r.product.toLowerCase().includes(q);
    }
    return true;
  });

  const totalPages = Math.ceil(matchedRecords.length / pageSize) || 1;
  const pageRecords = matchedRecords.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <span className="text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
          {t.module2}
        </span>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight mt-0.5">
          {t.sentimentStudioTitle}
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          {t.sentimentStudioSub}
        </p>
      </div>

      {/* Live NLP Instant Sentiment Tester */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs border border-slate-200/90 dark:border-slate-800 transition-colors">
        <div className="flex items-center space-x-2 mb-1.5">
          <Sparkles className="w-5 h-5 text-sky-600 dark:text-sky-400" />
          <h3 className="text-base font-bold tracking-tight text-slate-900 dark:text-white">
            {t.liveAnalyzerTitle}
          </h3>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
          Type or paste any customer review, forum comment, or tweet to run real-time lexical sentiment classification
        </p>

        <div className="space-y-4">
          <div className="relative">
            <textarea
              rows={3}
              value={testInput}
              onChange={(e) => setTestInput(e.target.value)}
              placeholder={t.liveAnalyzerPlaceholder}
              className="w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 dark:focus:border-sky-400 transition-all"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={() => setTestInput("The customer support was unresponsive and battery crashed within 3 hours. Terrible.")}
                className="text-[11px] font-semibold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
              >
                Insert Negative Example
              </button>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <button
                type="button"
                onClick={() => setTestInput("Exceptional build quality and pristine sound! Solved all our problems.")}
                className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
              >
                Insert Positive Example
              </button>
            </div>

            <button
              onClick={handleRunAnalysis}
              disabled={isAnalyzing}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-teal-500 hover:from-sky-500 hover:to-teal-400 text-white text-xs font-bold transition-all shadow-md shadow-sky-500/20 cursor-pointer disabled:opacity-50"
            >
              {isAnalyzing ? t.analyzingText : t.analyzeButton}
            </button>
          </div>

          {/* Analysis Result Display */}
          {analysisResult && (
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-4 gap-4 mt-3 transition-colors">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500">{t.detectedSentiment}</span>
                <div className="flex items-center space-x-2 mt-1">
                  {analysisResult.sentiment === 'Positive' && <Smile className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />}
                  {analysisResult.sentiment === 'Negative' && <Frown className="w-5 h-5 text-rose-600 dark:text-rose-400" />}
                  {analysisResult.sentiment === 'Neutral' && <Meh className="w-5 h-5 text-amber-600 dark:text-amber-400" />}
                  <span className={`text-lg font-black ${
                    analysisResult.sentiment === 'Positive' ? 'text-emerald-600 dark:text-emerald-400' :
                    analysisResult.sentiment === 'Negative' ? 'text-rose-600 dark:text-rose-400' : 'text-amber-600 dark:text-amber-400'
                  }`}>
                    {analysisResult.sentiment}
                  </span>
                </div>
              </div>

              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500">{t.confidenceScore}</span>
                <div className="text-lg font-black text-slate-900 dark:text-white mt-1">
                  {(analysisResult.confidence * 100).toFixed(0)}%
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full mt-1 overflow-hidden">
                  <div className="bg-sky-500 h-full rounded-full transition-all duration-300" style={{ width: `${analysisResult.confidence * 100}%` }} />
                </div>
              </div>

              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500">{t.polarityScore}</span>
                <div className="text-lg font-black text-slate-900 dark:text-white mt-1">
                  {analysisResult.polarity > 0 ? `+${analysisResult.polarity}` : analysisResult.polarity}
                </div>
                <span className="text-[10px] text-slate-400 dark:text-slate-500">Scale: -1.0 to +1.0</span>
              </div>

              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500">{t.topKeywords}</span>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {analysisResult.keywords.map((k, idx) => (
                    <span 
                      key={idx}
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                        k.type === 'pos' ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60' :
                        k.type === 'neg' ? 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800/60' :
                        'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {k.word} ({k.score > 0 ? `+${k.score}` : k.score})
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Grid: TF-IDF Chart & Customer Drivers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* TF-IDF Term Weights Chart */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
            Top Keywords by TF-IDF Weight
          </h3>
          <p className="text-xs text-slate-400 mb-4">
            Mathematical term importance calculated across all customer text
          </p>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={top10Keywords} layout="vertical" margin={{ top: 5, right: 10, left: 30, bottom: 5 }}>
                <XAxis type="number" stroke="#94a3b8" fontSize={10} tickLine={false} />
                <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#0f172a', 
                    borderColor: '#1e293b', 
                    borderRadius: '0.75rem', 
                    color: '#f8fafc',
                    fontSize: '12px' 
                  }} 
                />
                <Bar dataKey="score" fill="#0284c7" radius={[0, 4, 4, 0]} name="TF-IDF Weight" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Customer Voice Synthesis Cards */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
              {t.complaintsDriversTitle}
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Synthesized Voice of Customer clusters from text mining
            </p>
          </div>

          <div className="space-y-3">
            {/* Common Complaints */}
            <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60">
              <div className="flex items-center space-x-1.5 text-xs font-bold text-rose-700 dark:text-rose-300 mb-1">
                <AlertOctagon className="w-3.5 h-3.5" />
                <span>{t.commonComplaints}</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Bluetooth pairing dropouts, battery degradation reports, and 4-day support response latency.
              </p>
            </div>

            {/* Feature Requests */}
            <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60">
              <div className="flex items-center space-x-1.5 text-xs font-bold text-amber-700 dark:text-amber-300 mb-1">
                <HelpCircle className="w-3.5 h-3.5" />
                <span>{t.featureRequests}</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Multi-device fast sync, extended warranty options, and automated cleaning schedule widget.
              </p>
            </div>

            {/* Satisfaction Drivers */}
            <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60">
              <div className="flex items-center space-x-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300 mb-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{t.satisfactionDrivers}</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Exceptional battery life, sleek physical chassis, and responsive team collaboration features.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Searchable Analyzed Feedback Repository Table */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            {t.analyzedRecordsTable}
          </h3>

          <div className="flex items-center space-x-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchWord}
                onChange={(e) => setSearchWord(e.target.value)}
                placeholder="Filter comments by term..."
                className="pl-8 pr-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-200"
              />
            </div>

            <select
              value={sentimentFilter}
              onChange={(e) => setSentimentFilter(e.target.value as any)}
              className="px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
            >
              <option value="all">All Sentiments</option>
              <option value="Positive">Positive Only</option>
              <option value="Neutral">Neutral Only</option>
              <option value="Negative">Negative Only</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold uppercase text-slate-400">
                <th className="py-3 px-3">Product</th>
                <th className="py-3 px-3">Customer Feedback Text</th>
                <th className="py-3 px-3">Sentiment</th>
                <th className="py-3 px-3">Confidence</th>
                <th className="py-3 px-3">Polarity</th>
                <th className="py-3 px-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {pageRecords.map(r => (
                <tr key={r.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40">
                  <td className="py-3 px-3 font-semibold text-slate-800 dark:text-slate-200">{r.product}</td>
                  <td className="py-3 px-3 text-slate-600 dark:text-slate-300 max-w-md line-clamp-1">"{r.cleanText || r.text}"</td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      r.sentiment === 'Positive' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300' :
                      r.sentiment === 'Negative' ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300' :
                      'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                    }`}>
                      {r.sentiment}
                    </span>
                  </td>
                  <td className="py-3 px-3 font-mono">{(r.sentimentConfidence * 100).toFixed(0)}%</td>
                  <td className="py-3 px-3 font-mono font-semibold">{r.polarityScore > 0 ? `+${r.polarityScore}` : r.polarityScore}</td>
                  <td className="py-3 px-3 text-slate-400 text-[11px]">{r.timestamp.slice(0, 10)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination & Rows-Per-Page Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex flex-wrap items-center gap-3">
            <span>
              {t.showingRecords} {matchedRecords.length === 0 ? 0 : (page - 1) * pageSize + 1} - {Math.min(page * pageSize, matchedRecords.length)} of {matchedRecords.length}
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
                    setPageSize(matchedRecords.length || 360);
                    setPage(1);
                    setCustomSizeInput(String(matchedRecords.length || 360));
                  } else {
                    const num = Number(val);
                    setPageSize(num);
                    setCustomSizeInput(String(num));
                    setPage(1);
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
                <option value="all">All ({matchedRecords.length})</option>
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
                        setPage(1);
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
                      setPage(1);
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
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 transition-colors font-medium cursor-pointer"
            >
              {t.previous}
            </button>
            <span className="font-semibold text-slate-700 dark:text-slate-200 px-1">
              Page {page} of {totalPages}
            </span>
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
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
