// Multi-API Live Health News Aggregator Service
// Combines live APIs (Guardian, PubMed, GNews, NewsData.io, NewsAPI) with automatic failover.

import { BRAND_ASSETS } from '../data/mockData';

const KEYS_STORAGE = 'teztecch_news_api_keys_v1';
const ENABLED_STORAGE = 'teztecch_news_api_enabled_v1';

const MEDICAL_FALLBACK_IMAGES = [
  'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1000&q=80',
];

export const API_PROVIDERS = [
  {
    id: 'guardian',
    name: 'The Guardian Health API',
    badge: 'Guardian Live',
    freeInstant: true,
    signupUrl: 'https://open-platform.theguardian.com/access/',
    placeholder: 'Optional (uses official demo key "test" by default)',
    desc: 'Live global health, science & medicine journalism with thumbnails and full article text.',
  },
  {
    id: 'pubmed',
    name: 'PubMed / NIH Clinical API',
    badge: 'PubMed Live',
    freeInstant: true,
    signupUrl: 'https://www.ncbi.nlm.nih.gov/account/',
    placeholder: 'No key needed (optional NCBI key for higher rate limit)',
    desc: 'Real-time peer-reviewed medical research & clinical trials from the National Library of Medicine.',
  },
  {
    id: 'gnews',
    name: 'GNews India Health API',
    badge: 'GNews India',
    freeInstant: false,
    signupUrl: 'https://gnews.io/',
    placeholder: 'Paste your GNews API key (100 req/day free)',
    desc: 'Top Indian & global healthcare headlines ranked by Google News.',
  },
  {
    id: 'newsdata',
    name: 'NewsData.io Live API',
    badge: 'NewsData.io',
    freeInstant: false,
    signupUrl: 'https://newsdata.io/',
    placeholder: 'Paste your NewsData.io API key (pub_...)',
    desc: 'Real-time Indian health news & medical updates from the past 48 hours.',
  },
  {
    id: 'newsapi',
    name: 'NewsAPI.org Headlines',
    badge: 'NewsAPI Live',
    freeInstant: false,
    signupUrl: 'https://newsapi.org/',
    placeholder: 'Paste your NewsAPI.org key',
    desc: 'Live breaking health & biotech news across major international & Indian outlets.',
  },
];

export function getSavedApiKeys() {
  const envDefaults = {
    guardian: import.meta.env.VITE_GUARDIAN_API_KEY || '',
    pubmed: import.meta.env.VITE_PUBMED_API_KEY || '',
    gnews: import.meta.env.VITE_GNEWS_API_KEY || '',
    newsdata: import.meta.env.VITE_NEWSDATA_API_KEY || '',
    newsapi: import.meta.env.VITE_NEWSAPI_KEY || '',
  };
  try {
    const saved = JSON.parse(localStorage.getItem(KEYS_STORAGE) || '{}');
    return { ...envDefaults, ...saved };
  } catch {
    return envDefaults;
  }
}

export function saveApiKeys(keys) {
  try {
    localStorage.setItem(KEYS_STORAGE, JSON.stringify(keys));
  } catch {
    // ignore storage quota errors
  }
}

export function getEnabledProviders() {
  const defaults = {
    guardian: true,
    pubmed: true,
    gnews: true,
    newsdata: true,
    newsapi: true,
  };
  try {
    const saved = JSON.parse(localStorage.getItem(ENABLED_STORAGE) || '{}');
    return { ...defaults, ...saved };
  } catch {
    return defaults;
  }
}

export function saveEnabledProviders(enabledMap) {
  try {
    localStorage.setItem(ENABLED_STORAGE, JSON.stringify(enabledMap));
  } catch {
    // ignore
  }
}

function estimateReadTime(text = '') {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(2, Math.min(8, Math.round(words / 180) || 3));
  return `${mins} min read`;
}

function formatDate(dateStr) {
  try {
    const d = new Date(dateStr);
    if (Number.isNaN(d.getTime())) return 'Live Today';
    return new Intl.DateTimeFormat('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(d);
  } catch {
    return 'Live Today';
  }
}

function stripHtml(raw = '') {
  return raw.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

async function fetchWithTimeout(url, timeoutMs = 7500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

// 1. The Guardian Open Platform API (works immediately with 'test' or custom key)
async function fetchGuardian(topicQuery, apiKey) {
  const key = apiKey?.trim() || 'test';
  const q = topicQuery ? `${topicQuery} health` : 'health medicine hospital';
  const url = `https://content.guardianapis.com/search?q=${encodeURIComponent(
    q
  )}&section=society|science|lifeandstyle&order-by=newest&page-size=6&show-fields=thumbnail,trailText,bodyText,byline&api-key=${encodeURIComponent(
    key
  )}`;
  const data = await fetchWithTimeout(url);
  const results = data?.response?.results || [];
  return results.map((item, idx) => {
    const excerpt = stripHtml(item.fields?.trailText || item.webTitle);
    const fullBody = stripHtml(item.fields?.bodyText || excerpt);
    return {
      id: `live-guardian-${item.id || idx}`,
      type: 'Live API Feed',
      category: item.sectionName || 'Global Health',
      date: formatDate(item.webPublicationDate),
      publishedTs: new Date(item.webPublicationDate || Date.now()).getTime(),
      hospital: 'The Guardian Health Desk',
      source: 'The Guardian',
      providerId: 'guardian',
      providerBadge: 'Guardian Live',
      author: item.fields?.byline || 'Health & Science Desk',
      title: item.webTitle,
      excerpt: excerpt.slice(0, 170) + (excerpt.length > 170 ? '…' : ''),
      content: fullBody.slice(0, 1400) + (fullBody.length > 1400 ? '…' : ''),
      image:
        item.fields?.thumbnail ||
        MEDICAL_FALLBACK_IMAGES[idx % MEDICAL_FALLBACK_IMAGES.length],
      url: item.webUrl,
      isLive: true,
      readTime: estimateReadTime(fullBody),
    };
  });
}

// 2. NCBI PubMed E-Utilities API (zero API key required, live peer-reviewed clinical studies)
async function fetchPubMed(topicQuery, apiKey) {
  const term = topicQuery
    ? `${topicQuery} clinical[Title/Abstract]`
    : 'cardiology OR oncology OR robotic surgery OR stroke[Title/Abstract]';
  const keyParam = apiKey?.trim()
    ? `&api_key=${encodeURIComponent(apiKey.trim())}`
    : '';

  const searchUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=${encodeURIComponent(
    term
  )}&retmax=5&sort=date&retmode=json${keyParam}`;
  const searchData = await fetchWithTimeout(searchUrl);
  const ids = searchData?.esearchresult?.idlist || [];
  if (ids.length === 0) return [];

  const summaryUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&id=${ids.join(
    ','
  )}&retmode=json${keyParam}`;
  const summaryData = await fetchWithTimeout(summaryUrl);
  const resultMap = summaryData?.result || {};

  return ids
    .map((pmid, idx) => {
      const rec = resultMap[pmid];
      if (!rec || !rec.title) return null;
      const authors = (rec.authors || [])
        .slice(0, 2)
        .map((a) => a.name)
        .join(', ');
      const journal = rec.fulljournalname || rec.source || 'PubMed Clinical Journal';
      const cleanTitle = rec.title.replace(/\.$/, '');
      const excerpt = `Published in ${journal}. Peer-reviewed clinical findings indexed on NCBI PubMed (PMID: ${pmid}).`;
      return {
        id: `live-pubmed-${pmid}`,
        type: 'Live API Feed',
        category: 'Clinical Research',
        date: formatDate(rec.pubdate || rec.sortpubdate),
        publishedTs: new Date(rec.sortpubdate || Date.now()).getTime(),
        hospital: journal,
        source: 'PubMed / NIH',
        providerId: 'pubmed',
        providerBadge: 'PubMed Live',
        author: authors ? `${authors} et al.` : 'Clinical Research Team',
        title: cleanTitle,
        excerpt,
        content: `${excerpt} This study examines current diagnostic and therapeutic protocols relevant to specialist practice. Open the official PubMed citation below to review full methodology, cohort outcomes, and DOI reference.`,
        image: MEDICAL_FALLBACK_IMAGES[(idx + 2) % MEDICAL_FALLBACK_IMAGES.length],
        url: `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`,
        isLive: true,
        readTime: '4 min read',
      };
    })
    .filter(Boolean);
}

// 3. GNews API (India Health Headlines)
async function fetchGNews(topicQuery, apiKey) {
  const key = apiKey?.trim();
  if (!key) return null;
  const endpoint = topicQuery
    ? `https://gnews.io/api/v4/search?q=${encodeURIComponent(
        `${topicQuery} health`
      )}&lang=en&country=in&max=6&apikey=${encodeURIComponent(key)}`
    : `https://gnews.io/api/v4/top-headlines?category=health&lang=en&country=in&max=6&apikey=${encodeURIComponent(
        key
      )}`;

  const data = await fetchWithTimeout(endpoint);
  const articles = data?.articles || [];
  return articles.map((a, idx) => ({
    id: `live-gnews-${idx}-${a.publishedAt}`,
    type: 'Live API Feed',
    category: 'India Health News',
    date: formatDate(a.publishedAt),
    publishedTs: new Date(a.publishedAt || Date.now()).getTime(),
    hospital: a.source?.name || 'GNews India',
    source: a.source?.name || 'GNews',
    providerId: 'gnews',
    providerBadge: 'GNews India',
    author: a.source?.name || 'Health Correspondent',
    title: a.title,
    excerpt: a.description || a.title,
    content: a.content || a.description || a.title,
    image: a.image || BRAND_ASSETS.newsArticleImg,
    url: a.url,
    isLive: true,
    readTime: estimateReadTime(a.content || a.description),
  }));
}

// 4. NewsData.io API (Latest Health News India)
async function fetchNewsData(topicQuery, apiKey) {
  const key = apiKey?.trim();
  if (!key) return null;
  const qParam = topicQuery ? `&q=${encodeURIComponent(topicQuery)}` : '';
  const url = `https://newsdata.io/api/1/latest?apikey=${encodeURIComponent(
    key
  )}&category=health&language=en&country=in${qParam}`;
  const data = await fetchWithTimeout(url);
  const results = data?.results || [];
  return results.slice(0, 6).map((a, idx) => ({
    id: `live-newsdata-${a.article_id || idx}`,
    type: 'Live API Feed',
    category: 'Live Health Wire',
    date: formatDate(a.pubDate),
    publishedTs: new Date(a.pubDate || Date.now()).getTime(),
    hospital: a.source_name || a.source_id || 'NewsData India',
    source: a.source_name || 'NewsData.io',
    providerId: 'newsdata',
    providerBadge: 'NewsData.io',
    author: (a.creator && a.creator[0]) || a.source_name || 'Medical Wire',
    title: a.title,
    excerpt: (a.description || a.title).slice(0, 180),
    content: a.content && a.content !== 'ONLY AVAILABLE IN PAID PLANS'
      ? a.content
      : a.description || a.title,
    image: a.image_url || MEDICAL_FALLBACK_IMAGES[idx % MEDICAL_FALLBACK_IMAGES.length],
    url: a.link,
    isLive: true,
    readTime: estimateReadTime(a.description || ''),
  }));
}

// 5. NewsAPI.org
async function fetchNewsApiOrg(topicQuery, apiKey) {
  const key = apiKey?.trim();
  if (!key) return null;
  const url = topicQuery
    ? `https://newsapi.org/v2/everything?q=${encodeURIComponent(
        `${topicQuery} healthcare`
      )}&language=en&sortBy=publishedAt&pageSize=6&apiKey=${encodeURIComponent(key)}`
    : `https://newsapi.org/v2/top-headlines?category=health&language=en&pageSize=6&apiKey=${encodeURIComponent(
        key
      )}`;
  const data = await fetchWithTimeout(url);
  const articles = (data?.articles || []).filter(
    (a) => a.title && a.title !== '[Removed]'
  );
  return articles.map((a, idx) => ({
    id: `live-newsapi-${idx}-${a.publishedAt}`,
    type: 'Live API Feed',
    category: 'Global Medical Wire',
    date: formatDate(a.publishedAt),
    publishedTs: new Date(a.publishedAt || Date.now()).getTime(),
    hospital: a.source?.name || 'NewsAPI',
    source: a.source?.name || 'NewsAPI.org',
    providerId: 'newsapi',
    providerBadge: 'NewsAPI Live',
    author: a.author || a.source?.name || 'NewsAPI Desk',
    title: a.title,
    excerpt: a.description || a.title,
    content: a.content || a.description || a.title,
    image: a.urlToImage || MEDICAL_FALLBACK_IMAGES[(idx + 1) % MEDICAL_FALLBACK_IMAGES.length],
    url: a.url,
    isLive: true,
    readTime: estimateReadTime(a.content || a.description),
  }));
}

export async function fetchAllLiveHealthNews({ topic = '', keys, enabled }) {
  const activeKeys = keys || getSavedApiKeys();
  const activeEnabled = enabled || getEnabledProviders();
  const cleanTopic = topic === 'All Topics' ? '' : topic;

  const jobs = [
    { id: 'guardian', run: () => fetchGuardian(cleanTopic, activeKeys.guardian) },
    { id: 'pubmed', run: () => fetchPubMed(cleanTopic, activeKeys.pubmed) },
    { id: 'gnews', run: () => fetchGNews(cleanTopic, activeKeys.gnews) },
    { id: 'newsdata', run: () => fetchNewsData(cleanTopic, activeKeys.newsdata) },
    { id: 'newsapi', run: () => fetchNewsApiOrg(cleanTopic, activeKeys.newsapi) },
  ];

  const statuses = {};
  const aggregated = [];

  await Promise.all(
    jobs.map(async (job) => {
      if (!activeEnabled[job.id]) {
        statuses[job.id] = { state: 'disabled', count: 0, msg: 'Paused' };
        return;
      }

      const providerMeta = API_PROVIDERS.find((p) => p.id === job.id);
      if (!providerMeta.freeInstant && !activeKeys[job.id]?.trim()) {
        statuses[job.id] = { state: 'needs_key', count: 0, msg: 'Add API Key' };
        return;
      }

      try {
        const items = await job.run();
        if (items && items.length > 0) {
          aggregated.push(...items);
          statuses[job.id] = {
            state: 'connected',
            count: items.length,
            msg: `${items.length} live stories`,
          };
        } else {
          statuses[job.id] = { state: 'empty', count: 0, msg: 'No matches' };
        }
      } catch (err) {
        statuses[job.id] = {
          state: 'error',
          count: 0,
          msg: err?.name === 'AbortError' ? 'Timed out' : `Error (${err.message})`,
        };
      }
    })
  );

  // Deduplicate by normalized title and sort newest first
  const seen = new Set();
  const unique = aggregated
    .filter((item) => {
      const norm = item.title.toLowerCase().slice(0, 65);
      if (seen.has(norm)) return false;
      seen.add(norm);
      return true;
    })
    .sort((a, b) => (b.publishedTs || 0) - (a.publishedTs || 0));

  return {
    articles: unique,
    statuses,
    fetchedAt: new Date().toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
    }),
  };
}