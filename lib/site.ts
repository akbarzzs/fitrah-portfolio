export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || 'https://konsultan-sop-job-description.netlify.app',
);

export function localizedPath(pathname: string, lang: 'id' | 'en'): string {
  const path = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `/${lang}${path === '/' ? '' : path}`;
}

export function localizedUrl(pathname: string, lang: 'id' | 'en'): string {
  return new URL(localizedPath(pathname, lang), siteUrl).toString();
}
