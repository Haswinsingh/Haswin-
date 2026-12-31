import { readFile } from 'node:fs/promises';
import {
  isSafeLinkedInUrl,
  isSafeMediaUrl,
  normalizePostText,
} from '../src/utils/linkedinSafety.js';

const FALLBACK_DATA_URL = new URL('../data/linkedin-posts.json', import.meta.url);
const DEFAULT_API_VERSION = '202610';
const DEFAULT_COUNT = 12;
const CACHE_TTL_MS = 5 * 60 * 1000;
const REQUEST_TIMEOUT_MS = 8000;
const CANONICAL_POST_URN_RE = /^urn:li:(share|ugcPost|activity):\d+$/;
const AUTHOR_URN_RE = /^urn:li:(person|organization):[A-Za-z0-9_-]+$/;
const API_VERSION_RE = /^\d{6}$/;

let cachedApiResult = null;
let cachedAt = 0;

/**
 * Converts LinkedIn "little text" commentary into plain text safely.
 * Never outputs HTML.
 */
function parseLinkedInLittleText(rawText) {
  if (typeof rawText !== 'string') {
    return '';
  }

  // Convert @[Display Name](urn:li:...) mentions into readable @Display Name
  const withMentions = rawText.replace(
    /@\[([^\]]+)\]\(urn:li:[^)]+\)/g,
    '@$1'
  );

  // Unescape LinkedIn reserved punctuation characters
  const unescaped = withMentions.replace(/\\([\\{}@[\]()<>#*_~])/g, '$1');
  return normalizePostText(unescaped);
}

function toIsoDate(value) {
  if (value === null || value === undefined || value === '') {
    return null;
  }

  const date = typeof value === 'number' ? new Date(value) : new Date(String(value));
  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return date.toISOString();
}

function normalizeCount(rawCount) {
  const parsed = Number.parseInt(String(rawCount ?? DEFAULT_COUNT), 10);
  if (Number.isNaN(parsed)) {
    return DEFAULT_COUNT;
  }
  return Math.min(Math.max(parsed, 1), 50);
}

function buildCanonicalPostUrl(postId) {
  if (typeof postId !== 'string' || !CANONICAL_POST_URN_RE.test(postId.trim())) {
    return null;
  }
  const candidate = `https://www.linkedin.com/feed/update/${postId.trim()}/`;
  return isSafeLinkedInUrl(candidate) ? candidate : null;
}

function sortByNewest(posts) {
  return [...posts].sort((a, b) => {
    const timeA = a.publishedAt ? new Date(a.publishedAt).getTime() : 0;
    const timeB = b.publishedAt ? new Date(b.publishedAt).getTime() : 0;
    return timeB - timeA;
  });
}

function sanitizePostRecord(raw) {
  if (!raw || typeof raw !== 'object') {
    return null;
  }

  const id = typeof raw.id === 'string' ? raw.id.trim() : '';
  if (!id) {
    return null;
  }

  const text = normalizePostText(typeof raw.text === 'string' ? raw.text : '');
  const url = isSafeLinkedInUrl(raw.url) ? raw.url.trim() : null;
  const mediaUrl = isSafeMediaUrl(raw.mediaUrl) ? raw.mediaUrl.trim() : null;
  const rawType = typeof raw.mediaType === 'string' ? raw.mediaType.trim().toLowerCase() : '';
  const mediaType =
    !mediaUrl
      ? 'none'
      : rawType === 'video'
        ? 'video'
        : 'image';
  const mediaAlt =
    typeof raw.mediaAlt === 'string' ? raw.mediaAlt.trim().slice(0, 200) : '';
  const publishedAt = toIsoDate(raw.publishedAt);

  if (!text && !mediaUrl) {
    return null;
  }

  return {
    id,
    text,
    publishedAt,
    url,
    mediaType,
    mediaUrl,
    mediaAlt,
  };
}

function pickFeaturedAndRest(posts, featuredPostId) {
  const sorted = sortByNewest(posts);
  if (sorted.length === 0) {
    return { featuredPost: null, remainingPosts: [], resolvedFeaturedId: null };
  }

  const normalizedFeaturedId =
    typeof featuredPostId === 'string' && featuredPostId.trim()
      ? featuredPostId.trim()
      : null;

  if (normalizedFeaturedId) {
    const idx = sorted.findIndex((post) => post.id === normalizedFeaturedId);
    if (idx !== -1) {
      const [featuredPost] = sorted.splice(idx, 1);
      return {
        featuredPost,
        remainingPosts: sorted,
        resolvedFeaturedId: featuredPost.id,
      };
    }
  }

  const [featuredPost, ...remainingPosts] = sorted;
  return {
    featuredPost,
    remainingPosts,
    resolvedFeaturedId: featuredPost.id,
  };
}

async function readFallbackData() {
  const rawJson = await readFile(FALLBACK_DATA_URL, 'utf8');
  const parsed = JSON.parse(rawJson);
  const rawPosts = Array.isArray(parsed?.posts) ? parsed.posts : [];
  const posts = rawPosts.map(sanitizePostRecord).filter(Boolean);
  const featuredPostId =
    typeof parsed?.featuredPostId === 'string' && parsed.featuredPostId.trim()
      ? parsed.featuredPostId.trim()
      : null;

  return { featuredPostId, posts };
}

function buildLinkedInHeaders(accessToken, apiVersion) {
  return {
    Authorization: `Bearer ${accessToken}`,
    'Linkedin-Version': apiVersion,
    'X-Restli-Protocol-Version': '2.0.0',
  };
}

async function resolveLinkedInMedia(content, headers) {
  if (!content || typeof content !== 'object') {
    return { mediaType: 'none', mediaUrl: null, mediaAlt: '' };
  }

  const directMedia = content.media;
  const multiImageFirst = content.multiImage?.images?.[0];
  const mediaCandidate = directMedia || multiImageFirst || null;

  if (mediaCandidate && typeof mediaCandidate.id === 'string') {
    const urn = mediaCandidate.id.trim();
    const altText =
      typeof mediaCandidate.altText === 'string'
        ? mediaCandidate.altText.trim().slice(0, 200)
        : typeof mediaCandidate.title === 'string'
          ? mediaCandidate.title.trim().slice(0, 200)
          : '';

    try {
      if (urn.startsWith('urn:li:image:')) {
        const res = await fetch(
          `https://api.linkedin.com/rest/images/${encodeURIComponent(urn)}`,
          { headers, signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) }
        );
        if (res.ok) {
          const data = await res.json();
          if (isSafeMediaUrl(data?.downloadUrl)) {
            return { mediaType: 'image', mediaUrl: data.downloadUrl.trim(), mediaAlt: altText };
          }
        }
      } else if (urn.startsWith('urn:li:video:')) {
        const res = await fetch(
          `https://api.linkedin.com/rest/videos/${encodeURIComponent(urn)}`,
          { headers, signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) }
        );
        if (res.ok) {
          const data = await res.json();
          if (isSafeMediaUrl(data?.thumbnail)) {
            return { mediaType: 'video', mediaUrl: data.thumbnail.trim(), mediaAlt: altText };
          }
        }
      }
    } catch {
      // Gracefully omit media if a single asset lookup fails
    }
  }

  const articleThumb = content.article?.thumbnail;
  if (typeof articleThumb === 'string' && isSafeMediaUrl(articleThumb)) {
    return {
      mediaType: 'image',
      mediaUrl: articleThumb.trim(),
      mediaAlt:
        typeof content.article?.title === 'string'
          ? content.article.title.trim().slice(0, 200)
          : '',
    };
  }

  if (typeof articleThumb === 'string' && articleThumb.startsWith('urn:li:image:')) {
    try {
      const res = await fetch(
        `https://api.linkedin.com/rest/images/${encodeURIComponent(articleThumb)}`,
        { headers, signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) }
      );
      if (res.ok) {
        const data = await res.json();
        if (isSafeMediaUrl(data?.downloadUrl)) {
          return {
            mediaType: 'image',
            mediaUrl: data.downloadUrl.trim(),
            mediaAlt:
              typeof content.article?.title === 'string'
                ? content.article.title.trim().slice(0, 200)
                : '',
          };
        }
      }
    } catch {
      // Gracefully omit media if article thumbnail lookup fails
    }
  }

  return { mediaType: 'none', mediaUrl: null, mediaAlt: '' };
}

async function fetchFromLinkedInApi(env) {
  const accessToken = env.LINKEDIN_ACCESS_TOKEN?.trim();
  const authorUrn = env.LINKEDIN_AUTHOR_URN?.trim();
  const rawVersion = env.LINKEDIN_API_VERSION?.trim();
  const apiVersion = API_VERSION_RE.test(rawVersion || '')
    ? rawVersion
    : DEFAULT_API_VERSION;
  const count = normalizeCount(env.LINKEDIN_POSTS_COUNT);

  if (!accessToken || !authorUrn) {
    return { ok: false, configured: false, reason: 'missing_credentials' };
  }

  if (!AUTHOR_URN_RE.test(authorUrn)) {
    return { ok: false, configured: true, reason: 'invalid_author_urn' };
  }

  const headers = buildLinkedInHeaders(accessToken, apiVersion);
  const endpoint = new URL('https://api.linkedin.com/rest/posts');
  endpoint.searchParams.set('author', authorUrn);
  endpoint.searchParams.set('count', String(count));
  endpoint.searchParams.set('sortBy', 'CREATED');
  endpoint.searchParams.set('viewContext', 'READER');

  const response = await fetch(endpoint.toString(), {
    method: 'GET',
    headers: {
      ...headers,
      'X-RestLi-Method': 'FINDER',
    },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (!response.ok) {
    return {
      ok: false,
      configured: true,
      reason: `api_status_${response.status}`,
    };
  }

  const payload = await response.json();
  const elements = Array.isArray(payload?.elements) ? payload.elements : [];

  const posts = await Promise.all(
    elements.map(async (item) => {
      const id = typeof item?.id === 'string' ? item.id.trim() : '';
      if (!id) {
        return null;
      }

      const text = parseLinkedInLittleText(item.commentary || '');
      const publishedAt = toIsoDate(item.publishedAt ?? item.createdAt);
      const url = buildCanonicalPostUrl(id);
      const media = await resolveLinkedInMedia(item.content, headers);

      return sanitizePostRecord({
        id,
        text,
        publishedAt,
        url,
        ...media,
      });
    })
  );

  return {
    ok: true,
    configured: true,
    posts: posts.filter(Boolean),
  };
}

/**
 * Fetches LinkedIn posts from the official API when server credentials exist,
 * otherwise falls back gracefully to data/linkedin-posts.json.
 * Never exposes tokens, secrets, or raw upstream errors to the client.
 */
export async function getLinkedInPosts(env = process.env) {
  const configuredFeaturedId = env.FEATURED_LINKEDIN_POST_ID?.trim() || null;
  const hasCredentials = Boolean(
    env.LINKEDIN_ACCESS_TOKEN?.trim() && env.LINKEDIN_AUTHOR_URN?.trim()
  );

  if (hasCredentials && cachedApiResult && Date.now() - cachedAt < CACHE_TTL_MS) {
    return cachedApiResult;
  }

  if (hasCredentials) {
    try {
      const apiResult = await fetchFromLinkedInApi(env);
      if (apiResult.ok) {
        const { featuredPost, remainingPosts, resolvedFeaturedId } =
          pickFeaturedAndRest(apiResult.posts, configuredFeaturedId);

        const result = {
          source: 'linkedin_api',
          configured: true,
          featuredPostId: resolvedFeaturedId,
          featuredPost,
          posts: remainingPosts,
          apiNotice: null,
          updatedAt: new Date().toISOString(),
        };

        cachedApiResult = result;
        cachedAt = Date.now();
        return result;
      }

      // If API call fails (e.g. expired token or restricted r_member_social scope), fall back to JSON
      const fallback = await readFallbackData();
      const { featuredPost, remainingPosts, resolvedFeaturedId } =
        pickFeaturedAndRest(
          fallback.posts,
          configuredFeaturedId || fallback.featuredPostId
        );

      return {
        source: 'fallback_json',
        configured: true,
        featuredPostId: resolvedFeaturedId,
        featuredPost,
        posts: remainingPosts,
        apiNotice:
          'Live LinkedIn API access is unavailable with the current credentials. Showing configured fallback posts.',
        updatedAt: new Date().toISOString(),
      };
    } catch {
      const fallback = await readFallbackData();
      const { featuredPost, remainingPosts, resolvedFeaturedId } =
        pickFeaturedAndRest(
          fallback.posts,
          configuredFeaturedId || fallback.featuredPostId
        );

      return {
        source: 'fallback_json',
        configured: true,
        featuredPostId: resolvedFeaturedId,
        featuredPost,
        posts: remainingPosts,
        apiNotice:
          'Unable to reach the LinkedIn API right now. Showing configured fallback posts.',
        updatedAt: new Date().toISOString(),
      };
    }
  }

  const fallback = await readFallbackData();
  const { featuredPost, remainingPosts, resolvedFeaturedId } =
    pickFeaturedAndRest(
      fallback.posts,
      configuredFeaturedId || fallback.featuredPostId
    );

  return {
    source: 'fallback_json',
    configured: false,
    featuredPostId: resolvedFeaturedId,
    featuredPost,
    posts: remainingPosts,
    apiNotice: null,
    updatedAt: new Date().toISOString(),
  };
}
