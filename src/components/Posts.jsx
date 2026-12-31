import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Linkedin,
  ExternalLink,
  Calendar,
  Play,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';
import GlowCard from './GlowCard';
import './AchievementCard.css';
import {
  isSafeLinkedInUrl,
  isSafeMediaUrl,
  normalizePostText,
  formatPostDate,
  getPostHeadline,
} from '../utils/linkedinSafety';

const LINKEDIN_PROFILE_URL = 'https://www.linkedin.com/in/haswin-singh-a-k-33266a328';
const FEATURED_PREVIEW_LIMIT = 360;
const CARD_PREVIEW_LIMIT = 220;

const truncateText = (text, maxLength) => {
  if (text.length <= maxLength) {
    return text;
  }
  return `${text.slice(0, maxLength).trimEnd()}…`;
};

const FeaturedPostCard = ({ post }) => {
  const [imageFailed, setImageFailed] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    setImageFailed(false);
    setExpanded(false);
  }, [post.id, post.mediaUrl]);

  const cleanText = normalizePostText(post.text);
  const isLong = cleanText.length > FEATURED_PREVIEW_LIMIT;
  const visibleText = expanded || !isLong
    ? cleanText
    : truncateText(cleanText, FEATURED_PREVIEW_LIMIT);
  const safeMediaUrl = !imageFailed && isSafeMediaUrl(post.mediaUrl) ? post.mediaUrl : null;
  const safePostUrl = isSafeLinkedInUrl(post.url) ? post.url : null;
  const formattedDate = formatPostDate(post.publishedAt);
  const headline = getPostHeadline(cleanText, 78);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="achievement-premium-card"
      style={!safeMediaUrl ? { minHeight: 'auto' } : undefined}
    >
      <div
        className="achievement-grid"
        style={!safeMediaUrl ? { gridTemplateColumns: '1fr', gap: '0' } : undefined}
      >
        {safeMediaUrl && (
          <div className="achievement-image-col">
            <div className="achievement-image-wrapper">
              <img
                src={safeMediaUrl}
                alt={post.mediaAlt || headline}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="w-full h-full object-cover"
              />
              {post.mediaType === 'video' && (
                <div
                  className="absolute inset-0 bg-slate-950/30 flex items-center justify-center pointer-events-none"
                  aria-hidden="true"
                >
                  <span className="w-14 h-14 rounded-full bg-slate-950/75 border border-white/25 text-white flex items-center justify-center shadow-lg">
                    <Play size={24} className="ml-0.5 fill-current" />
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="achievement-content-col min-w-0">
          <div className="achievement-top-meta flex flex-wrap items-center gap-3">
            <span className="achievement-category inline-flex items-center gap-1.5">
              <Linkedin size={14} aria-hidden="true" />
              Featured Post
            </span>
            {post.mediaType === 'video' && safeMediaUrl && (
              <span className="text-xs font-medium text-[var(--text-secondary)] bg-[var(--pill-bg)] px-2.5 py-0.5 rounded-full">
                Video
              </span>
            )}
          </div>

          <h3 className="achievement-title break-words">{headline}</h3>

          {visibleText && (
            <p className="achievement-description whitespace-pre-line break-words">
              {visibleText}
            </p>
          )}

          {isLong && (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="self-start -mt-3 mb-5 text-sm font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
              aria-expanded={expanded}
            >
              {expanded ? 'Show less' : 'Read more'}
            </button>
          )}

          <div className="achievement-pills">
            <span className="achievement-pill inline-flex items-center gap-1.5">
              <Calendar size={14} aria-hidden="true" />
              <time dateTime={post.publishedAt || undefined}>{formattedDate}</time>
            </span>
          </div>

          <div className="achievement-actions flex flex-wrap items-center gap-3">
            {safePostUrl ? (
              <a
                href={safePostUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="achievement-btn gap-1.5"
              >
                View on LinkedIn <ExternalLink size={16} aria-hidden="true" />
              </a>
            ) : (
              <button type="button" className="achievement-btn disabled" disabled>
                LinkedIn Link Unavailable
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

const PostCard = ({ post }) => {
  const [imageFailed, setImageFailed] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    setImageFailed(false);
    setExpanded(false);
  }, [post.id, post.mediaUrl]);

  const cleanText = normalizePostText(post.text);
  const isLong = cleanText.length > CARD_PREVIEW_LIMIT;
  const visibleText = expanded || !isLong
    ? cleanText
    : truncateText(cleanText, CARD_PREVIEW_LIMIT);
  const safeMediaUrl = !imageFailed && isSafeMediaUrl(post.mediaUrl) ? post.mediaUrl : null;
  const safePostUrl = isSafeLinkedInUrl(post.url) ? post.url : null;
  const formattedDate = formatPostDate(post.publishedAt);
  const headline = getPostHeadline(cleanText, 72);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="h-full group min-w-0"
    >
      <GlowCard
        className="glass-card rounded-2xl overflow-hidden flex flex-col h-full"
        borderRadius={16}
        wrapperClassName="h-full"
      >
        {safeMediaUrl && (
          <div className="relative overflow-hidden aspect-video bg-slate-900/10 dark:bg-slate-900/60">
            <div className="absolute inset-0 bg-slate-900/15 group-hover:bg-transparent transition-colors z-10 duration-500" />
            <img
              src={safeMediaUrl}
              alt={post.mediaAlt || headline}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            {post.mediaType === 'video' && (
              <div
                className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none"
                aria-hidden="true"
              >
                <span className="w-11 h-11 rounded-full bg-slate-950/75 border border-white/25 text-white flex items-center justify-center shadow-md">
                  <Play size={18} className="ml-0.5 fill-current" />
                </span>
              </div>
            )}
            <div className="absolute top-4 left-4 z-20">
              <span className="inline-flex items-center gap-1.5 bg-[var(--bg-card)] backdrop-blur-sm text-[var(--accent)] text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                <Linkedin size={12} aria-hidden="true" />
                {post.mediaType === 'video' ? 'Video' : 'Post'}
              </span>
            </div>
          </div>
        )}

        <div className="p-6 flex flex-col flex-grow min-w-0">
          {!safeMediaUrl && (
            <div className="flex items-center justify-between gap-3 mb-4">
              <span className="inline-flex items-center gap-1.5 text-[var(--accent)] bg-[var(--pill-bg)] text-xs font-bold px-3 py-1 rounded-full">
                <Linkedin size={12} aria-hidden="true" />
                LinkedIn Post
              </span>
            </div>
          )}

          {visibleText ? (
            <p
              className={`text-[var(--text-secondary)] text-sm leading-relaxed whitespace-pre-line break-words mb-3 ${
                !expanded ? (safeMediaUrl ? 'line-clamp-5' : 'line-clamp-6') : ''
              }`}
            >
              {visibleText}
            </p>
          ) : (
            <p className="text-[var(--text-muted)] text-sm italic mb-3">
              Shared a media post on LinkedIn.
            </p>
          )}

          {isLong && (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="self-start text-xs font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors mb-4"
              aria-expanded={expanded}
            >
              {expanded ? 'Show less' : 'Read more'}
            </button>
          )}

          <div className="mt-auto flex items-center justify-between gap-3 pt-4 border-t border-[var(--border-color)]">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)]">
              <Calendar size={13} aria-hidden="true" />
              <time dateTime={post.publishedAt || undefined}>{formattedDate}</time>
            </span>

            {safePostUrl ? (
              <a
                href={safePostUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--accent)] text-sm font-semibold inline-flex items-center gap-1 group/link shrink-0 hover:text-[var(--accent-hover)] transition-colors"
              >
                Open post
                <ExternalLink size={14} className="transition-transform group-hover/link:translate-x-0.5" aria-hidden="true" />
              </a>
            ) : (
              <span className="text-xs text-[var(--text-muted)]">Link unavailable</span>
            )}
          </div>
        </div>
      </GlowCard>
    </motion.article>
  );
};

const PostsLoadingState = () => (
  <div
    className="achievement-premium-card animate-pulse"
    role="status"
    aria-live="polite"
    aria-label="Loading LinkedIn posts"
  >
    <div className="achievement-grid">
      <div className="achievement-image-col">
        <div className="w-full h-[240px] sm:h-[320px] lg:h-[390px] rounded-[20px] bg-slate-200/80 dark:bg-slate-800/80" />
      </div>
      <div className="achievement-content-col space-y-4">
        <div className="h-4 w-28 rounded bg-slate-200/80 dark:bg-slate-800/80" />
        <div className="h-8 w-3/4 rounded bg-slate-200/80 dark:bg-slate-800/80" />
        <div className="space-y-2.5 pt-2">
          <div className="h-4 w-full rounded bg-slate-200/70 dark:bg-slate-800/70" />
          <div className="h-4 w-11/12 rounded bg-slate-200/70 dark:bg-slate-800/70" />
          <div className="h-4 w-4/5 rounded bg-slate-200/70 dark:bg-slate-800/70" />
        </div>
        <div className="h-4 w-32 rounded bg-slate-200/70 dark:bg-slate-800/70 mt-4" />
        <div className="h-10 w-44 rounded-lg bg-slate-200/80 dark:bg-slate-800/80 mt-6" />
      </div>
    </div>
  </div>
);

const Posts = () => {
  const [featuredPost, setFeaturedPost] = useState(null);
  const [remainingPosts, setRemainingPosts] = useState([]);
  const [apiNotice, setApiNotice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const loadPosts = useCallback(async (signal) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/linkedin-posts', {
        method: 'GET',
        headers: { Accept: 'application/json' },
        signal,
      });

      if (!response.ok) {
        throw new Error('Failed to load LinkedIn posts.');
      }

      const data = await response.json();
      setFeaturedPost(data?.featuredPost || null);
      setRemainingPosts(Array.isArray(data?.posts) ? data.posts : []);
      setApiNotice(typeof data?.apiNotice === 'string' ? data.apiNotice : null);
    } catch (err) {
      if (err?.name === 'AbortError') {
        return;
      }
      setFeaturedPost(null);
      setRemainingPosts([]);
      setApiNotice(null);
      setError('Could not load LinkedIn posts right now. Please try again shortly.');
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadPosts(controller.signal);
    return () => controller.abort();
  }, [loadPosts]);

  const handleRetry = () => {
    loadPosts();
  };

  return (
    <section id="posts" className="section-padding relative overflow-x-clip">
      <div className="absolute inset-x-0 top-0 vice-divider" aria-hidden="true" />
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="section-eyebrow block mb-2">DISPATCHES // 07</span>
          <h2 className="heading-2">
            LinkedIn <span className="gta-gradient-text">Posts</span>
          </h2>
          <p className="text-[var(--text-secondary)] max-w-2xl mt-3 mx-auto text-sm sm:text-base">
            Updates, project milestones, and reflections shared on LinkedIn.
          </p>
        </motion.div>

        {loading && <PostsLoadingState />}

        {!loading && error && (
          <div className="glass-card max-w-2xl mx-auto p-8 md:p-10 rounded-2xl text-center">
            <div className="w-12 h-12 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center mx-auto mb-4">
              <AlertCircle size={24} aria-hidden="true" />
            </div>
            <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">
              Unable to load posts
            </h3>
            <p className="text-[var(--text-secondary)] text-sm mb-6">{error}</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleRetry}
                className="btn-primary w-full sm:w-auto text-sm py-2.5 px-5"
              >
                <RefreshCw size={16} aria-hidden="true" />
                Try again
              </button>
              <a
                href={LINKEDIN_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline w-full sm:w-auto text-sm py-2.5 px-5"
              >
                Visit LinkedIn <ExternalLink size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        )}

        {!loading && !error && !featuredPost && remainingPosts.length === 0 && (
          <div className="glass-card max-w-2xl mx-auto p-8 md:p-10 rounded-2xl text-center">
            <div className="w-12 h-12 rounded-full bg-primary-500/10 text-[var(--accent)] flex items-center justify-center mx-auto mb-4">
              <Linkedin size={24} aria-hidden="true" />
            </div>
            <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">
              No posts to display yet
            </h3>
            <p className="text-[var(--text-secondary)] text-sm mb-6">
              LinkedIn posts haven&apos;t been added yet. You can view my latest activity directly on LinkedIn.
            </p>
            <a
              href={LINKEDIN_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex text-sm py-2.5 px-5"
            >
              View LinkedIn Profile <ExternalLink size={15} aria-hidden="true" />
            </a>
          </div>
        )}

        {!loading && !error && featuredPost && (
          <div className="space-y-8">
            {apiNotice && (
              <p
                role="status"
                className="text-center text-xs text-[var(--text-muted)] max-w-xl mx-auto"
              >
                {apiNotice}
              </p>
            )}

            <FeaturedPostCard post={featuredPost} />

            {remainingPosts.length > 0 && (
              <div className="flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  aria-expanded={showAll}
                  aria-controls="linkedin-all-posts"
                  className="btn-outline w-full sm:w-auto text-sm py-2.5 px-6"
                >
                  {showAll ? (
                    <>
                      Show less <ChevronUp size={16} aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      View all posts ({remainingPosts.length}){' '}
                      <ChevronDown size={16} aria-hidden="true" />
                    </>
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {showAll && (
                    <motion.div
                      id="linkedin-all-posts"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="w-full overflow-hidden"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-8 px-1 pb-2">
                        {remainingPosts.map((post) => (
                          <PostCard key={post.id} post={post} />
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default Posts;
