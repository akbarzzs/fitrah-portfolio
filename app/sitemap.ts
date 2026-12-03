import type { MetadataRoute } from 'next';
import { getAllPosts } from '../lib/blog';
import { localizedUrl } from '../lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const homeLanguages = {
    id: localizedUrl('/', 'id'),
    en: localizedUrl('/', 'en'),
    'x-default': localizedUrl('/', 'id'),
  };
  const blogLanguages = {
    id: localizedUrl('/blog', 'id'),
    en: localizedUrl('/blog', 'en'),
    'x-default': localizedUrl('/blog', 'id'),
  };

  return [
    { url: homeLanguages.id, alternates: { languages: homeLanguages } },
    { url: homeLanguages.en, alternates: { languages: homeLanguages } },
    { url: blogLanguages.id, alternates: { languages: blogLanguages } },
    { url: blogLanguages.en, alternates: { languages: blogLanguages } },
    ...getAllPosts().map(({ slug }) => ({
      url: localizedUrl(`/blog/${slug}`, 'id'),
    })),
  ];
}
