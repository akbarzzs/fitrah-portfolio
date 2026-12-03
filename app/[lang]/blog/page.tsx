import { notFound } from 'next/navigation';
import BlogSearch from '../../../components/blogsearch';
import { dictionary, isLanguage } from '../../../lib/dictionary';
import { getAllPosts } from '../../../lib/blog';
import { localizedUrl, ogImages } from '../../../lib/site';

export const instant = false;

type Props = {
  params: Promise<{ lang: string }>
}

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  const currentLang = lang;
  const { title, desc } = dictionary[currentLang].blogPage;
  const url = localizedUrl('/blog', currentLang);

  return {
    title,
    description: desc,
    alternates: {
      canonical: url,
      languages: {
        id: localizedUrl('/blog', 'id'),
        en: localizedUrl('/blog', 'en'),
        'x-default': localizedUrl('/blog', 'id'),
      },
    },
    openGraph: {
      title,
      description: desc,
      url,
      siteName: 'Konsultan SOP & Job Description',
      locale: currentLang === 'en' ? 'en_US' : 'id_ID',
      type: 'website' as const,
      images: ogImages(currentLang, title),
    },
    twitter: { card: 'summary_large_image' as const },
  };
}

export default async function BlogList({ params }: Props) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  const currentLang = lang;
  const t = dictionary[currentLang].blogPage;

  const posts = getAllPosts();

  return (
    <div className="bg-slate-50 min-h-screen pt-20 md:pt-24 pb-20 md:pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">{t.title}</h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            {t.desc}
          </p>
        </div>
        
        <BlogSearch posts={posts} lang={currentLang} />
      </div>
    </div>
  );
}