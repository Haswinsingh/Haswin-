const LINKEDIN_ALLOWED_HOSTS = new Set([
  'linkedin.com',
  'www.linkedin.com',
  'lnkd.in',
]);

/**
 * Validates that an external link is strictly HTTPS and points to LinkedIn.
 */
export function isSafeLinkedInUrl(rawUrl) {
  if (typeof rawUrl !== 'string' || !rawUrl.trim()) {
    return false;
  }

  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== 'https:') {
      return false;
    }

    const hostname = parsed.hostname.toLowerCase();
    return (
      LINKEDIN_ALLOWED_HOSTS.has(hostname) ||
      hostname.endsWith('.linkedin.com')
    );
  } catch {
    return false;
  }
}

/**
 * Validates image/thumbnail URLs: allows HTTPS URLs or same-origin relative paths (/...).
 * Rejects protocol-relative URLs (//...), javascript:, data:, and plain http:.
 */
export function isSafeMediaUrl(rawUrl) {
  if (typeof rawUrl !== 'string') {
    return false;
  }

  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return false;
  }

  if (trimmed.startsWith('/')) {
    return !trimmed.startsWith('//') && !trimmed.includes('\\');
  }

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Normalizes post text safely as plain text (no HTML rendering or parsing).
 */
export function normalizePostText(text) {
  if (typeof text !== 'string') {
    return '';
  }

  return text
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/**
 * Formats an ISO or parseable date string for display.
 */
export function formatPostDate(rawDate) {
  if (!rawDate) {
    return 'Date unavailable';
  }

  const date = new Date(rawDate);
  if (Number.isNaN(date.getTime())) {
    return 'Date unavailable';
  }

  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

/**
 * Selects a short accessible heading from the first meaningful line of a post.
 */
export function getPostHeadline(text, maxLength = 90) {
  const normalized = normalizePostText(text);
  if (!normalized) {
    return 'LinkedIn Post';
  }

  const firstLine = normalized.split('\n').find((line) => line.trim().length > 0) || '';
  if (firstLine.length <= maxLength) {
    return firstLine;
  }

  return `${firstLine.slice(0, maxLength - 1).trimEnd()}…`;
}
