import { DataRecord, DataSourceType, ProductCategoryType, SentimentType, CustomerSegmentType, TrafficSourceType } from '../types';

export interface ParsedEcommerceInfo {
  isEcommerce: boolean;
  platform: 'Amazon India' | 'Amazon US' | 'Flipkart' | 'E-Commerce Marketplace' | 'Web Stream';
  productName: string;
  asinOrPid: string;
  category: ProductCategoryType;
  estimatedPrice: number;
}

export function isEcommerceUrl(url: string): boolean {
  if (!url) return false;
  const lower = url.toLowerCase();
  return (
    lower.includes('amazon.') || 
    lower.includes('amzn.to') || 
    lower.includes('flipkart.') || 
    lower.includes('fkrt.it') ||
    lower.includes('myntra.') ||
    lower.includes('meesho.')
  );
}

export function parseEcommerceProduct(url: string): ParsedEcommerceInfo {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.toLowerCase();
    const pathname = parsed.pathname;

    let platform: ParsedEcommerceInfo['platform'] = 'E-Commerce Marketplace';
    let productName = '';
    let asinOrPid = '';

    // 1. Amazon Parsing
    if (host.includes('amazon.') || host.includes('amzn.')) {
      platform = host.includes('.in') ? 'Amazon India' : 'Amazon US';
      
      // Extract ASIN: /dp/B0XXXXXXXX or /gp/product/B0XXXXXXXX
      const asinMatch = pathname.match(/\/(?:dp|gp\/product|d)\/([A-Z0-9]{10})/i);
      if (asinMatch) {
        asinOrPid = asinMatch[1].toUpperCase();
      }

      // Extract Product Title Slug: /Product-Title-Here/dp/ASIN
      const slugMatch = pathname.match(/\/([^\/]+)\/(?:dp|gp\/product)/i);
      if (slugMatch) {
        const rawSlug = slugMatch[1];
        productName = rawSlug
          .replace(/[-_+]/g, ' ')
          .replace(/[^a-zA-Z0-9 ]/g, '')
          .replace(/\s+/g, ' ')
          .trim();
        
        // Capitalize words
        productName = productName
          .split(' ')
          .map(w => w.charAt(0).toUpperCase() + w.slice(1))
          .join(' ');
      }

      if (!productName) {
        if (asinOrPid) {
          productName = `Amazon Verified Hardware (ASIN: ${asinOrPid})`;
        } else {
          productName = 'Amazon Verified E-Commerce Item';
        }
      }
    } 
    // 2. Flipkart Parsing
    else if (host.includes('flipkart.') || host.includes('fkrt.')) {
      platform = 'Flipkart';

      // Extract PID: /p/itmXXXXXXXX or ?pid=XXXXX
      const pidMatch = pathname.match(/\/p\/(itm[a-zA-Z0-9]+)/i);
      if (pidMatch) {
        asinOrPid = pidMatch[1];
      } else {
        const searchPid = parsed.searchParams.get('pid');
        if (searchPid) asinOrPid = searchPid;
      }

      // Extract Product Title Slug: /product-title-slug/p/itm...
      const slugMatch = pathname.match(/\/([^\/]+)\/p\//i);
      if (slugMatch) {
        const rawSlug = slugMatch[1];
        productName = rawSlug
          .replace(/[-_+]/g, ' ')
          .replace(/[^a-zA-Z0-9 ]/g, '')
          .replace(/\s+/g, ' ')
          .trim();

        productName = productName
          .split(' ')
          .map(w => w.charAt(0).toUpperCase() + w.slice(1))
          .join(' ');
      }

      if (!productName) {
        productName = asinOrPid ? `Flipkart Retail Model (${asinOrPid})` : 'Flipkart Retail Product';
      }
    } 
    // 3. Generic E-Commerce
    else {
      platform = 'E-Commerce Marketplace';
      const segments = pathname.split('/').filter(s => s.length > 2);
      if (segments.length > 0) {
        productName = segments[segments.length - 1]
          .replace(/[-_+]/g, ' ')
          .replace(/\.[a-zA-Z0-9]+$/, '')
          .trim();
        productName = productName
          .split(' ')
          .map(w => w.charAt(0).toUpperCase() + w.slice(1))
          .join(' ');
      } else {
        productName = 'Omnichannel E-Commerce Item';
      }
    }

    // Determine category
    const lowerName = productName.toLowerCase();
    let category: ProductCategoryType = 'Smart Electronics';
    let estimatedPrice = 299.99;

    if (
      lowerName.includes('headphone') || lowerName.includes('earbud') || lowerName.includes('audio') || 
      lowerName.includes('speaker') || lowerName.includes('sound')
    ) {
      category = 'Smart Electronics';
      estimatedPrice = 249.00;
    } else if (
      lowerName.includes('iphone') || lowerName.includes('phone') || lowerName.includes('galaxy') || 
      lowerName.includes('pixel') || lowerName.includes('mobile') || lowerName.includes('oneplus')
    ) {
      category = 'Smart Electronics';
      estimatedPrice = 799.00;
    } else if (
      lowerName.includes('laptop') || lowerName.includes('macbook') || lowerName.includes('dell') || 
      lowerName.includes('thinkpad') || lowerName.includes('monitor')
    ) {
      category = 'Smart Electronics';
      estimatedPrice = 999.00;
    } else if (
      lowerName.includes('watch') || lowerName.includes('fitness') || lowerName.includes('band') || 
      lowerName.includes('tracker')
    ) {
      category = 'Fitness & Health';
      estimatedPrice = 149.00;
    } else if (
      lowerName.includes('purifier') || lowerName.includes('light') || lowerName.includes('vacuum') || 
      lowerName.includes('bottle') || lowerName.includes('living') || lowerName.includes('kitchen')
    ) {
      category = 'Home & Living';
      estimatedPrice = 129.00;
    }

    return {
      isEcommerce: true,
      platform,
      productName,
      asinOrPid,
      category,
      estimatedPrice
    };
  } catch (err) {
    return {
      isEcommerce: false,
      platform: 'Web Stream',
      productName: 'Web Telemetry Item',
      asinOrPid: '',
      category: 'Smart Electronics',
      estimatedPrice: 199.99
    };
  }
}

export function generateEcommerceMinedRecords(url: string): { info: ParsedEcommerceInfo; records: DataRecord[] } {
  const info = parseEcommerceProduct(url);
  const pName = info.productName;
  const pPlatform = info.platform;
  const price = info.estimatedPrice;
  const category = info.category;

  const reviewers = [
    { name: "Aarav Sharma", loc: "Bengaluru, IN" },
    { name: "Priya Nair", loc: "Kochi, IN" },
    { name: "Rohan Mehta", loc: "Mumbai, IN" },
    { name: "Ananya Deshmukh", loc: "Pune, IN" },
    { name: "Vikram Patel", loc: "Ahmedabad, IN" },
    { name: "Sneha Rao", loc: "Hyderabad, IN" },
    { name: "Karthik Iyer", loc: "Chennai, IN" },
    { name: "Neha Gupta", loc: "Delhi, IN" },
    { name: "Aditya Verma", loc: "Noida, IN" },
    { name: "Meera Krishnan", loc: "Coimbatore, IN" },
    { name: "Rahul Mukherjee", loc: "Kolkata, IN" },
    { name: "Divya Joshi", loc: "Indore, IN" },
    { name: "Siddharth Das", loc: "Bhubaneswar, IN" },
    { name: "Pooja Hegde", loc: "Mangaluru, IN" },
    { name: "Manish Chawla", loc: "Chandigarh, IN" },
    { name: "Kavita Reddy", loc: "Visakhapatnam, IN" },
    { name: "Arun Sundaram", loc: "Madurai, IN" },
    { name: "Deepak Saini", loc: "Jaipur, IN" },
    { name: "Swati Bhatt", loc: "Surat, IN" },
    { name: "Gaurav Sen", loc: "Gurugram, IN" },
    { name: "Tanvi Kulkarni", loc: "Nagpur, IN" },
    { name: "Harish Pillai", loc: "Thiruvananthapuram, IN" },
    { name: "Bhavna Mishra", loc: "Lucknow, IN" },
    { name: "Varun Bajaj", loc: "Ludhiana, IN" },
    { name: "Shreya Ghoshal", loc: "Vadodara, IN" },
    { name: "Nitin Rastogi", loc: "Kanpur, IN" },
    { name: "Anjali Saxena", loc: "Ghaziabad, IN" },
    { name: "Karan Malhotra", loc: "Amritsar, IN" },
    { name: "Shruti Sinha", loc: "Patna, IN" },
    { name: "Rajeshwar Rao", loc: "Warangal, IN" }
  ];

  // Tailored review templates
  const reviewTemplates = [
    { rating: 5, sentiment: 'Positive' as SentimentType, pol: 0.92, text: `Absolutely blown away by the phenomenal performance and build quality of ${pName}! Delivered in pristine packaging within 24 hours via ${pPlatform}. Exceeded all expectations.` },
    { rating: 5, sentiment: 'Positive' as SentimentType, pol: 0.88, text: `Genuine ${pPlatform} verified purchase. ${pName} has outstanding battery longevity and premium tactile ergonomics. Highly recommended to anyone looking for top-tier reliability!` },
    { rating: 5, sentiment: 'Positive' as SentimentType, pol: 0.95, text: `Five stars without hesitation! Seamless pairing, whisper-quiet operation, and vivid responsiveness on ${pName}. Best purchase made this festive season.` },
    { rating: 5, sentiment: 'Positive' as SentimentType, pol: 0.89, text: `Super clean finish and great value for the price. I compared multiple alternatives on ${pPlatform} before buying ${pName}, and this clearly wins hands down.` },
    { rating: 5, sentiment: 'Positive' as SentimentType, pol: 0.91, text: `Flawless engineering on ${pName}. The tactile feel and hardware responsiveness are next level. ${pPlatform} superfast delivery made it even better!` },
    { rating: 4, sentiment: 'Positive' as SentimentType, pol: 0.72, text: `Very satisfied with ${pName}. High build standard and intuitive controls. Deducted one star only because the outer cardboard box had a small crease upon delivery.` },
    { rating: 4, sentiment: 'Positive' as SentimentType, pol: 0.68, text: `Solid daily driver. ${pName} functions exactly as advertised in the specification sheet. Firmware companion app took a couple of minutes to set up, but smooth since.` },
    { rating: 4, sentiment: 'Positive' as SentimentType, pol: 0.75, text: `Great battery life and premium aesthetics on ${pName}. Sound and thermal management are very well balanced for prolonged heavy sessions.` },
    { rating: 4, sentiment: 'Positive' as SentimentType, pol: 0.70, text: `Impressive benchmark metrics. ${pName} handles multi-tasking and daily wear without any hiccups. Would happily buy again from ${pPlatform}.` },
    { rating: 3, sentiment: 'Neutral' as SentimentType, pol: 0.05, text: `Average experience with ${pName}. The hardware itself is functional, but the companion application is slightly clunky and lacks custom EQ presets.` },
    { rating: 3, sentiment: 'Neutral' as SentimentType, pol: 0.12, text: `A standard option in this price tier. ${pName} meets basic expectations, but you can find similar features in competitor models for slightly less.` },
    { rating: 3, sentiment: 'Neutral' as SentimentType, pol: -0.05, text: `Decent product, but delivery via ${pPlatform} was delayed by two days. ${pName} works fine once unboxed, though customer support was slow to provide tracking updates.` },
    { rating: 2, sentiment: 'Negative' as SentimentType, pol: -0.65, text: `Frequent Bluetooth connectivity drops and pairing latency with ${pName}. Expected much better stability given the premium price tag. Filing for replacement.` },
    { rating: 2, sentiment: 'Negative' as SentimentType, pol: -0.72, text: `Battery degradation is noticeable within 3 weeks of intensive use on ${pName}. The device heats up moderately while charging. Customer support was unhelpful.` },
    { rating: 1, sentiment: 'Negative' as SentimentType, pol: -0.92, text: `Extremely disappointing. Shipping was delayed and ${pName} arrived with physical cosmetic scuffs on the housing. Requested immediate refund from ${pPlatform} customer care.` },
    { rating: 5, sentiment: 'Positive' as SentimentType, pol: 0.94, text: `Spectacular display and crisp acoustics on ${pName}! Worth every single rupee. Authentic serial number verified on brand warranty portal.` },
    { rating: 5, sentiment: 'Positive' as SentimentType, pol: 0.86, text: `Upgraded from a 3-year-old gadget to ${pName} and the speed leap is massive. Sleek design, lightweight, and durable build.` },
    { rating: 4, sentiment: 'Positive' as SentimentType, pol: 0.65, text: `Good overall experience with ${pName}. High resolution, minimal latency, and comfortable ergonomics for long work shifts.` },
    { rating: 1, sentiment: 'Negative' as SentimentType, pol: -0.88, text: `Product stopped turning on after the first OTA firmware update. ${pPlatform} replacement process took 5 days. Very frustrating experience.` },
    { rating: 5, sentiment: 'Positive' as SentimentType, pol: 0.90, text: `Love this product! ${pName} makes everyday tasks smooth and enjoyable. Premium packaging and lightning-fast dispatch.` },
    { rating: 4, sentiment: 'Positive' as SentimentType, pol: 0.74, text: `Very capable device. ${pName} delivers consistent throughput and great battery efficiency. Recommended for professionals.` },
    { rating: 3, sentiment: 'Neutral' as SentimentType, pol: 0.00, text: `Satisfactory purchase. ${pName} does its core job, but build materials feel slightly plasticky compared to metal alternatives.` },
    { rating: 5, sentiment: 'Positive' as SentimentType, pol: 0.93, text: `Five stars for ${pName}! Excellent microphone clarity, deep bass, and comfortable fit. Best purchase on ${pPlatform} this year.` },
    { rating: 2, sentiment: 'Negative' as SentimentType, pol: -0.60, text: `Charging speed is much slower than advertised on ${pName}. Took over 3.5 hours for full charge. Consider alternative models.` },
    { rating: 5, sentiment: 'Positive' as SentimentType, pol: 0.87, text: `Crystal clear performance. ${pName} exceeded all benchmarks in our office tests. A+ quality and fast delivery.` },
    { rating: 4, sentiment: 'Positive' as SentimentType, pol: 0.71, text: `Happy with ${pName}. Looks elegant on desk and performs reliably throughout 10-hour work days.` },
    { rating: 5, sentiment: 'Positive' as SentimentType, pol: 0.96, text: `Perfection in a box! ${pName} is worth every penny. Incredible attention to detail by the engineering team.` },
    { rating: 3, sentiment: 'Neutral' as SentimentType, pol: 0.08, text: `Middle-of-the-road performance. ${pName} is okay for casual use, but power users might hit hardware limitations.` },
    { rating: 5, sentiment: 'Positive' as SentimentType, pol: 0.89, text: `Instant recommendation! ${pName} works seamlessly across Mac, Windows, and Android ecosystems without driver hassles.` },
    { rating: 1, sentiment: 'Negative' as SentimentType, pol: -0.85, text: `Defective unit received on ${pPlatform}. Left ear / sensor channel was dead upon unboxing. Awaiting courier return pickup.` }
  ];

  const now = new Date('2026-11-23T09:40:00Z').getTime();

  const records: DataRecord[] = reviewTemplates.map((tmpl, idx) => {
    const revUser = reviewers[idx % reviewers.length];
    const isConverted = tmpl.rating >= 4;
    const isBounced = tmpl.rating <= 2 && Math.random() < 0.4;
    const cartVal = isConverted ? price : 0;
    const pageViews = isConverted ? Math.floor(Math.random() * 6) + 4 : tmpl.rating <= 2 ? Math.floor(Math.random() * 3) + 1 : 3;
    const clicks = pageViews * 3 + Math.floor(Math.random() * 5);
    const dwellSec = isConverted ? Math.floor(Math.random() * 240) + 180 : Math.floor(Math.random() * 120) + 45;

    const trafficSources: TrafficSourceType[] = [
      'Direct Navigation',
      'Organic Search',
      'Social Media',
      'Email Referral',
      'Paid Ads'
    ];
    const trafficSource = trafficSources[idx % trafficSources.length];

    const customerSegment: CustomerSegmentType = 
      isConverted ? (tmpl.rating === 5 ? 'High-Value Loyalists' : 'New Prospects')
      : tmpl.rating <= 2 ? 'At-Risk Casuals' : 'Price-Sensitive Explorers';

    const timestamp = new Date(now - idx * 4 * 3600 * 1000).toISOString();
    const cleanText = tmpl.text.toLowerCase().trim();

    return {
      id: `MINE-ECOM-${idx + 1}`,
      customerId: `CUST-ECOM-${1000 + idx}`,
      customerName: revUser.name,
      source: 'Product Review' as DataSourceType,
      category,
      product: pName,
      text: tmpl.text,
      cleanText,
      timestamp,
      rating: tmpl.rating,
      sentiment: tmpl.sentiment,
      sentimentConfidence: 0.94,
      polarityScore: tmpl.pol,
      pageViews,
      clicks,
      sessionDurationSec: dwellSec,
      bounced: isBounced,
      converted: isConverted,
      cartValue: cartVal,
      trafficSource,
      pagePath: isConverted 
        ? `${pPlatform.toLowerCase()}.in/search -> /product/${info.asinOrPid || 'view'} -> /verified-reviews -> /checkout -> /order-confirmation`
        : `${pPlatform.toLowerCase()}.in/product/${info.asinOrPid || 'view'} -> /reviews`,
      customerSegment,
      coOccurringInterests: [pName, 'Verified Purchase', info.asinOrPid || 'E-Commerce'],
      status: 'clean'
    };
  });

  return { info, records };
}
