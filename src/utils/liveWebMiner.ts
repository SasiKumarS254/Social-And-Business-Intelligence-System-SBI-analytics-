import {
  DataRecord,
  DataSourceType,
  ProductCategoryType,
  CustomerSegmentType,
  TrafficSourceType,
  SentimentType,
} from '../types';
import { analyzeCustomText } from './nlpEngine';

export interface LiveMiningResult {
  sourceLabel: string;
  finalUrl: string;
  records: DataRecord[];
}

export function mapCategory(cat: string = ''): ProductCategoryType {
  const c = cat.toLowerCase();
  if (
    c.includes('electr') ||
    c.includes('tech') ||
    c.includes('audio') ||
    c.includes('gadget') ||
    c.includes('laptop') ||
    c.includes('phone') ||
    c.includes('watch') ||
    c.includes('hardware') ||
    c.includes('ai') ||
    c.includes('news')
  ) {
    return 'Smart Electronics';
  }
  if (
    c.includes('soft') ||
    c.includes('cloud') ||
    c.includes('app') ||
    c.includes('saas') ||
    c.includes('service') ||
    c.includes('data') ||
    c.includes('shopping') ||
    c.includes('music') ||
    c.includes('react') ||
    c.includes('code') ||
    c.includes('dev') ||
    c.includes('social')
  ) {
    return 'Cloud & Software';
  }
  if (
    c.includes('home') ||
    c.includes('grocer') ||
    c.includes('furniture') ||
    c.includes('beauty') ||
    c.includes('decor') ||
    c.includes('living') ||
    c.includes('kitchen') ||
    c.includes('fragrance')
  ) {
    return 'Home & Living';
  }
  if (c.includes('fit') || c.includes('health') || c.includes('sport') || c.includes('med')) {
    return 'Fitness & Health';
  }
  return 'Cloud & Software';
}

function stripHtmlTags(raw: string): string {
  return raw
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function deriveSegment(
  sentiment: SentimentType,
  rating: number,
  converted: boolean,
  pageViews: number
): CustomerSegmentType {
  if (sentiment === 'Negative' || rating <= 2) return 'At-Risk Casuals';
  if (converted && rating >= 4) return 'High-Value Loyalists';
  if (pageViews >= 5) return 'Price-Sensitive Explorers';
  return 'New Prospects';
}

function buildRecordFromRealText(opts: {
  id: string;
  customerId: string;
  customerName: string;
  source: DataSourceType;
  category: ProductCategoryType;
  product: string;
  text: string;
  timestamp: string;
  explicitRating?: number;
  engagementScore?: number;
  price?: number;
  trafficSource?: TrafficSourceType;
  pagePath: string;
  tags?: string[];
}): DataRecord {
  const cleanText = opts.text.replace(/\s+/g, ' ').trim();
  const nlp = analyzeCustomText(cleanText);

  let rating: number;
  let sentiment: SentimentType = nlp.sentiment;
  let polarityScore = nlp.polarity;

  if (typeof opts.explicitRating === 'number' && !Number.isNaN(opts.explicitRating)) {
    rating = Math.max(1, Math.min(5, Math.round(opts.explicitRating)));
    sentiment = rating >= 4 ? 'Positive' : rating <= 2 ? 'Negative' : nlp.sentiment;
    if (polarityScore === 0) {
      polarityScore = rating >= 4 ? 0.72 : rating <= 2 ? -0.72 : 0.0;
    }
  } else {
    rating = nlp.sentiment === 'Positive' ? 5 : nlp.sentiment === 'Negative' ? 2 : 3;
  }

  const engagement = Math.max(1, opts.engagementScore ?? 4);
  const pageViews = Math.min(18, Math.max(2, Math.round(Math.log2(engagement + 1) * 2.2) + 2));
  const clicks = Math.min(48, pageViews * 2 + Math.min(12, Math.round(engagement / 5)));
  const sessionDurationSec = Math.min(900, Math.max(45, pageViews * 42 + cleanText.length / 2));
  const converted = rating >= 4 || engagement >= 25;
  const bounced = rating <= 2 && engagement <= 2;
  const cartValue = converted ? (opts.price && opts.price > 0 ? opts.price : 49 + rating * 25) : 0;

  const nlpWords = nlp.keywords
    .map((k) => k.word)
    .filter((w) => w.length > 3)
    .slice(0, 3);
  const interests = Array.from(new Set([...(opts.tags ?? []), ...nlpWords])).filter(Boolean);

  return {
    id: opts.id,
    customerId: opts.customerId,
    customerName: opts.customerName || 'Verified User',
    source: opts.source,
    category: opts.category,
    product: opts.product || 'Web Topic',
    text: cleanText,
    cleanText: cleanText.toLowerCase(),
    timestamp: opts.timestamp || new Date().toISOString(),
    rating,
    sentiment,
    sentimentConfidence: nlp.confidence,
    polarityScore,
    pageViews,
    clicks,
    sessionDurationSec: Math.round(sessionDurationSec),
    bounced,
    converted,
    cartValue: Number(cartValue.toFixed(2)),
    trafficSource: opts.trafficSource || 'Organic Search',
    pagePath: opts.pagePath,
    customerSegment: deriveSegment(sentiment, rating, converted, pageViews),
    coOccurringInterests: interests.length > 0 ? interests : [opts.product],
    status: 'clean',
  };
}

function parseAppStoreEntries(payload: any, finalUrl: string): LiveMiningResult {
  const appMeta = payload.appMeta || {};
  const appName = appMeta.trackName || 'App Store Product';
  const category = mapCategory(appMeta.primaryGenreName || 'Cloud & Software');
  const entries = Array.isArray(payload.entries) ? payload.entries : [];

  const records: DataRecord[] = entries
    .filter((e: any) => e && (e.content?.label || e.title?.label))
    .map((e: any, idx: number) => {
      const title = e.title?.label ? `${e.title.label}: ` : '';
      const body = e.content?.label || '';
      const fullText = `${title}${body}`.trim();
      const ratingNum = Number(e['im:rating']?.label) || 4;
      const version = e['im:version']?.label ? `v${e['im:version'].label}` : 'Mobile App';
      const voteCount = Number(e['im:voteCount']?.label) || 1;
      const author = e.author?.name?.label || `App Store Reviewer #${idx + 1}`;
      const ts = e.updated?.label || new Date(Date.now() - idx * 3600000).toISOString();

      return buildRecordFromRealText({
        id: `MINE-AS-${e.id?.label || idx + 1}`,
        customerId: `CUST-AS-${idx + 1001}`,
        customerName: author,
        source: 'Product Review',
        category,
        product: appName,
        text: fullText,
        timestamp: ts,
        explicitRating: ratingNum,
        engagementScore: Math.max(3, voteCount + ratingNum * 3),
        price: typeof appMeta.price === 'number' && appMeta.price > 0 ? appMeta.price : 99,
        trafficSource: (['Organic Search', 'Direct Navigation', 'Social Media'] as TrafficSourceType[])[idx % 3],
        pagePath: `/app-store/${encodeURIComponent(appName)} -> /reviews -> ${version}`,
        tags: [appName, version, `${ratingNum}-Star Review`],
      });
    });

  return {
    sourceLabel: `Apple App Store Live Reviews (${appName})`,
    finalUrl,
    records,
  };
}

function parseHackerNewsData(payload: any, finalUrl: string): LiveMiningResult {
  const records: DataRecord[] = [];
  const data = payload.data || {};

  if (payload.sourceKind === 'hackernews-item') {
    const storyTitle = data.title || `Hacker News Thread #${data.id || ''}`;
    const children = Array.isArray(data.children) ? data.children : [];

    children.slice(0, 45).forEach((c: any, idx: number) => {
      const text = stripHtmlTags(c.text || '');
      if (!text || text.length < 15) return;
      records.push(
        buildRecordFromRealText({
          id: `MINE-HN-C-${c.id || idx}`,
          customerId: `HN-USR-${idx + 100}`,
          customerName: c.author || 'HN Member',
          source: 'Web Forum',
          category: 'Cloud & Software',
          product: storyTitle.slice(0, 75),
          text,
          timestamp: c.created_at || new Date().toISOString(),
          engagementScore: Math.max(5, (c.children?.length || 1) * 6),
          trafficSource: 'Direct Navigation',
          pagePath: `/hn/item/${data.id} -> /comment/${c.id}`,
          tags: ['Hacker News', storyTitle.split(' ').slice(0, 3).join(' ')],
        })
      );
    });
  } else {
    const hits = Array.isArray(data.hits) ? data.hits : [];
    hits.slice(0, 40).forEach((hit: any, idx: number) => {
      const text = stripHtmlTags(hit.story_text || hit.title || '');
      if (!text) return;
      const domainTag = hit.url ? (() => { try { return new URL(hit.url).hostname.replace(/^www\./, ''); } catch { return 'news.ycombinator.com'; } })() : 'news.ycombinator.com';
      records.push(
        buildRecordFromRealText({
          id: `MINE-HN-${hit.objectID || idx}`,
          customerId: `HN-USR-${idx + 200}`,
          customerName: hit.author || 'HN Contributor',
          source: 'Web Forum',
          category: mapCategory(`${hit.title || ''} ${domainTag}`),
          product: (hit.title || 'Hacker News Discussion').slice(0, 75),
          text: `${hit.title}${hit.story_text ? ` — ${stripHtmlTags(hit.story_text)}` : ''} (Source: ${domainTag}, ${hit.points ?? 0} pts, ${hit.num_comments ?? 0} comments)`,
          timestamp: hit.created_at || new Date().toISOString(),
          engagementScore: Math.max(4, (hit.points || 10) + (hit.num_comments || 0)),
          trafficSource: (['Direct Navigation', 'Organic Search', 'Social Media'] as TrafficSourceType[])[idx % 3],
          pagePath: `/hackernews/frontpage -> /item/${hit.objectID} -> /${domainTag}`,
          tags: ['Hacker News', domainTag],
        })
      );
    });
  }

  return {
    sourceLabel: 'Hacker News Live Discussions',
    finalUrl,
    records,
  };
}

function parseGitHubIssues(payload: any, finalUrl: string): LiveMiningResult {
  const repoMeta = payload.repoMeta || {};
  const repoName = repoMeta.full_name || 'GitHub Repository';
  const issues = Array.isArray(payload.issues) ? payload.issues : [];

  const records: DataRecord[] = issues.slice(0, 40).map((issue: any, idx: number) => {
    const bodyText = stripHtmlTags(issue.body || '').slice(0, 380);
    const fullText = `${issue.title || 'Issue'}${bodyText ? ` — ${bodyText}` : ''}`;
    const labels = Array.isArray(issue.labels)
      ? issue.labels.map((l: any) => l?.name).filter(Boolean)
      : [];
    const reactions = issue.reactions?.total_count || 0;
    const comments = issue.comments || 0;

    return buildRecordFromRealText({
      id: `MINE-GH-${issue.number || idx}`,
      customerId: `GH-${issue.user?.id || idx + 300}`,
      customerName: issue.user?.login || `Developer #${idx + 1}`,
      source: 'Customer Support',
      category: 'Cloud & Software',
      product: repoName,
      text: fullText,
      timestamp: issue.updated_at || issue.created_at || new Date().toISOString(),
      engagementScore: Math.max(4, comments * 4 + reactions * 3),
      trafficSource: (['Organic Search', 'Direct Navigation'] as TrafficSourceType[])[idx % 2],
      pagePath: `/github/${repoName}/issues -> #${issue.number}`,
      tags: [repoName, ...labels.slice(0, 2)],
    });
  });

  return {
    sourceLabel: `GitHub Live Issues (${repoName})`,
    finalUrl,
    records,
  };
}

function parseStackOverflow(payload: any, finalUrl: string): LiveMiningResult {
  const items = Array.isArray(payload.items) ? payload.items : [];
  const records: DataRecord[] = items.slice(0, 35).map((item: any, idx: number) => {
    const title = stripHtmlTags(item.title || '');
    const body = stripHtmlTags(item.body || '').slice(0, 360);
    const fullText = title ? `${title} — ${body}` : body;
    const tags = Array.isArray(item.tags) ? item.tags.slice(0, 3) : ['StackOverflow'];

    return buildRecordFromRealText({
      id: `MINE-SO-${item.question_id || item.answer_id || idx}`,
      customerId: `SO-${item.owner?.user_id || idx + 500}`,
      customerName: item.owner?.display_name || `Developer #${idx + 1}`,
      source: 'Web Forum',
      category: 'Cloud & Software',
      product: tags[0] ? `StackOverflow [${tags[0]}]` : 'StackOverflow Engineering',
      text: fullText,
      timestamp: item.creation_date
        ? new Date(item.creation_date * 1000).toISOString()
        : new Date().toISOString(),
      engagementScore: Math.max(4, (item.score || 1) * 5 + (item.answer_count || 0) * 3),
      trafficSource: 'Organic Search',
      pagePath: `/stackoverflow/questions/${item.question_id || idx}`,
      tags,
    });
  });

  return {
    sourceLabel: 'StackOverflow Live Engineering Q&A',
    finalUrl,
    records,
  };
}

function parseRssData(payload: any, finalUrl: string): LiveMiningResult {
  const feed = payload.data || {};
  const feedTitle = feed.feedTitle || new URL(finalUrl).hostname;
  const items = Array.isArray(feed.items) ? feed.items : [];

  const records: DataRecord[] = items.map((item: any, idx: number) => {
    const parsedTime = item.pubDate ? Date.parse(item.pubDate) : NaN;
    const timestamp = !Number.isNaN(parsedTime)
      ? new Date(parsedTime).toISOString()
      : new Date(Date.now() - idx * 3600000).toISOString();

    const text = `${item.title}${item.description && item.description !== item.title ? ` — ${item.description}` : ''}`;
    const cats = Array.isArray(item.categories) && item.categories.length > 0 ? item.categories : [feedTitle];

    return buildRecordFromRealText({
      id: `MINE-RSS-${idx + 1}`,
      customerId: `RSS-PUB-${idx + 700}`,
      customerName: item.author || feedTitle,
      source: 'Web Forum',
      category: mapCategory(`${feedTitle} ${cats.join(' ')} ${item.title}`),
      product: feedTitle,
      text,
      timestamp,
      engagementScore: 10 + (idx % 6) * 4,
      trafficSource: (['Organic Search', 'Direct Navigation', 'Email Referral', 'Social Media'] as TrafficSourceType[])[
        idx % 4
      ],
      pagePath: item.link || `${new URL(finalUrl).hostname}/feed/item-${idx + 1}`,
      tags: cats.slice(0, 3),
    });
  });

  return {
    sourceLabel: `Live RSS Feed (${feedTitle})`,
    finalUrl,
    records,
  };
}

function parseHtmlData(payload: any, finalUrl: string): LiveMiningResult {
  const htmlData = payload.htmlData || {};
  const siteName = htmlData.siteName || new URL(finalUrl).hostname;
  const pageTitle = htmlData.title || siteName;
  const jsonLdItems = Array.isArray(htmlData.jsonLdItems) ? htmlData.jsonLdItems : [];
  const blocks = Array.isArray(htmlData.blocks) ? htmlData.blocks : [];

  const records: DataRecord[] = [];
  let idx = 0;

  // 1. Extract structured JSON-LD Product / Review / Article objects if published by the site
  for (const obj of jsonLdItems) {
    if (!obj || typeof obj !== 'object') continue;
    const itemType = String(obj['@type'] || '').toLowerCase();

    if (Array.isArray(obj.review)) {
      for (const rev of obj.review) {
        const revText = stripHtmlTags(rev.reviewBody || rev.description || rev.name || '');
        if (!revText) continue;
        const ratingVal = Number(rev.reviewRating?.ratingValue);
        const author =
          typeof rev.author === 'string' ? rev.author : rev.author?.name || `Verified Buyer #${idx + 1}`;
        records.push(
          buildRecordFromRealText({
            id: `MINE-LD-${idx + 1}`,
            customerId: `CUST-LD-${idx + 900}`,
            customerName: author,
            source: 'E-commerce Feedback',
            category: mapCategory(`${obj.category || ''} ${obj.name || pageTitle}`),
            product: obj.name || pageTitle,
            text: revText,
            timestamp: rev.datePublished || new Date(Date.now() - idx * 3600000).toISOString(),
            explicitRating: Number.isNaN(ratingVal) ? undefined : ratingVal,
            engagementScore: 18,
            price: Number(obj.offers?.price) || 149,
            trafficSource: 'Organic Search',
            pagePath: new URL(finalUrl).pathname || '/',
            tags: [siteName, obj.name || pageTitle].slice(0, 3),
          })
        );
        idx++;
      }
    } else if (itemType.includes('product') && (obj.description || obj.name)) {
      const ratingVal = Number(obj.aggregateRating?.ratingValue);
      records.push(
        buildRecordFromRealText({
          id: `MINE-LD-PROD-${idx + 1}`,
          customerId: `CUST-LD-${idx + 950}`,
          customerName: siteName,
          source: 'Product Review',
          category: mapCategory(`${obj.category || ''} ${obj.name}`),
          product: obj.name || pageTitle,
          text: stripHtmlTags(obj.description || obj.name),
          timestamp: new Date().toISOString(),
          explicitRating: Number.isNaN(ratingVal) ? undefined : ratingVal,
          engagementScore: Number(obj.aggregateRating?.reviewCount) || 20,
          price: Number(obj.offers?.price) || 199,
          trafficSource: 'Organic Search',
          pagePath: new URL(finalUrl).pathname || '/',
          tags: [siteName, 'JSON-LD Product'],
        })
      );
      idx++;
    }
  }

  // 2. Extract live readable HTML content sections (Wikipedia, news, blogs, documentation)
  blocks.slice(0, 35).forEach((b: { heading?: string; text?: string }, bIdx: number) => {
    const clean = (b.text || '').trim();
    if (clean.length < 40) return;
    const section = b.heading && b.heading !== pageTitle ? b.heading : pageTitle;
    records.push(
      buildRecordFromRealText({
        id: `MINE-HTML-${bIdx + 1}`,
        customerId: `WEB-SEC-${bIdx + 1}`,
        customerName: `${siteName} • Section`,
        source: 'Web Forum',
        category: mapCategory(`${pageTitle} ${section}`),
        product: section.slice(0, 75),
        text: clean,
        timestamp: new Date(Date.now() - bIdx * 1800000).toISOString(),
        engagementScore: 8 + Math.min(20, Math.round(clean.length / 25)),
        trafficSource: (['Organic Search', 'Direct Navigation', 'Social Media'] as TrafficSourceType[])[bIdx % 3],
        pagePath: `${new URL(finalUrl).pathname || '/'}#${encodeURIComponent(section.slice(0, 24))}`,
        tags: [siteName, section.slice(0, 28)],
      })
    );
  });

  if (records.length === 0 && htmlData.description) {
    records.push(
      buildRecordFromRealText({
        id: 'MINE-HTML-META-1',
        customerId: 'WEB-META-1',
        customerName: siteName,
        source: 'Web Forum',
        category: mapCategory(pageTitle),
        product: pageTitle,
        text: htmlData.description,
        timestamp: new Date().toISOString(),
        engagementScore: 10,
        trafficSource: 'Direct Navigation',
        pagePath: new URL(finalUrl).pathname || '/',
        tags: [siteName],
      })
    );
  }

  return {
    sourceLabel: `Live Web Page (${siteName})`,
    finalUrl,
    records,
  };
}

export function parseJsonData(data: any, finalUrl: string): LiveMiningResult {
  let records: DataRecord[] = [];
  const hostname = (() => {
    try {
      return new URL(finalUrl).hostname;
    } catch {
      return 'REST API';
    }
  })();

  // DummyJSON Products
  if (data && data.products && Array.isArray(data.products)) {
    records = data.products.flatMap((prod: any, pIdx: number) => {
      const reviews =
        prod.reviews && Array.isArray(prod.reviews) && prod.reviews.length > 0
          ? prod.reviews
          : [
              {
                comment: prod.description || `Catalog entry for ${prod.title}.`,
                rating: Math.round(prod.rating || 4),
                reviewerName: `Buyer #${prod.id || pIdx + 1}`,
                date: new Date().toISOString(),
              },
            ];

      return reviews.map((rev: any, rIdx: number) =>
        buildRecordFromRealText({
          id: `MINE-DJ-${prod.id}-${rIdx}`,
          customerId: `CUST-DJ-${1000 + prod.id * 10 + rIdx}`,
          customerName: rev.reviewerName || `Verified Consumer ${prod.id}`,
          source: 'E-commerce Feedback',
          category: mapCategory(prod.category),
          product: prod.title || 'Live Catalog Item',
          text: rev.comment || prod.description || 'Verified product feedback.',
          timestamp: rev.date || new Date().toISOString(),
          explicitRating: Number(rev.rating || prod.rating || 4),
          engagementScore: 12 + rIdx * 4,
          price: typeof prod.price === 'number' ? prod.price : 99.99,
          trafficSource: (['Organic Search', 'Direct Navigation', 'Social Media', 'Paid Ads'] as TrafficSourceType[])[
            rIdx % 4
          ],
          pagePath: `/catalog/${prod.category || 'all'} -> /product/${prod.id}`,
          tags: Array.isArray(prod.tags) && prod.tags.length > 0 ? prod.tags : [prod.title],
        })
      );
    });
  }
  // FakeStore Products array
  else if (Array.isArray(data) && data.length > 0 && data[0].price !== undefined) {
    records = data.map((item: any, idx: number) =>
      buildRecordFromRealText({
        id: `MINE-FS-${item.id || idx}`,
        customerId: `CUST-FS-${2000 + idx}`,
        customerName: `Retail Client #${item.id || idx}`,
        source: 'Product Review',
        category: mapCategory(item.category),
        product: item.title || 'Mined Product',
        text: item.description || `Catalog entry for ${item.title}.`,
        timestamp: new Date(Date.now() - idx * 3600000 * 4).toISOString(),
        explicitRating: item.rating?.rate ? Math.round(item.rating.rate) : 4,
        engagementScore: item.rating?.count ? Math.round(item.rating.count / 10) : 14,
        price: typeof item.price === 'number' ? item.price : 49.99,
        trafficSource: (['Organic Search', 'Direct Navigation', 'Social Media', 'Email Referral'] as TrafficSourceType[])[
          idx % 4
        ],
        pagePath: `/store/${item.category || 'items'} -> /product/${item.id}`,
        tags: [item.category || 'Retail'],
      })
    );
  }
  // DummyJSON Comments
  else if (data && data.comments && Array.isArray(data.comments)) {
    records = data.comments.map((comm: any, idx: number) =>
      buildRecordFromRealText({
        id: `MINE-COMM-${comm.id || idx}`,
        customerId: `CUST-COMM-${comm.user?.id || idx}`,
        customerName: comm.user?.fullName || comm.user?.username || `Web User #${comm.id}`,
        source: 'Web Forum',
        category: 'Cloud & Software',
        product: 'Live Public Discussion Stream',
        text: comm.body || 'Forum interaction telemetry.',
        timestamp: new Date(Date.now() - idx * 1800000).toISOString(),
        engagementScore: (comm.likes || 1) * 5,
        trafficSource: 'Social Media',
        pagePath: `/threads/post-${comm.postId || idx}`,
        tags: ['Discussion Forum', 'Consumer Voice'],
      })
    );
  }
  // Generic JSON array
  else if (Array.isArray(data) && data.length > 0) {
    records = data.slice(0, 100).map((d: any, idx: number) => {
      const text = stripHtmlTags(
        String(d.text || d.description || d.comment || d.body || d.title || d.name || '')
      );
      const explicitRating =
        d.rating !== undefined && !Number.isNaN(Number(d.rating)) ? Number(d.rating) : undefined;
      return buildRecordFromRealText({
        id: d.id ? `MINE-JSON-${d.id}` : `MINE-JSON-${idx}`,
        customerId: d.customerId || `CUST-JSON-${1000 + idx}`,
        customerName: d.customerName || d.author || d.name || `User #${idx + 1}`,
        source: (d.source || 'Product Review') as DataSourceType,
        category: mapCategory(String(d.category || '')),
        product: String(d.product || d.title || hostname),
        text: text || `API Record #${idx + 1} from ${hostname}`,
        timestamp: d.timestamp || d.created_at || new Date(Date.now() - idx * 3600000).toISOString(),
        explicitRating,
        engagementScore: Number(d.pageViews || d.likes || d.score) || 8,
        price: Number(d.cartValue || d.price) || undefined,
        trafficSource: (d.trafficSource || 'Organic Search') as TrafficSourceType,
        pagePath: d.pagePath || `/api/item/${d.id || idx + 1}`,
        tags: Array.isArray(d.coOccurringInterests) ? d.coOccurringInterests : [hostname],
      });
    });
  }

  return {
    sourceLabel: `Live JSON Endpoint (${hostname})`,
    finalUrl,
    records,
  };
}

export async function mineLiveWebsite(url: string): Promise<LiveMiningResult> {
  // 1. Prefer the local Vite server proxy (/api/mine) so cross-origin websites,
  //    App Store customer reviews, GitHub issues, Hacker News, RSS feeds, and open HTML pages work cleanly.
  try {
    const proxyRes = await fetch(`/api/mine?url=${encodeURIComponent(url)}`);
    const proxyCt = (proxyRes.headers.get('content-type') || '').toLowerCase();

    if (proxyCt.includes('application/json')) {
      const payload = await proxyRes.json();

      if (!payload.ok) {
        throw new Error(payload.message || 'Unable to extract data from this URL.');
      }

      if (payload.sourceKind === 'appstore') {
        const result = parseAppStoreEntries(payload, payload.finalUrl || url);
        if (result.records.length === 0) throw new Error('No customer reviews found on this App Store page.');
        return result;
      }

      if (payload.sourceKind === 'hackernews-feed' || payload.sourceKind === 'hackernews-item') {
        const result = parseHackerNewsData(payload, payload.finalUrl || url);
        if (result.records.length === 0) throw new Error('No comments or stories found in this Hacker News link.');
        return result;
      }

      if (payload.sourceKind === 'github') {
        const result = parseGitHubIssues(payload, payload.finalUrl || url);
        if (result.records.length === 0) throw new Error('No issues or feedback entries found in this repository.');
        return result;
      }

      if (payload.sourceKind === 'stackoverflow-questions' || payload.sourceKind === 'stackoverflow-answers') {
        const result = parseStackOverflow(payload, payload.finalUrl || url);
        if (result.records.length === 0) throw new Error('No StackOverflow posts found.');
        return result;
      }

      if (payload.sourceKind === 'rss') {
        const result = parseRssData(payload, payload.finalUrl || url);
        if (result.records.length === 0) throw new Error('RSS/Atom feed did not contain any articles.');
        return result;
      }

      if (payload.sourceKind === 'html') {
        const result = parseHtmlData(payload, payload.finalUrl || url);
        if (result.records.length === 0) {
          throw new Error('Could not extract readable text or JSON-LD product/review data from this HTML page.');
        }
        return result;
      }

      if (payload.sourceKind === 'json') {
        const result = parseJsonData(payload.data, payload.finalUrl || url);
        if (result.records.length === 0) {
          throw new Error('JSON response did not contain a recognized list of products, reviews, or comments.');
        }
        return result;
      }
    }
  } catch (err: any) {
    // Only fall through to direct browser fetch if /api/mine route itself isn't hosted (e.g., static deploy)
    if (err?.message && !err.message.includes('Unexpected token') && !err.message.includes('404')) {
      throw err;
    }
  }

  // 2. Direct browser CORS fallback (for static deployments without Vite proxy)
  const directRes = await fetch(url);
  if (!directRes.ok) {
    throw new Error(`HTTP Error ${directRes.status}: ${directRes.statusText}`);
  }
  const directData = await directRes.json();
  const directResult = parseJsonData(directData, url);
  if (directResult.records.length === 0) {
    throw new Error('No recognized product, review, or session records in JSON response.');
  }
  return directResult;
}
