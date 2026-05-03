const VOLATILE_QUERY_KEYS = new Set(['_t']);

type QueryValue = string | number | boolean | null | undefined | Array<string | number | boolean | null | undefined>;

type QueryLike = Record<string, QueryValue>;

type TabRouteLike = {
  path?: string;
  query?: QueryLike;
};

export const TAB_CLOSE_EVENT = 'app-tab-close';

export function sanitizeTabQuery(query?: QueryLike) {
  const sanitized: Record<string, string | string[]> = {};

  if (!query) {
    return sanitized;
  }

  Object.keys(query)
    .sort()
    .forEach((key) => {
      if (VOLATILE_QUERY_KEYS.has(key)) {
        return;
      }

      const rawValue = query[key];
      if (rawValue === undefined || rawValue === null) {
        return;
      }

      if (Array.isArray(rawValue)) {
        const values = rawValue
          .filter((item) => item !== undefined && item !== null)
          .map((item) => String(item));
        if (values.length) {
          sanitized[key] = values;
        }
        return;
      }

      sanitized[key] = String(rawValue);
    });

  return sanitized;
}

export function buildTabFullPath(route: TabRouteLike) {
  const path = route.path || '/';
  if (path === '/dashboard') {
    return '/';
  }
  const query = sanitizeTabQuery(route.query);
  const searchParams = new URLSearchParams();

  Object.keys(query).forEach((key) => {
    const value = query[key];
    if (Array.isArray(value)) {
      value.forEach((item) => searchParams.append(key, item));
      return;
    }
    searchParams.append(key, value);
  });

  const search = searchParams.toString();
  return search ? `${path}?${search}` : path;
}
