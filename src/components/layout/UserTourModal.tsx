import React, { useState } from 'react';
import { X, Sparkles, Database, MessageSquare, Activity, TrendingUp, CheckCircle } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

interface UserTourModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: any) => void;
}

export const UserTourModal: React.FC<UserTourModalProps> = ({ isOpen, onClose, onNavigate }) => {
  const { t } = useLanguage();
  const [step, setStep] = useState(0);

  if (!isOpen) return null;

  const tourSteps = [
    {
      title: "Welcome to SBI Analytics Platform",
      subtitle: t.appSubtitle,
      icon: Sparkles,
      color: "from-sky-500 to-indigo-600",
      content: "A commercial-grade intelligence system fusing text mining, web clickstream mining, and predictive time-series models to discover emerging customer trends and actionable business opportunities."
    },
    {
      title: "Data Preprocessing Pipeline",
      subtitle: "Automated Cleaning, Normalization & Noise Auditing",
      icon: Database,
      color: "from-teal-500 to-emerald-600",
      content: "Upload CSV/JSON feeds, standardize raw reviews, eliminate duplicates, impute missing metrics, and view real-time before-and-after audit statistics with complete export capabilities.",
      targetPage: "preprocessing"
    },
    {
      title: "Text Mining & Sentiment Studio",
      subtitle: "Natural Language Processing & Term Extraction",
      icon: MessageSquare,
      color: "from-blue-500 to-cyan-600",
      content: "Classify customer feedback in real-time with confidence scoring, calculate TF-IDF term weights, explore sentiment distributions, and automatically isolate key customer friction drivers.",
      targetPage: "sentiment"
    },
    {
      title: "Web Mining & Behaviour Explorer",
      subtitle: "Clickstream Analytics & Customer Segmentation",
      icon: Activity,
      color: "from-amber-500 to-orange-600",
      content: "Analyze session durations, bounce rates, navigation funnels, K-Means customer clusters (RFM), and Apriori association rules discovering which products customers explore together.",
      targetPage: "behaviour"
    },
    {
      title: "Trend Forecasting & Business Intelligence",
      subtitle: "Time-Series Projections & Actionable Strategy",
      icon: TrendingUp,
      color: "from-purple-500 to-pink-600",
      content: "Forecast customer demand 3 months into the future with 95% confidence intervals, rank fast-rising topics by momentum, and review prioritized executive recommendations for marketing and product development.",
      targetPage: "trends"
    }
  ];

  const current = tourSteps[step];
  const Icon = current.icon;

  const handleNext = () => {
    if (step < tourSteps.length - 1) {
      setStep(step + 1);
      if (tourSteps[step + 1].targetPage) {
        onNavigate(tourSteps[step + 1].targetPage);
      }
    } else {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        {/* Banner with Icon */}
        <div className={`p-8 bg-gradient-to-tr ${current.color} text-white flex flex-col items-center text-center relative`}>
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-4 shadow-lg">
            <Icon className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-extrabold tracking-tight mb-1">
            {current.title}
          </h3>
          <p className="text-xs font-medium text-white/80">
            {current.subtitle}
          </p>
        </div>

        {/* Content */}
        <div className="p-6">
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed text-center">
            {current.content}
          </p>

          {/* Stepper Dots */}
          <div className="flex items-center justify-center space-x-2 mt-6">
            {tourSteps.map((_, i) => (
              <div 
                key={i}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === step ? 'w-6 bg-sky-500' : 'w-2 bg-slate-200 dark:bg-slate-700'
                }`}
              />
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between mt-8 pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={onClose}
              className="text-xs font-semibold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              Skip Walkthrough
            </button>
            <button
              onClick={handleNext}
              className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold transition-all shadow-md shadow-sky-600/20"
            >
              {step === tourSteps.length - 1 ? 'Start Exploring' : 'Next Step'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
