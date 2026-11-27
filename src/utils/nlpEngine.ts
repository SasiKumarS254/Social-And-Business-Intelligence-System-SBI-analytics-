import { DataRecord, SentimentType } from '../types';

export const STOPWORDS = new Set([
  'a', 'about', 'above', 'after', 'again', 'against', 'all', 'am', 'an', 'and', 'any', 'are', 'aren',
  'as', 'at', 'be', 'because', 'been', 'before', 'being', 'below', 'between', 'both', 'but', 'by',
  'can', 'could', 'did', 'do', 'does', 'doing', 'down', 'during', 'each', 'few', 'for', 'from', 'further',
  'had', 'has', 'have', 'having', 'he', 'her', 'here', 'hers', 'herself', 'him', 'himself', 'his', 'how',
  'i', 'if', 'in', 'into', 'is', 'isn', 'it', 'its', 'itself', 'just', 'me', 'more', 'most', 'my', 'myself',
  'no', 'nor', 'not', 'now', 'of', 'off', 'on', 'once', 'only', 'or', 'other', 'our', 'ours', 'ourselves',
  'out', 'over', 'own', 'same', 'she', 'should', 'so', 'some', 'such', 'than', 'that', 'the', 'their', 'theirs',
  'them', 'themselves', 'then', 'there', 'these', 'they', 'this', 'those', 'through', 'to', 'too', 'under',
  'until', 'up', 'very', 'was', 'wasn', 'we', 'were', 'weren', 'what', 'when', 'where', 'which', 'while', 'who',
  'whom', 'why', 'with', 'won', 'would', 'you', 'your', 'yours', 'yourself', 'yourselves'
]);

export const POSITIVE_LEXICON: Record<string, number> = {
  'phenomenal': 3.5, 'exceptional': 3.2, 'outstanding': 3.0, 'seamless': 2.8, 'impressive': 2.5,
  'blown': 2.4, 'best': 2.5, 'exceeded': 2.5, 'reliable': 2.2, 'smooth': 2.0, 'clean': 1.8,
  'intuitive': 2.2, 'fast': 1.9, 'pristine': 2.1, 'perfect': 3.0, 'worth': 2.0, 'solved': 2.3,
  'quality': 1.6, 'great': 2.0, 'good': 1.5, 'love': 2.6, 'solid': 1.8, 'responsive': 2.0,
  'easy': 1.8, 'innovative': 2.4, 'leap': 2.0, 'recommend': 2.5, 'excellent': 3.0, 'delight': 2.8
};

export const NEGATIVE_LEXICON: Record<string, number> = {
  'disappointed': -3.0, 'crashed': -3.2, 'broke': -3.0, 'cheap': -2.2, 'clunky': -2.5,
  'unintuitive': -2.6, 'terrible': -3.5, 'overpriced': -2.5, 'delayed': -2.0, 'drains': -2.2,
  'scratched': -2.1, 'fragile': -2.4, 'drops': -2.0, 'refund': -2.5, 'unhappy': -2.8,
  'outdated': -2.3, 'fail': -3.0, 'poor': -2.5, 'slow': -2.0, 'horrible': -3.5, 'bad': -2.0,
  'defect': -3.0, 'glitch': -2.2, 'issue': -1.8, 'broken': -3.0, 'waste': -2.8, 'frustrating': -2.8
};

export interface InstantAnalysisResult {
  sentiment: SentimentType;
  confidence: number;
  polarity: number;
  keywords: { word: string; score: number; type: 'pos' | 'neg' | 'neutral' }[];
  summary: string;
}

export function analyzeCustomText(text: string): InstantAnalysisResult {
  if (!text || text.trim().length === 0) {
    return {
      sentiment: 'Neutral',
      confidence: 0.5,
      polarity: 0.0,
      keywords: [],
      summary: 'No text provided for analysis.'
    };
  }

  const clean = text.toLowerCase().replace(/[^a-z0-9\s-]/g, ' ');
  const tokens = clean.split(/\s+/).filter(t => t.length > 2);

  let score = 0;
  let matches = 0;
  const detectedKeywords: { word: string; score: number; type: 'pos' | 'neg' | 'neutral' }[] = [];

  for (let i = 0; i < tokens.length; i++) {
    const word = tokens[i];
    const prevWord = i > 0 ? tokens[i - 1] : '';
    const isNegated = ['not', 'no', 'never', 'hardly', 'without'].includes(prevWord);
    const multiplier = isNegated ? -1 : 1;

    if (POSITIVE_LEXICON[word]) {
      const val = POSITIVE_LEXICON[word] * multiplier;
      score += val;
      matches++;
      detectedKeywords.push({ word, score: val, type: val > 0 ? 'pos' : 'neg' });
    } else if (NEGATIVE_LEXICON[word]) {
      const val = NEGATIVE_LEXICON[word] * multiplier;
      score += val;
      matches++;
      detectedKeywords.push({ word, score: val, type: val < 0 ? 'neg' : 'pos' });
    } else if (!STOPWORDS.has(word) && word.length > 3) {
      if (detectedKeywords.length < 5) {
        detectedKeywords.push({ word, score: 0, type: 'neutral' });
      }
    }
  }

  const normalizedPolarity = matches > 0 ? Math.max(-1, Math.min(1, score / (matches * 2.5))) : 0;
  let sentiment: SentimentType = 'Neutral';
  let confidence = 0.70;

  if (normalizedPolarity > 0.18) {
    sentiment = 'Positive';
    confidence = Math.min(0.98, 0.75 + Math.abs(normalizedPolarity) * 0.23);
  } else if (normalizedPolarity < -0.15) {
    sentiment = 'Negative';
    confidence = Math.min(0.97, 0.76 + Math.abs(normalizedPolarity) * 0.22);
  } else {
    sentiment = 'Neutral';
    confidence = 0.82;
  }

  let summary = '';
  if (sentiment === 'Positive') {
    summary = `Customer expresses enthusiastic endorsement with a positive polarity score of +${normalizedPolarity.toFixed(2)}. Key drivers include high operational satisfaction and reliable performance.`;
  } else if (sentiment === 'Negative') {
    summary = `Customer highlights operational friction points with a negative polarity score of ${normalizedPolarity.toFixed(2)}. Immediate triage or feature remediation recommended.`;
  } else {
    summary = `Customer expresses balanced or neutral sentiment with an equilibrium polarity score of ${normalizedPolarity.toFixed(2)}. Baseline expectations met without strong brand sentiment.`;
  }

  return {
    sentiment,
    confidence: Number(confidence.toFixed(2)),
    polarity: Number(normalizedPolarity.toFixed(2)),
    keywords: detectedKeywords.slice(0, 8),
    summary
  };
}

export interface TFIDFWord {
  word: string;
  tfidf: number;
  freq: number;
  sentimentBias: SentimentType;
}

export function computeDatasetTFIDF(records: DataRecord[]): TFIDFWord[] {
  const docs = records.map(r => (r.cleanText || r.text).toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(w => w.length > 3 && !STOPWORDS.has(w)));
  const N = docs.length;
  if (N === 0) return [];

  const docFreq: Record<string, number> = {};
  const termTotalCount: Record<string, number> = {};
  const sentimentAssociation: Record<string, { pos: number; neg: number; neu: number }> = {};

  records.forEach((r, idx) => {
    const tokens = docs[idx];
    const uniqueTokens = new Set(tokens);
    uniqueTokens.forEach(t => {
      docFreq[t] = (docFreq[t] || 0) + 1;
    });
    tokens.forEach(t => {
      termTotalCount[t] = (termTotalCount[t] || 0) + 1;
      if (!sentimentAssociation[t]) sentimentAssociation[t] = { pos: 0, neg: 0, neu: 0 };
      if (r.sentiment === 'Positive') sentimentAssociation[t].pos++;
      else if (r.sentiment === 'Negative') sentimentAssociation[t].neg++;
      else sentimentAssociation[t].neu++;
    });
  });

  const words = Object.keys(termTotalCount);
  const results: TFIDFWord[] = words.map(w => {
    const tf = termTotalCount[w];
    const idf = Math.log(1 + (N / (docFreq[w] || 1)));
    const tfidf = Number((tf * idf).toFixed(2));
    
    const assoc = sentimentAssociation[w];
    let bias: SentimentType = 'Neutral';
    if (assoc.pos > assoc.neg * 1.4) bias = 'Positive';
    else if (assoc.neg > assoc.pos * 1.3) bias = 'Negative';

    return {
      word: w,
      tfidf,
      freq: tf,
      sentimentBias: bias
    };
  });

  return results.sort((a, b) => b.tfidf - a.tfidf).slice(0, 30);
}
