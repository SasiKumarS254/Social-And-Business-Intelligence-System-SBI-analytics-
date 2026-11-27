import React, { createContext, useContext, useState, useMemo, useEffect } from 'react';
import { DataRecord, PreprocessingStats, ProductCategoryType, DataSourceType } from '../types';
import { INITIAL_DATASET } from '../data/initialDataset';

export interface DataFilterState {
  dateRange: 'all' | '7d' | '30d' | '90d';
  category: 'all' | ProductCategoryType;
  source: 'all' | DataSourceType;
  searchQuery: string;
}

export interface SystemNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'info' | 'success' | 'warning' | 'alert';
  read: boolean;
}

interface DataContextType {
  records: DataRecord[];
  filteredRecords: DataRecord[];
  filters: DataFilterState;
  setFilters: React.Dispatch<React.SetStateAction<DataFilterState>>;
  resetFilters: () => void;
  preprocessingStats: PreprocessingStats;
  isCleaning: boolean;
  executeFullCleansingPipeline: () => Promise<void>;
  addRecord: (record: Omit<DataRecord, 'id'>) => void;
  importDataset: (newRecords: DataRecord[], merge?: boolean) => void;
  resetToBaseline: () => void;
  notifications: SystemNotification[];
  markAllNotificationsRead: () => void;
  unreadNotificationCount: number;
  dataQualityScore: number;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const INITIAL_NOTIFICATIONS: SystemNotification[] = [
  {
    id: 'notif-1',
    title: 'Pipeline Ingestion Complete',
    message: '360 multi-channel records successfully processed through ETL ingestion pipeline.',
    timestamp: '10 mins ago',
    type: 'success',
    read: false
  },
  {
    id: 'notif-2',
    title: 'Emerging Trend Spike Detected',
    message: 'Topic "Noise-Cancelling Firmware 3.0" surged by +133% momentum in the last 14 days.',
    timestamp: '25 mins ago',
    type: 'warning',
    read: false
  },
  {
    id: 'notif-3',
    title: 'Apriori Cross-Sell Opportunity',
    message: 'New high-lift co-occurrence discovered between Laptop X and Noise-Cancelling Headphones Pro.',
    timestamp: '1 hour ago',
    type: 'info',
    read: true
  }
];

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [records, setRecords] = useState<DataRecord[]>(() => {
    const saved = localStorage.getItem('sbi_records_v1');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch (e) {
        console.error('Failed to parse saved records', e);
      }
    }
    return INITIAL_DATASET;
  });

  const [filters, setFilters] = useState<DataFilterState>({
    dateRange: 'all',
    category: 'all',
    source: 'all',
    searchQuery: ''
  });

  const [isCleaning, setIsCleaning] = useState(false);
  const [notifications, setNotifications] = useState<SystemNotification[]>(INITIAL_NOTIFICATIONS);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('sbi_records_v1', JSON.stringify(records));
    } catch (e) {
      console.warn('LocalStorage limit reached for dataset caching');
    }
  }, [records]);

  // Derived filtered records
  const filteredRecords = useMemo(() => {
    return records.filter(r => {
      // Category filter
      if (filters.category !== 'all' && r.category !== filters.category) {
        return false;
      }
      // Source filter
      if (filters.source !== 'all' && r.source !== filters.source) {
        return false;
      }
      // Date range filter
      if (filters.dateRange !== 'all') {
        const recDate = new Date(r.timestamp).getTime();
        const now = new Date('2026-10-22T20:00:00Z').getTime();
        const daysDiff = (now - recDate) / (1000 * 60 * 60 * 24);
        if (filters.dateRange === '7d' && daysDiff > 7) return false;
        if (filters.dateRange === '30d' && daysDiff > 30) return false;
        if (filters.dateRange === '90d' && daysDiff > 90) return false;
      }
      // Search query filter
      if (filters.searchQuery.trim().length > 0) {
        const q = filters.searchQuery.toLowerCase();
        const matchText = (r.cleanText || r.text).toLowerCase().includes(q);
        const matchProd = r.product.toLowerCase().includes(q);
        const matchCust = r.customerName.toLowerCase().includes(q);
        const matchSeg = r.customerSegment.toLowerCase().includes(q);
        const matchSrc = r.source.toLowerCase().includes(q);
        if (!matchText && !matchProd && !matchCust && !matchSeg && !matchSrc) {
          return false;
        }
      }
      return true;
    });
  }, [records, filters]);

  // Calculate Preprocessing statistics
  const preprocessingStats: PreprocessingStats = useMemo(() => {
    const total = records.length;
    const clean = records.filter(r => r.status === 'clean').length;
    const flagged = records.filter(r => r.status === 'needs_cleaning' || r.status === 'flagged').length;
    const dups = records.filter(r => r.status === 'duplicate').length;
    const normalized = records.filter(r => r.cleanText && r.cleanText !== r.text).length;

    return {
      totalRecords: total,
      cleanRecords: clean,
      flaggedRecords: flagged,
      duplicatesRemoved: dups,
      missingValuesHandled: Math.round(flagged * 0.7),
      textNormalizedCount: normalized,
      retentionRate: total > 0 ? Number(((clean / total) * 100).toFixed(1)) : 100
    };
  }, [records]);

  // Data Quality Score
  const dataQualityScore = useMemo(() => {
    if (records.length === 0) return 0;
    const cleanCount = records.filter(r => r.status === 'clean').length;
    return Number(((cleanCount / records.length) * 100).toFixed(1));
  }, [records]);

  // Preprocessing pipeline execution
  const executeFullCleansingPipeline = async () => {
    setIsCleaning(true);
    // Simulate real asynchronous pipeline processing
    await new Promise(res => setTimeout(res, 800));

    setRecords(prev => {
      const seenTexts = new Set<string>();
      const sanitized: DataRecord[] = [];

      prev.forEach(item => {
        // 1. Text Normalization
        let cleaned = item.text
          .replace(/<[^>]*>?/gm, '') // strip HTML/scripts
          .replace(/#\w+/g, '') // remove hashtags
          .replace(/[^a-zA-Z0-9\s.,!?'-]/g, ' ') // strip foreign symbols
          .replace(/\s+/g, ' ')
          .trim();

        const lowerClean = cleaned.toLowerCase();

        // 2. Duplicate Detection
        if (seenTexts.has(lowerClean) || item.status === 'duplicate') {
          return; // prune duplicate
        }
        seenTexts.add(lowerClean);

        // 3. Imputation & Normalization
        sanitized.push({
          ...item,
          text: cleaned,
          cleanText: lowerClean,
          status: 'clean',
          pageViews: Math.max(1, item.pageViews),
          clicks: Math.max(1, item.clicks),
          sessionDurationSec: Math.max(15, item.sessionDurationSec)
        });
      });

      return sanitized;
    });

    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        title: 'Preprocessing Pipeline Finished',
        message: 'Cleansing pipeline executed. Noisy records normalized and duplicates pruned.',
        timestamp: 'Just now',
        type: 'success',
        read: false
      },
      ...prev
    ]);

    setIsCleaning(false);
  };

  const addRecord = (newRec: Omit<DataRecord, 'id'>) => {
    const id = `REC-${202600 + records.length + 1}`;
    const cleanText = newRec.text.toLowerCase().trim();
    const completeRec: DataRecord = {
      ...newRec,
      id,
      cleanText,
      status: 'clean'
    };
    setRecords(prev => [completeRec, ...prev]);

    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        title: 'New Record Added',
        message: `Customer interaction event recorded for ${completeRec.product}.`,
        timestamp: 'Just now',
        type: 'info',
        read: false
      },
      ...prev
    ]);
  };

  const importDataset = (newRecords: DataRecord[], merge = false) => {
    if (merge) {
      setRecords(prev => [...newRecords, ...prev]);
    } else {
      setRecords(newRecords);
    }

    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        title: 'Dataset Imported Successfully',
        message: `${newRecords.length} records ingested into active working memory.`,
        timestamp: 'Just now',
        type: 'success',
        read: false
      },
      ...prev
    ]);
  };

  const resetToBaseline = () => {
    setRecords(INITIAL_DATASET);
    setFilters({
      dateRange: 'all',
      category: 'all',
      source: 'all',
      searchQuery: ''
    });
    localStorage.removeItem('sbi_records_v1');
  };

  const resetFilters = () => {
    setFilters({
      dateRange: 'all',
      category: 'all',
      source: 'all',
      searchQuery: ''
    });
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const unreadNotificationCount = notifications.filter(n => !n.read).length;

  return (
    <DataContext.Provider
      value={{
        records,
        filteredRecords,
        filters,
        setFilters,
        resetFilters,
        preprocessingStats,
        isCleaning,
        executeFullCleansingPipeline,
        addRecord,
        importDataset,
        resetToBaseline,
        notifications,
        markAllNotificationsRead,
        unreadNotificationCount,
        dataQualityScore
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = (): DataContextType => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
