import { DataRecord, AssociationRule, ClusterSummary, CustomerSegmentType } from '../types';

export function computeCustomerClusters(records: DataRecord[]): ClusterSummary[] {
  // Aggregate statistics per cluster
  const clusters: Record<CustomerSegmentType, {
    count: number;
    pageViewsSum: number;
    durationSum: number;
    cartSum: number;
    conversions: number;
  }> = {
    'High-Value Loyalists': { count: 0, pageViewsSum: 0, durationSum: 0, cartSum: 0, conversions: 0 },
    'At-Risk Casuals': { count: 0, pageViewsSum: 0, durationSum: 0, cartSum: 0, conversions: 0 },
    'Price-Sensitive Explorers': { count: 0, pageViewsSum: 0, durationSum: 0, cartSum: 0, conversions: 0 },
    'New Prospects': { count: 0, pageViewsSum: 0, durationSum: 0, cartSum: 0, conversions: 0 }
  };

  records.forEach(r => {
    const seg = r.customerSegment;
    if (clusters[seg]) {
      clusters[seg].count++;
      clusters[seg].pageViewsSum += r.pageViews;
      clusters[seg].durationSum += r.sessionDurationSec;
      clusters[seg].cartSum += r.cartValue;
      if (r.converted) clusters[seg].conversions++;
    }
  });

  const meta: Record<CustomerSegmentType, { color: string; desc: string }> = {
    'High-Value Loyalists': {
      color: '#0284c7', // Sky blue
      desc: 'Frequent purchasers with elevated order baskets, low bounce rates, and high repeat engagement.'
    },
    'At-Risk Casuals': {
      color: '#ef4444', // Red
      desc: 'Users demonstrating elevated friction, negative review sentiment, and premature exit triggers.'
    },
    'Price-Sensitive Explorers': {
      color: '#f59e0b', // Amber
      desc: 'High pageview depth, extensive comparison shopping, but delayed conversion milestones.'
    },
    'New Prospects': {
      color: '#10b981', // Emerald
      desc: 'First-time visitors evaluating brand credibility through organic search and social media channels.'
    }
  };

  return (Object.keys(clusters) as CustomerSegmentType[]).map(seg => {
    const c = clusters[seg];
    const n = Math.max(1, c.count);
    return {
      name: seg,
      userCount: c.count,
      avgPageViews: Number((c.pageViewsSum / n).toFixed(1)),
      avgDurationSec: Math.round(c.durationSum / n),
      avgCartValue: Number((c.cartSum / n).toFixed(2)),
      conversionRate: Number(((c.conversions / n) * 100).toFixed(1)),
      color: meta[seg].color,
      description: meta[seg].desc
    };
  });
}

export function computeAssociationRules(records: DataRecord[]): AssociationRule[] {
  const transactions: string[][] = records.map(r => [r.product, ...(r.coOccurringInterests || [])]);
  const total = transactions.length;
  if (total === 0) return [];

  const itemCounts: Record<string, number> = {};
  const pairCounts: Record<string, number> = {};

  transactions.forEach(t => {
    const unique = Array.from(new Set(t));
    unique.forEach(item => {
      itemCounts[item] = (itemCounts[item] || 0) + 1;
    });

    for (let i = 0; i < unique.length; i++) {
      for (let j = 0; j < unique.length; j++) {
        if (i !== j) {
          const key = `${unique[i]}|||${unique[j]}`;
          pairCounts[key] = (pairCounts[key] || 0) + 1;
        }
      }
    }
  });

  const rules: AssociationRule[] = [];
  Object.keys(pairCounts).forEach(key => {
    const [antecedent, consequent] = key.split('|||');
    const pairCount = pairCounts[key];
    const antCount = itemCounts[antecedent] || 1;
    const conCount = itemCounts[consequent] || 1;

    const support = Number(((pairCount / total) * 100).toFixed(1));
    const confidence = Number(((pairCount / antCount) * 100).toFixed(1));
    const expected = (conCount / total);
    const lift = expected > 0 ? Number(((pairCount / antCount) / expected).toFixed(2)) : 1.0;

    if (support >= 5 && confidence >= 25 && lift > 1.1) {
      rules.push({
        antecedent,
        consequent,
        support,
        confidence,
        lift,
        explanation: `Customers examining ${antecedent} are ${lift}x more likely to also engage with or purchase ${consequent} (Confidence: ${confidence}%).`
      });
    }
  });

  return rules.sort((a, b) => b.lift - a.lift).slice(0, 8);
}

export interface FunnelStage {
  stage: number;
  name: string;
  count: number;
  rate: number;
  dropRate: number;
  label: string;
}

export function computeFunnelMetrics(records: DataRecord[]): FunnelStage[] {
  const total = records.length;
  if (total === 0) {
    return [
      { stage: 1, name: 'Landing Ingress', count: 0, rate: 0, dropRate: 0, label: '0 Sessions' },
      { stage: 2, name: 'Product Details', count: 0, rate: 0, dropRate: 0, label: '0 Browsers' },
      { stage: 3, name: 'Reviews & Specs', count: 0, rate: 0, dropRate: 0, label: '0 Evaluators' },
      { stage: 4, name: 'Cart Addition', count: 0, rate: 0, dropRate: 0, label: '0 Checkouts' },
      { stage: 5, name: 'Conversion', count: 0, rate: 0, dropRate: 0, label: '0 Orders' },
    ];
  }

  const s1 = total;
  const s2Records = records.filter(r => !r.bounced || r.pageViews >= 2 || r.clicks >= 2 || r.cartValue > 0 || r.converted);
  const s2 = s2Records.length;

  const s3Records = s2Records.filter(r => (r.pageViews >= 4 || r.clicks >= 5 || r.sessionDurationSec >= 120 || r.cartValue > 0 || r.converted) && !r.bounced);
  const s3 = s3Records.length;

  const s4Records = s3Records.filter(r => r.cartValue > 0 || r.converted || (r.pagePath && r.pagePath.includes('checkout')));
  const s4 = s4Records.length;

  const s5Records = s4Records.filter(r => r.converted);
  const s5 = s5Records.length;

  return [
    {
      stage: 1,
      name: 'Landing Ingress',
      count: s1,
      rate: 100,
      dropRate: 0,
      label: `${s1} Sessions`
    },
    {
      stage: 2,
      name: 'Product Details',
      count: s2,
      rate: Number(((s2 / s1) * 100).toFixed(1)),
      dropRate: Number((((s1 - s2) / s1) * 100).toFixed(1)),
      label: `${s2} Browsers`
    },
    {
      stage: 3,
      name: 'Reviews & Specs',
      count: s3,
      rate: Number(((s3 / s1) * 100).toFixed(1)),
      dropRate: s2 > 0 ? Number((((s2 - s3) / s2) * 100).toFixed(1)) : 0,
      label: `${s3} Evaluators`
    },
    {
      stage: 4,
      name: 'Cart Addition',
      count: s4,
      rate: Number(((s4 / s1) * 100).toFixed(1)),
      dropRate: s3 > 0 ? Number((((s3 - s4) / s3) * 100).toFixed(1)) : 0,
      label: `${s4} Checkouts`
    },
    {
      stage: 5,
      name: 'Conversion',
      count: s5,
      rate: Number(((s5 / s1) * 100).toFixed(1)),
      dropRate: s4 > 0 ? Number((((s4 - s5) / s4) * 100).toFixed(1)) : 0,
      label: `${s5} Orders`
    }
  ];
}
