import { NextResponse, type NextRequest } from 'next/server';
import { blogSlugs } from './lib/generated-blog-slugs';

const blogSlugSet = new Set<string>(blogSlugs);

function isLanguage(value: string): value is 'id' | 'en' {
  return value === 'id' || value === 'en';
}

const legacyBlogSlugs: Record<string, string> = {
  'cara-menjadi-tampan-ala-fitrah': 'pemetaan-proses-bisnis-untuk-sop',
  'first-post': 'manfaat-sop-operasional',
};

function notFound(request: NextRequest, language: 'id' | 'en' = 'id') {
  const notFoundUrl = request.nextUrl.clone();
  notFoundUrl.pathname = '/__not-found__/global';
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-not-found-language', language);

  return NextResponse.rewrite(notFoundUrl, {
    status: 404,
    request: { headers: requestHeaders },
  });
}

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  const segments = pathname.split('/').filter(Boolean);

  if (
    pathname === '/admin'
    || pathname.startsWith('/admin/')
    || pathname === '/contact.html'
    || pathname === '/favicon.ico'
    || pathname === '/apple-icon.png'
    || pathname === '/robots.txt'
    || pathname === '/sitemap.xml'
    // Google Search Console ownership file in public/.
    || pathname === '/google0b60de9944a02d7f.html'
    || pathname === '/_not-found'
    || pathname === '/__not-found__'
    || pathname.startsWith('/__not-found__/')
    || pathname.startsWith('/_next/')
    || pathname.startsWith('/images/')
  ) {
    return NextResponse.next();
  }

  if (pathname === '/' && request.method !== 'GET' && request.method !== 'HEAD') {
    return NextResponse.next();
  }

  if (pathname === '/' || pathname === '/blog' || pathname.startsWith('/blog/')) {
    const lang = searchParams.get('lang') === 'en' ? 'en' : 'id';
    const legacySlug = pathname.match(/^\/blog\/([^/]+)$/)?.[1];
    const destinationSlug = legacySlug
      && Object.prototype.hasOwnProperty.call(legacyBlogSlugs, legacySlug)
      ? legacyBlogSlugs[legacySlug]
      : legacySlug;
    const target = request.nextUrl.clone();
    target.pathname = `/${lang}${destinationSlug
      ? `/blog/${destinationSlug}`
      : pathname === '/' ? '' : pathname}`;
    target.searchParams.delete('lang');
    return NextResponse.redirect(target, 308);
  }

  if (segments.length === 1 && !isLanguage(segments[0])) {
    return notFound(request);
  }

  if (
    (segments.length === 1 || (segments.length === 2 && segments[1] === 'blog'))
    && isLanguage(segments[0])
    && searchParams.has('lang')
  ) {
    const target = request.nextUrl.clone();
    target.searchParams.delete('lang');
    return NextResponse.redirect(target, 308);
  }

  if (segments.length === 3 && segments[1] === 'blog') {
    const [lang, , slug] = segments;

    if (!isLanguage(lang) || !/^[\w-]+$/.test(slug) || !blogSlugSet.has(slug)) {
      return notFound(request, isLanguage(lang) ? lang : 'id');
    }

    if (searchParams.has('lang')) {
      const target = request.nextUrl.clone();
      target.searchParams.delete('lang');
      return NextResponse.redirect(target, 308);
    }
  }

  const lang = segments[0];
  if (isLanguage(lang)) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-not-found-language', lang);
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/', '/blog/:path*', '/:lang/:path*'],
};
