import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Search,
  X,
  RefreshCw,
  KeyRound,
  Bookmark,
  Share2,
  Check,
  ExternalLink,
  Clock,
  Radio,
  Sparkles,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  CalendarPlus,
  Newspaper,
  Globe,
} from 'lucide-react';
import { BRAND_ASSETS, NEWS_ARTICLES } from '../data/mockData';
import {
  API_PROVIDERS,
  fetchAllLiveHealthNews,
  getEnabledProviders,
  getSavedApiKeys,
  saveApiKeys,
  saveEnabledProviders,
} from '../services/newsApiService';

const NEWS_TABS = [
  'All Stories',
  'Live API Feed',
  'Clinical Articles',
  'Latest News',
  'Saved',
];

const TOPIC_CHIPS = [
  'All Topics',
  'Cardiology',
  'Oncology',
  'Neurology',
  'Robotic Surgery',
  'Diabetes',
  'Wellness',
];

const BOOKMARKS_KEY = 'teztecch_saved_articles_v1';

export default function NewsAndBlogs({ onReadArticle, onOpenBooking }) {
  const [activeTab, setActiveTab] = useState('All Stories');
  const [activeTopic, setActiveTopic] = useState('All Topics');
  const [searchQuery, setSearchQuery] = useState('');

  // Multi-API Live News State
  const [apiKeys, setApiKeys] = useState(() => getSavedApiKeys());
  const [enabledProviders, setEnabledProviders] = useState(() =>
    getEnabledProviders()
  );
  const [liveArticles, setLiveArticles] = useState([]);
  const [providerStatuses, setProviderStatuses] = useState({});
  const [isLoadingLive, setIsLoadingLive] = useState(true);
  const [lastUpdated, setLastUpdated] = useState('');

  // Key Manager Modal + Full Magazine Reader Modal
  const [apiModalOpen, setApiModalOpen] = useState(false);
  const [draftKeys, setDraftKeys] = useState(() => getSavedApiKeys());
  const [draftEnabled, setDraftEnabled] = useState(() => getEnabledProviders());
  const [readerArticle, setReaderArticle] = useState(null);
  const [readerFontSize, setReaderFontSize] = useState(16);

  // Bookmarks & Share Feedback
  const [savedIds, setSavedIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(BOOKMARKS_KEY) || '[]');
    } catch {
      return [];
    }
  });
  const [copiedId, setCopiedId] = useState('');

  // Enrich local Teztecch newsroom articles to match live schema
  const localArticles = useMemo(() => {
    return NEWS_ARTICLES.map((art) => ({
      ...art,
      source: 'Teztecch Newsroom',
      providerId: 'teztecch',
      providerBadge: 'Teztecch Desk',
      author: 'Teztecch Clinical Editorial',
      isLive: false,
      readTime: '3 min read',
      publishedTs: new Date(art.date).getTime() || Date.now(),
    }));
  }, []);

  const loadLiveFeed = useCallback(
    async (topicOverride, keysOverride, enabledOverride) => {
      setIsLoadingLive(true);
      const res = await fetchAllLiveHealthNews({
        topic: topicOverride ?? activeTopic,
        keys: keysOverride ?? apiKeys,
        enabled: enabledOverride ?? enabledProviders,
      });
      setLiveArticles(res.articles);
      setProviderStatuses(res.statuses);
      setLastUpdated(res.fetchedAt);
      setIsLoadingLive(false);
    },
    [activeTopic, apiKeys, enabledProviders]
  );

  useEffect(() => {
    loadLiveFeed(activeTopic, apiKeys, enabledProviders);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTopic]);

  const allCombined = useMemo(() => {
    // Interleave Teztecch flagship stories + fresh live API articles cleanly
    return [...localArticles, ...liveArticles];
  }, [localArticles, liveArticles]);

  const visibleArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const topicLower = activeTopic === 'All Topics' ? '' : activeTopic.toLowerCase();

    return allCombined.filter((art) => {
      const matchesTab =
        activeTab === 'All Stories' ||
        (activeTab === 'Saved' && savedIds.includes(art.id)) ||
        art.type === activeTab;

      const matchesTopic =
        !topicLower ||
        art.isLive ||
        art.title.toLowerCase().includes(topicLower) ||
        art.excerpt.toLowerCase().includes(topicLower) ||
        art.category.toLowerCase().includes(topicLower);

      const matchesSearch =
        !q ||
        art.title.toLowerCase().includes(q) ||
        art.excerpt.toLowerCase().includes(q) ||
        art.category.toLowerCase().includes(q) ||
        art.hospital.toLowerCase().includes(q) ||
        (art.source && art.source.toLowerCase().includes(q));

      return matchesTab && matchesTopic && matchesSearch;
    });
  }, [allCombined, activeTab, activeTopic, searchQuery, savedIds]);

  const featuredArticle = visibleArticles[0] || null;
  const gridArticles = visibleArticles.slice(1);

  const connectedCount = useMemo(
    () =>
      Object.values(providerStatuses).filter((s) => s.state === 'connected').length,
    [providerStatuses]
  );

  const toggleBookmark = (id) => {
    setSavedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleShare = (article) => {
    const link = article.url || window.location.href;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`${article.title} — ${link}`).catch(() => {});
    }
    setCopiedId(article.id);
    setTimeout(() => setCopiedId(''), 2000);
  };

  const handleOpenArticle = (art) => {
    setReaderArticle(art);
    setReaderFontSize(16);
  };

  const handleSaveApiConfig = (e) => {
    e.preventDefault();
    setApiKeys(draftKeys);
    setEnabledProviders(draftEnabled);
    saveApiKeys(draftKeys);
    saveEnabledProviders(draftEnabled);
    setApiModalOpen(false);
    loadLiveFeed(activeTopic, draftKeys, draftEnabled);
  };

  const handleConsultClick = (article) => {
    setReaderArticle(null);
    if (typeof onOpenBooking === 'function') {
      onOpenBooking({
        hospital: article.isLive
          ? 'Teztecch Memorial Super-Speciality Hospital, Nagpur'
          : article.hospital,
      });
    } else if (typeof onReadArticle === 'function') {
      onReadArticle(article);
    }
  };

  return (
    <section id="news" className="section section-grey">
      <div className="container">
        {/* SECTION HEADER + LIVE API CONTROL BAR */}
        <div className="section-header news-section-header">
          <div>
            <span className="section-eyebrow">
              Teztecch Health Newsroom &amp; Live Medical Wire
            </span>
            <h2 className="section-title">Clinical Breakthroughs &amp; Live Health News</h2>
            <p className="section-sub">
              Doctor-authored Teztecch guides blended with real-time global &amp; Indian
              health feeds powered by multiple live news APIs.
            </p>
          </div>

          <div className="news-live-actions">
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => loadLiveFeed()}
              disabled={isLoadingLive}
            >
              <RefreshCw
                size={14}
                className={isLoadingLive ? 'spin-icon' : ''}
              />
              {isLoadingLive ? 'Syncing…' : 'Refresh Live'}
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => {
                setDraftKeys(apiKeys);
                setDraftEnabled(enabledProviders);
                setApiModalOpen(true);
              }}
            >
              <KeyRound size={14} /> API Keys ({connectedCount}/5 Live)
            </button>
          </div>
        </div>

        {/* LIVE BREAKING NEWS WIRE TICKER */}
        <div className="news-live-wire-bar">
          <div className="live-wire-badge">
            <Radio size={14} /> LIVE WIRE
          </div>
          <div className="live-wire-ticker">
            {isLoadingLive && liveArticles.length === 0 ? (
              <span>Fetching real-time health headlines from Guardian &amp; PubMed…</span>
            ) : liveArticles.length > 0 ? (
              <div className="live-wire-items">
                {liveArticles.slice(0, 3).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="live-wire-link"
                    onClick={() => handleOpenArticle(item)}
                  >
                    <span className="wire-src">[{item.providerBadge}]</span>{' '}
                    {item.title}
                  </button>
                ))}
              </div>
            ) : (
              <span>
                Showing verified Teztecch clinical stories. Click &ldquo;API Keys&rdquo; to
                connect GNews, NewsData.io, or NewsAPI.
              </span>
            )}
          </div>
          {lastUpdated && (
            <span className="live-wire-time">Synced {lastUpdated}</span>
          )}
        </div>

        {/* SOURCE TABS + SEARCH BAR */}
        <div className="spec-controls-bar" style={{ marginBottom: 14 }}>
          <div className="spec-cat-tabs">
            {NEWS_TABS.map((tab) => {
              const count =
                tab === 'Live API Feed'
                  ? liveArticles.length
                  : tab === 'Saved'
                  ? savedIds.length
                  : null;
              return (
                <button
                  key={tab}
                  type="button"
                  className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                  {count !== null ? ` (${count})` : ''}
                </button>
              );
            })}
          </div>

          <div className="spec-search-wrap">
            <Search size={16} className="spec-search-icon" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search live headlines, hospitals, diseases..."
            />
            {searchQuery && (
              <button
                type="button"
                className="spec-search-clear"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                <X size={15} />
              </button>
            )}
          </div>
        </div>

        {/* LIVE TOPIC QUERY CHIPS (RE-QUERIES LIVE APIs) */}
        <div className="news-topic-row">
          <span className="news-topic-label">
            <Sparkles size={14} /> Live Topic Filter:
          </span>
          <div className="news-topic-chips">
            {TOPIC_CHIPS.map((topic) => (
              <button
                key={topic}
                type="button"
                className={`hosp-fac-chip ${activeTopic === topic ? 'active' : ''}`}
                onClick={() => setActiveTopic(topic)}
              >
                {topic}
              </button>
            ))}
          </div>
        </div>

        {/* FEATURED MAGAZINE LEAD STORY */}
        {featuredArticle && (
          <article className="news-featured-card">
            <div
              className="news-featured-img-wrap"
              onClick={() => handleOpenArticle(featuredArticle)}
            >
              <img
                src={featuredArticle.image}
                alt={featuredArticle.title}
                onError={(e) => {
                  e.currentTarget.src = BRAND_ASSETS.newsArticleImg;
                }}
              />
              <span className="news-category-badge">{featuredArticle.category}</span>
              <span
                className={`news-provider-pill ${
                  featuredArticle.isLive ? 'live' : 'desk'
                }`}
              >
                {featuredArticle.providerBadge}
              </span>
            </div>

            <div className="news-featured-body">
              <div>
                <div className="news-featured-eyebrow">
                  <Newspaper size={14} /> Featured Lead Story •{' '}
                  {featuredArticle.readTime}
                </div>
                <h3
                  className="news-featured-title"
                  onClick={() => handleOpenArticle(featuredArticle)}
                >
                  {featuredArticle.title}
                </h3>
                <div className="news-meta-line">
                  <span>
                    <Calendar size={13} /> {featuredArticle.date}
                  </span>
                  <span>•</span>
                  <span>{featuredArticle.hospital}</span>
                </div>
                <p className="news-featured-excerpt">{featuredArticle.excerpt}</p>
              </div>

              <div className="news-card-footer-row">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => handleOpenArticle(featuredArticle)}
                >
                  Read Full Story <ArrowRight size={14} />
                </button>
                <div className="news-icon-actions">
                  <button
                    type="button"
                    className={`news-icon-btn ${
                      savedIds.includes(featuredArticle.id) ? 'saved' : ''
                    }`}
                    onClick={() => toggleBookmark(featuredArticle.id)}
                    title="Bookmark article"
                  >
                    <Bookmark
                      size={15}
                      fill={
                        savedIds.includes(featuredArticle.id)
                          ? 'currentColor'
                          : 'none'
                      }
                    />
                  </button>
                  <button
                    type="button"
                    className="news-icon-btn"
                    onClick={() => handleShare(featuredArticle)}
                    title="Copy article link"
                  >
                    {copiedId === featuredArticle.id ? (
                      <Check size={15} />
                    ) : (
                      <Share2 size={15} />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </article>
        )}

        {/* NEWS & BLOGS GRID */}
        {visibleArticles.length === 0 ? (
          <div className="spec-empty-state">
            <p>
              {activeTab === 'Saved'
                ? 'You have not bookmarked any stories yet. Click the bookmark icon on any article to save it here.'
                : 'No articles matched your current filter. Try switching to All Stories or refreshing the live feed.'}
            </p>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => {
                setActiveTab('All Stories');
                setActiveTopic('All Topics');
                setSearchQuery('');
              }}
            >
              Show All Stories
            </button>
          </div>
        ) : (
          <div className="news-grid">
            {gridArticles.map((article) => {
              const isSaved = savedIds.includes(article.id);
              return (
                <article key={article.id} className="news-card news-card-pro">
                  <div
                    className="news-img-wrap"
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleOpenArticle(article)}
                  >
                    <img
                      src={article.image}
                      alt={article.title}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src = BRAND_ASSETS.newsArticleImg;
                      }}
                    />
                    <span className="news-category-badge">{article.category}</span>
                    <span
                      className={`news-provider-pill ${
                        article.isLive ? 'live' : 'desk'
                      }`}
                    >
                      {article.providerBadge}
                    </span>
                  </div>

                  <div className="news-body">
                    <div>
                      <div className="news-meta news-meta-pro">
                        <span>
                          <Calendar size={13} /> {article.date}
                        </span>
                        <span>
                          <Clock size={13} /> {article.readTime}
                        </span>
                      </div>
                      <div className="news-source-sub">{article.hospital}</div>
                      <h3
                        style={{ marginBottom: 8, cursor: 'pointer' }}
                        onClick={() => handleOpenArticle(article)}
                      >
                        {article.title}
                      </h3>
                      <p>{article.excerpt}</p>
                    </div>

                    <div className="news-card-footer-row">
                      <button
                        type="button"
                        className="spec-link"
                        onClick={() => handleOpenArticle(article)}
                      >
                        Read Full Article <ArrowRight size={15} />
                      </button>

                      <div className="news-icon-actions">
                        <button
                          type="button"
                          className={`news-icon-btn ${isSaved ? 'saved' : ''}`}
                          onClick={() => toggleBookmark(article.id)}
                          title={isSaved ? 'Remove bookmark' : 'Save article'}
                          aria-label="Bookmark"
                        >
                          <Bookmark
                            size={14}
                            fill={isSaved ? 'currentColor' : 'none'}
                          />
                        </button>
                        <button
                          type="button"
                          className="news-icon-btn"
                          onClick={() => handleShare(article)}
                          title="Copy link"
                          aria-label="Share"
                        >
                          {copiedId === article.id ? (
                            <Check size={14} />
                          ) : (
                            <Share2 size={14} />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* =========================================================
          MODAL 1: MULTI-API KEY MANAGER (5 LIVE NEWS PROVIDERS)
         ========================================================= */}
      {apiModalOpen && (
        <div className="modal-backdrop" onClick={() => setApiModalOpen(false)}>
          <div
            className="modal-box modal-box-wide"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <h3>Live News Multi-API Key Manager</h3>
                <div style={{ fontSize: '0.82rem', opacity: 0.84 }}>
                  Connect up to 5 live health news providers simultaneously (stored
                  locally in your browser)
                </div>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={() => setApiModalOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <form className="modal-body" onSubmit={handleSaveApiConfig}>
              <div className="api-providers-list">
                {API_PROVIDERS.map((prov) => {
                  const st = providerStatuses[prov.id];
                  const isOn = !!draftEnabled[prov.id];
                  return (
                    <div key={prov.id} className="api-provider-card">
                      <div className="api-provider-top">
                        <div className="api-provider-title-wrap">
                          <input
                            type="checkbox"
                            checked={isOn}
                            onChange={(e) =>
                              setDraftEnabled((prev) => ({
                                ...prev,
                                [prov.id]: e.target.checked,
                              }))
                            }
                            aria-label={`Enable ${prov.name}`}
                          />
                          <div>
                            <strong>{prov.name}</strong>
                            <div style={{ fontSize: '0.78rem', opacity: 0.82 }}>
                              {prov.desc}
                            </div>
                          </div>
                        </div>

                        <div className="api-provider-right">
                          {st?.state === 'connected' && (
                            <span className="api-status-pill ok">
                              <CheckCircle2 size={12} /> {st.msg}
                            </span>
                          )}
                          {st?.state === 'needs_key' && (
                            <span className="api-status-pill warn">
                              <KeyRound size={12} /> Key Needed
                            </span>
                          )}
                          {st?.state === 'error' && (
                            <span className="api-status-pill err">
                              <AlertCircle size={12} /> {st.msg}
                            </span>
                          )}
                          <a
                            href={prov.signupUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="api-get-key-link"
                          >
                            Get Free Key <ExternalLink size={11} />
                          </a>
                        </div>
                      </div>

                      <input
                        type="text"
                        className="api-key-input"
                        placeholder={prov.placeholder}
                        value={draftKeys[prov.id] || ''}
                        onChange={(e) =>
                          setDraftKeys((prev) => ({
                            ...prev,
                            [prov.id]: e.target.value,
                          }))
                        }
                      />
                    </div>
                  );
                })}
              </div>

              <div className="api-modal-footer">
                <div style={{ fontSize: '0.78rem', opacity: 0.82 }}>
                  Tip: You can also set <code>VITE_GNEWS_API_KEY</code>,{' '}
                  <code>VITE_NEWSDATA_API_KEY</code>, or{' '}
                  <code>VITE_NEWSAPI_KEY</code> in a <code>.env</code> file.
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => setApiModalOpen(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary btn-sm">
                    <Globe size={14} /> Save &amp; Sync Live News
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================
          MODAL 2: FULL MAGAZINE ARTICLE READER
         ========================================================= */}
      {readerArticle && (
        <div className="modal-backdrop" onClick={() => setReaderArticle(null)}>
          <div
            className="modal-box modal-box-wide dept-page-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="reader-hero-wrap">
              <img
                src={readerArticle.image}
                alt={readerArticle.title}
                onError={(e) => {
                  e.currentTarget.src = BRAND_ASSETS.newsArticleImg;
                }}
              />
              <div className="reader-hero-overlay" />
              <button
                type="button"
                className="modal-close dept-close-btn"
                onClick={() => setReaderArticle(null)}
                aria-label="Close article"
              >
                <X size={18} />
              </button>
              <div className="reader-hero-content">
                <div className="dept-hero-top">
                  <span className="dept-badge-yellow">
                    {readerArticle.category}
                  </span>
                  <span className="dept-badge-glass">
                    {readerArticle.providerBadge}
                  </span>
                  <span className="dept-badge-glass">
                    <Clock
                      size={12}
                      style={{ marginRight: 4, verticalAlign: 'middle' }}
                    />
                    {readerArticle.readTime}
                  </span>
                </div>
                <h2>{readerArticle.title}</h2>
              </div>
            </div>

            <div className="reader-toolbar">
              <div className="reader-meta-info">
                <span>
                  <Calendar size={14} /> {readerArticle.date}
                </span>
                <span>•</span>
                <span>{readerArticle.hospital}</span>
                {readerArticle.author && (
                  <>
                    <span>•</span>
                    <span>By {readerArticle.author}</span>
                  </>
                )}
              </div>

              <div className="reader-controls">
                <button
                  type="button"
                  className="reader-font-btn"
                  onClick={() => setReaderFontSize((s) => Math.max(14, s - 2))}
                  title="Decrease text size"
                >
                  A-
                </button>
                <button
                  type="button"
                  className="reader-font-btn"
                  onClick={() => setReaderFontSize((s) => Math.min(22, s + 2))}
                  title="Increase text size"
                >
                  A+
                </button>
                <button
                  type="button"
                  className={`news-icon-btn ${
                    savedIds.includes(readerArticle.id) ? 'saved' : ''
                  }`}
                  onClick={() => toggleBookmark(readerArticle.id)}
                  title="Bookmark"
                >
                  <Bookmark
                    size={15}
                    fill={
                      savedIds.includes(readerArticle.id)
                        ? 'currentColor'
                        : 'none'
                    }
                  />
                </button>
                <button
                  type="button"
                  className="news-icon-btn"
                  onClick={() => handleShare(readerArticle)}
                  title="Copy link"
                >
                  {copiedId === readerArticle.id ? (
                    <Check size={15} />
                  ) : (
                    <Share2 size={15} />
                  )}
                </button>
              </div>
            </div>

            <div className="modal-body dept-modal-body">
              <p
                className="reader-lead-text"
                style={{ fontSize: readerFontSize + 1 }}
              >
                {readerArticle.excerpt}
              </p>

              <p
                className="reader-body-text"
                style={{ fontSize: readerFontSize }}
              >
                {readerArticle.content}
              </p>

              <div className="dept-bottom-cta">
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {readerArticle.url && (
                    <a
                      href={readerArticle.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-sm"
                    >
                      <BookOpen size={14} /> Read Original Source{' '}
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => handleConsultClick(readerArticle)}
                >
                  <CalendarPlus size={14} /> Consult a Teztecch Specialist
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}