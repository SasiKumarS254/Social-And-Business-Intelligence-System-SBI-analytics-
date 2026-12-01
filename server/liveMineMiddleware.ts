import type { IncomingMessage, ServerResponse } from 'node:http';
import type { Plugin, ViteDevServer, PreviewServer } from 'vite';

const BROWSER_HEADERS: Record<string, string> = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
  'Accept-Language': 'en-US,en;q=0.9',
};

function sendJson(res: ServerResponse, status: number, body: unknown): void {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}

function isBlockedHostname(hostname: string): boolean {
  const h = hostname.toLowerCase();
  if (
    h === 'localhost' ||
    h === '127.0.0.1' ||
    h === '0.0.0.0' ||
    h === '::1' ||
    h.endsWith('.local') ||
    h.endsWith('.internal')
  ) {
    return true;
  }
  if (/^(10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.)/.test(h)) {
    return true;
  }
  return false;
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_m, dec) => String.fromCharCode(Number(dec)))
    .replace(/\s+/g, ' ')
    .trim();
}

function stripTags(html: string): string {
  const unwrapped = html.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1');
  return decodeHtmlEntities(unwrapped.replace(/<[^>]+>/g, ' '));
}

function extractMetaTag(html: string, key: string): string {
  const re1 = new RegExp(
    `<meta[^>]+(?:name|property)=["']${key}["'][^>]+content=["']([^"']+)["']`,
    'i'
  );
  const re2 = new RegExp(
    `<meta[^>]+content=["']([^"']+)["'][^>]+(?:name|property)=["']${key}["']`,
    'i'
  );
  const match = html.match(re1) || html.match(re2);
  return match ? decodeHtmlEntities(match[1]) : '';
}

function extractRssOrAtom(xml: string) {
  const feedTitleMatch = xml.match(/<channel>[\s\S]*?<title>([\s\S]*?)<\/title>/i) || xml.match(/<feed[^>]*>[\s\S]*?<title[^>]*>([\s\S]*?)<\/title>/i);
  const feedTitle = feedTitleMatch ? stripTags(feedTitleMatch[1]) : 'Live Web Feed';

  const items: Array<{
    title: string;
    link: string;
    description: string;
    pubDate: string;
    author: string;
    categories: string[];
  }> = [];

  const itemRegex = /<(?:item|entry)\b[^>]*>([\s\S]*?)<\/(?:item|entry)>/gi;
  let match: RegExpExecArray | null;
  while ((match = itemRegex.exec(xml)) !== null && items.length < 50) {
    const block = match[1];
    const title = (block.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '').trim();
    const desc =
      block.match(/<description[^>]*>([\s\S]*?)<\/description>/i)?.[1] ??
      block.match(/<summary[^>]*>([\s\S]*?)<\/summary>/i)?.[1] ??
      block.match(/<content[^>]*>([\s\S]*?)<\/content>/i)?.[1] ??
      '';
    const linkMatch =
      block.match(/<link[^>]+href=["']([^"']+)["']/i)?.[1] ??
      block.match(/<link[^>]*>([\s\S]*?)<\/link>/i)?.[1] ??
      '';
    const pubDate =
      block.match(/<(?:pubDate|published|updated|dc:date)[^>]*>([\s\S]*?)<\/(?:pubDate|published|updated|dc:date)>/i)?.[1] ??
      '';
    const author =
      block.match(/<(?:dc:creator|author|name)[^>]*>([\s\S]*?)<\/(?:dc:creator|author|name)>/i)?.[1] ??
      '';

    const cats: string[] = [];
    const catRegex = /<category[^>]*>([\s\S]*?)<\/category>/gi;
    let cm: RegExpExecArray | null;
    while ((cm = catRegex.exec(block)) !== null) {
      const cleaned = stripTags(cm[1]);
      if (cleaned) cats.push(cleaned);
    }

    const cleanTitle = stripTags(title);
    const cleanDesc = stripTags(desc);
    if (cleanTitle || cleanDesc) {
      items.push({
        title: cleanTitle,
        link: stripTags(linkMatch),
        description: cleanDesc || cleanTitle,
        pubDate: stripTags(pubDate),
        author: stripTags(author) || 'Editorial Contributor',
        categories: cats,
      });
    }
  }

  return { feedTitle, items };
}

function extractHtmlPayload(html: string, finalUrl: string) {
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? stripTags(titleMatch[1]) : new URL(finalUrl).hostname;
  const description =
    extractMetaTag(html, 'og:description') ||
    extractMetaTag(html, 'description') ||
    '';
  const siteName =
    extractMetaTag(html, 'og:site_name') ||
    new URL(finalUrl).hostname.replace(/^www\./i, '');

  const jsonLdItems: unknown[] = [];
  const ldRegex = /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let ldMatch: RegExpExecArray | null;
  while ((ldMatch = ldRegex.exec(html)) !== null) {
    try {
      const parsed = JSON.parse(ldMatch[1].trim());
      if (Array.isArray(parsed)) {
        jsonLdItems.push(...parsed);
      } else {
        jsonLdItems.push(parsed);
      }
    } catch {
      // Ignore malformed JSON-LD script blocks
    }
  }

  // Remove non-content tags before extracting readable text blocks
  const cleanedHtml = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<nav[\s\S]*?<\/nav>/gi, ' ')
    .replace(/<footer[\s\S]*?<\/footer>/gi, ' ');

  const seen = new Set<string>();
  const blocks: Array<{ heading: string; text: string }> = [];
  let currentHeading = title;

  const tagRegex = /<(h1|h2|h3|p|li|blockquote)\b[^>]*>([\s\S]*?)<\/\1>/gi;
  let tm: RegExpExecArray | null;
  while ((tm = tagRegex.exec(cleanedHtml)) !== null && blocks.length < 45) {
    const tag = tm[1].toLowerCase();
    const text = stripTags(tm[2]);
    if (!text) continue;

    if (tag === 'h1' || tag === 'h2' || tag === 'h3') {
      if (text.length >= 4 && text.length <= 160) {
        currentHeading = text;
      }
      continue;
    }

    if (text.length >= 40 && !seen.has(text)) {
      seen.add(text);
      blocks.push({
        heading: currentHeading,
        text: text.slice(0, 600),
      });
    }
  }

  return { title, description, siteName, jsonLdItems, blocks };
}

function isAntiBotResponse(status: number, html: string): boolean {
  if (status === 403 || status === 429 || status === 503) return true;
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const titleLower = titleMatch ? titleMatch[1].toLowerCase() : '';
  if (
    titleLower.includes('just a moment') ||
    titleLower.includes('attention required') ||
    titleLower.includes('access denied') ||
    titleLower.includes('robot check') ||
    titleLower.includes('captcha')
  ) {
    return true;
  }
  const headSlice = html.slice(0, 6000).toLowerCase();
  return (
    headSlice.includes('cf-browser-verification') ||
    headSlice.includes('verify you are human') ||
    headSlice.includes('validatecaptcha')
  );
}

async function handleAppStoreUrl(parsedUrl: URL) {
  const idMatch = parsedUrl.pathname.match(/\/id(\d+)/i);
  if (!idMatch) return null;
  const appId = idMatch[1];
  const countryMatch = parsedUrl.pathname.match(/^\/([a-z]{2})\//i);
  const country = countryMatch ? countryMatch[1].toLowerCase() : 'us';

  const lookupRes = await fetch(
    `https://itunes.apple.com/lookup?id=${appId}&country=${country}`,
    { headers: BROWSER_HEADERS, signal: AbortSignal.timeout(10000) }
  );
  const lookupJson = (lookupRes.ok ? await lookupRes.json() : {}) as {
    results?: Array<{ trackName?: string; primaryGenreName?: string; price?: number; sellerName?: string }>;
  };
  let appMeta = lookupJson.results?.[0];
  if (!appMeta) {
    const globalLookup = await fetch(`https://itunes.apple.com/lookup?id=${appId}`, {
      headers: BROWSER_HEADERS,
      signal: AbortSignal.timeout(10000),
    });
    if (globalLookup.ok) {
      const gj = (await globalLookup.json()) as typeof lookupJson;
      appMeta = gj.results?.[0];
    }
  }

  const candidateFeeds = [
    `https://itunes.apple.com/rss/customerreviews/id=${appId}/sortBy=mostRecent/json`,
    `https://itunes.apple.com/${country}/rss/customerreviews/id=${appId}/sortBy=mostRecent/json`,
    `https://itunes.apple.com/us/rss/customerreviews/id=${appId}/sortBy=mostRecent/json`,
  ];

  for (const feedUrl of candidateFeeds) {
    const revRes = await fetch(feedUrl, {
      headers: BROWSER_HEADERS,
      signal: AbortSignal.timeout(10000),
    });
    if (!revRes.ok) continue;
    const revJson = (await revRes.json()) as { feed?: { entry?: unknown } };
    const entries = revJson.feed?.entry;
    const entryList = Array.isArray(entries) ? entries : entries ? [entries] : [];
    if (entryList.length > 0) {
      return {
        ok: true,
        sourceKind: 'appstore',
        finalUrl: feedUrl,
        appMeta: appMeta ?? { trackName: `App #${appId}`, primaryGenreName: 'Software' },
        entries: entryList,
      };
    }
  }

  return null;
}

async function handleHackerNewsUrl(parsedUrl: URL) {
  const itemId = parsedUrl.searchParams.get('id');
  const apiUrl = itemId
    ? `https://hn.algolia.com/api/v1/items/${encodeURIComponent(itemId)}`
    : 'https://hn.algolia.com/api/v1/search?tags=front_page&hitsPerPage=35';

  const res = await fetch(apiUrl, {
    headers: BROWSER_HEADERS,
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) {
    throw new Error(`Hacker News API returned HTTP ${res.status}`);
  }
  const data = await res.json();
  return {
    ok: true,
    sourceKind: itemId ? 'hackernews-item' : 'hackernews-feed',
    finalUrl: apiUrl,
    data,
  };
}

async function handleGitHubUrl(parsedUrl: URL) {
  const parts = parsedUrl.pathname.split('/').filter(Boolean);
  if (parts.length < 2) return null;
  const owner = parts[0];
  const repo = parts[1].replace(/\.git$/i, '');

  const headers = {
    ...BROWSER_HEADERS,
    Accept: 'application/vnd.github+json',
  };

  const [repoRes, issuesRes] = await Promise.all([
    fetch(`https://api.github.com/repos/${owner}/${repo}`, {
      headers,
      signal: AbortSignal.timeout(10000),
    }),
    fetch(`https://api.github.com/repos/${owner}/${repo}/issues?state=all&per_page=35`, {
      headers,
      signal: AbortSignal.timeout(10000),
    }),
  ]);

  if (!issuesRes.ok) {
    throw new Error(`GitHub API returned HTTP ${issuesRes.status} for ${owner}/${repo}`);
  }

  const repoMeta = repoRes.ok ? await repoRes.json() : { full_name: `${owner}/${repo}` };
  const issues = await issuesRes.json();

  return {
    ok: true,
    sourceKind: 'github',
    finalUrl: `https://github.com/${owner}/${repo}`,
    repoMeta,
    issues,
  };
}

async function handleStackOverflowUrl(parsedUrl: URL) {
  const tagMatch = parsedUrl.pathname.match(/\/questions\/tagged\/([^/]+)/i);
  const qMatch = parsedUrl.pathname.match(/\/questions\/(\d+)/i);

  let apiUrl =
    'https://api.stackexchange.com/2.3/questions?order=desc&sort=hot&site=stackoverflow&pagesize=30&filter=withbody';

  if (qMatch) {
    apiUrl = `https://api.stackexchange.com/2.3/questions/${qMatch[1]}/answers?order=desc&sort=votes&site=stackoverflow&pagesize=30&filter=withbody`;
  } else if (tagMatch) {
    apiUrl = `https://api.stackexchange.com/2.3/questions?order=desc&sort=activity&tagged=${encodeURIComponent(
      tagMatch[1]
    )}&site=stackoverflow&pagesize=30&filter=withbody`;
  }

  const res = await fetch(apiUrl, {
    headers: BROWSER_HEADERS,
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) {
    throw new Error(`StackOverflow API returned HTTP ${res.status}`);
  }
  const data = (await res.json()) as { items?: unknown[] };
  return {
    ok: true,
    sourceKind: qMatch ? 'stackoverflow-answers' : 'stackoverflow-questions',
    finalUrl: apiUrl,
    items: data.items ?? [],
  };
}

async function handleMineRequest(req: IncomingMessage, res: ServerResponse): Promise<void> {
  try {
    const reqUrl = new URL(req.url || '/', 'http://localhost');
    const targetParam = reqUrl.searchParams.get('url');

    if (!targetParam) {
      sendJson(res, 400, { ok: false, message: 'Missing required "url" query parameter.' });
      return;
    }

    let parsedTarget: URL;
    try {
      parsedTarget = new URL(targetParam);
    } catch {
      sendJson(res, 400, { ok: false, message: 'Invalid URL format.' });
      return;
    }

    if (parsedTarget.protocol !== 'http:' && parsedTarget.protocol !== 'https:') {
      sendJson(res, 400, { ok: false, message: 'Only HTTP and HTTPS protocols are supported.' });
      return;
    }

    if (isBlockedHostname(parsedTarget.hostname)) {
      sendJson(res, 403, { ok: false, message: 'Local or private network addresses cannot be mined.' });
      return;
    }

    const host = parsedTarget.hostname.toLowerCase();

    // 1. Specialized adapters for real public web sources
    if (host.includes('apps.apple.com')) {
      const payload = await handleAppStoreUrl(parsedTarget);
      if (payload) {
        sendJson(res, 200, payload);
        return;
      }
    }

    if (host === 'news.ycombinator.com') {
      const payload = await handleHackerNewsUrl(parsedTarget);
      sendJson(res, 200, payload);
      return;
    }

    if (host === 'github.com' || host === 'www.github.com') {
      const payload = await handleGitHubUrl(parsedTarget);
      if (payload) {
        sendJson(res, 200, payload);
        return;
      }
    }

    if (host.includes('stackoverflow.com')) {
      const payload = await handleStackOverflowUrl(parsedTarget);
      sendJson(res, 200, payload);
      return;
    }

    // 2. General live HTTP/HTTPS fetch for JSON APIs, RSS/Atom feeds, or open HTML pages
    const upstream = await fetch(parsedTarget.toString(), {
      headers: {
        ...BROWSER_HEADERS,
        Accept: 'application/json, application/rss+xml, application/xml, text/html;q=0.9, */*;q=0.8',
      },
      redirect: 'follow',
      signal: AbortSignal.timeout(12000),
    });

    const contentType = (upstream.headers.get('content-type') || '').toLowerCase();
    const rawBody = await upstream.text();

    if (isAntiBotResponse(upstream.status, rawBody)) {
      sendJson(res, 200, {
        ok: false,
        blocked: true,
        status: upstream.status,
        message: `${parsedTarget.hostname} blocked automated scraping (HTTP ${upstream.status} / anti-bot protection). Use an open API, RSS feed, App Store link, GitHub repo, Hacker News, or open HTML site.`,
      });
      return;
    }

    if (!upstream.ok) {
      sendJson(res, 200, {
        ok: false,
        status: upstream.status,
        message: `Target URL returned HTTP ${upstream.status} (${upstream.statusText}).`,
      });
      return;
    }

    const trimmed = rawBody.trim();

    if (
      contentType.includes('application/json') ||
      trimmed.startsWith('{') ||
      trimmed.startsWith('[')
    ) {
      try {
        const jsonData = JSON.parse(rawBody);
        sendJson(res, 200, {
          ok: true,
          sourceKind: 'json',
          finalUrl: upstream.url || parsedTarget.toString(),
          data: jsonData,
        });
        return;
      } catch {
        // Fall through to XML/HTML parsing if JSON parse fails
      }
    }

    if (
      contentType.includes('xml') ||
      contentType.includes('rss') ||
      contentType.includes('atom') ||
      trimmed.startsWith('<?xml') ||
      /<(?:rss|feed)\b/i.test(trimmed.slice(0, 500))
    ) {
      const rssData = extractRssOrAtom(rawBody);
      sendJson(res, 200, {
        ok: true,
        sourceKind: 'rss',
        finalUrl: upstream.url || parsedTarget.toString(),
        data: rssData,
      });
      return;
    }

    const htmlData = extractHtmlPayload(rawBody, upstream.url || parsedTarget.toString());
    sendJson(res, 200, {
      ok: true,
      sourceKind: 'html',
      finalUrl: upstream.url || parsedTarget.toString(),
      htmlData,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Live mining proxy failure.';
    sendJson(res, 500, { ok: false, message });
  }
}

export function liveWebMiningPlugin(): Plugin {
  const attachMiddleware = (server: ViteDevServer | PreviewServer) => {
    server.middlewares.use('/api/mine', (req, res, next) => {
      if (req.method !== 'GET') {
        next();
        return;
      }
      void handleMineRequest(req, res);
    });
  };

  return {
    name: 'sbi-live-web-mining-proxy',
    configureServer(server) {
      attachMiddleware(server);
    },
    configurePreviewServer(server) {
      attachMiddleware(server);
    },
  };
}
