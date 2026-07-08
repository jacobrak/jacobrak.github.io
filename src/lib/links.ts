const baseUrl = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

export function withBase(path = '/') {
  if (/^(https?:|mailto:|tel:)/.test(path) || path.startsWith('#')) {
    return path;
  }

  const relativePath = path.startsWith('/') ? path.slice(1) : path;
  return `${baseUrl}${relativePath}`;
}

export function formatYear(date: Date) {
  return new Intl.DateTimeFormat('en', { year: 'numeric' }).format(date);
}
