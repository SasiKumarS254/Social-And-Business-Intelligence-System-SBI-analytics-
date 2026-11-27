export type SentimentType = 'Positive' | 'Negative' | 'Neutral';

export type CustomerSegmentType = 
  | 'High-Value Loyalists'
  | 'At-Risk Casuals'
  | 'Price-Sensitive Explorers'
  | 'New Prospects';

export type TrafficSourceType = 
  | 'Organic Search'
  | 'Direct Navigation'
  | 'Social Media'
  | 'Email Referral'
  | 'Paid Ads';

export type DataSourceType = 
  | 'Twitter / X'
  | 'Reddit'
  | 'Product Review'
  | 'Customer Support'
  | 'E-commerce Feedback'
  | 'Web Forum';

export type ProductCategoryType = 
  | 'Smart Electronics'
  | 'Cloud & Software'
  | 'Home & Living'
  | 'Fitness & Health';

export interface DataRecord {
  id: string;
  customerId: string;
  customerName: string;
  source: DataSourceType;
  category: ProductCategoryType;
  product: string;
  text: string;
  cleanText?: string;
  timestamp: string;
  rating: number; // 1 to 5
  sentiment: SentimentType;
  sentimentConfidence: number; // 0 to 1
  polarityScore: number; // -1 to 1
  pageViews: number;
  clicks: number;
  sessionDurationSec: number;
  bounced: boolean;
  converted: boolean;
  cartValue: number;
  trafficSource: TrafficSourceType;
  pagePath: string;
  customerSegment: CustomerSegmentType;
  coOccurringInterests: string[];
  status: 'clean' | 'needs_cleaning' | 'flagged' | 'duplicate';
}

export interface PreprocessingStats {
  totalRecords: number;
  cleanRecords: number;
  flaggedRecords: number;
  duplicatesRemoved: number;
  missingValuesHandled: number;
  textNormalizedCount: number;
  retentionRate: number;
}

export interface AssociationRule {
  antecedent: string;
  consequent: string;
  support: number;
  confidence: number;
  lift: number;
  explanation: string;
}

export interface ClusterSummary {
  name: CustomerSegmentType;
  userCount: number;
  avgPageViews: number;
  avgDurationSec: number;
  avgCartValue: number;
  conversionRate: number;
  color: string;
  description: string;
}

export interface ForecastPoint {
  month: string;
  historical?: number;
  forecast?: number;
  lowerBound?: number;
  upperBound?: number;
}

export interface EmergingTrend {
  topic: string;
  category: ProductCategoryType;
  growthPct: number;
  volume: number;
  sentimentScore: number;
  status: 'Hot' | 'Rising' | 'Stable' | 'Declining';
}

export interface BusinessRecommendation {
  id: string;
  category: 'Marketing' | 'Product' | 'Retention' | 'Content Strategy';
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  estimatedImpact: string;
  underlyingEvidence: string;
  recommendedAction: string;
}

export type SupportedLanguage = 'en' | 'es' | 'fr' | 'de' | 'hi' | 'zh';
