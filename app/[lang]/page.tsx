import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import AboutSection from '../../components/home/about-section';
import ContactSection from '../../components/home/contact-section';
import FAQSection from '../../components/home/faq-section';
import HeroSection from '../../components/home/hero-section';
import LatestBlogSection from '../../components/home/latest-blog-section';
import ProcessSection from '../../components/home/process-section';
import ServicesSection from '../../components/home/services-section';
import SiteFooter from '../../components/home/site-footer';
import { getAllPosts } from '../../lib/blog';
import { isLanguage, type Language } from '../../lib/dictionary';
import { localizedUrl, ogImages } from '../../lib/site';
import { buildHomeJsonLd, serializeJsonLd } from '../../lib/structured-data';

export const instant = false;

type Props = {
  params: Promise<{ lang: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  const isEnglish = lang === 'en';
  const title = isEnglish
    ? 'SOP & Job Description Consultant in Indonesia'
    : 'Jasa Pembuatan SOP & Job Description Perusahaan';
  const description = isEnglish
    ? 'SOP and job description consulting for cooperatives, hospitality, retail, tourism, and startups. Clear workflows your team can actually follow.'
    : 'Jasa penyusunan SOP dan job description untuk koperasi, hotel, retail, tourism, dan startup. Konsultan SOP perusahaan dengan alur kerja yang mudah dijalankan.';
  const url = localizedUrl('/', lang);

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        id: localizedUrl('/', 'id'),
        en: localizedUrl('/', 'en'),
        'x-default': localizedUrl('/', 'id'),
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Konsultan SOP & Job Description',
      locale: isEnglish ? 'en_US' : 'id_ID',
      alternateLocale: isEnglish ? 'id_ID' : 'en_US',
      type: 'website',
      images: ogImages(lang, title),
    },
    twitter: { card: 'summary_large_image' },
  };
}

export default async function Home({ params }: Props) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  const currentLang: Language = lang;
  const recentPosts = getAllPosts().slice(0, 4);

  return (
    <div className="text-slate-900 bg-white overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildHomeJsonLd(currentLang)) }}
      />
      <HeroSection lang={currentLang} />
      <ServicesSection lang={currentLang} />
      <AboutSection lang={currentLang} />
      <ProcessSection lang={currentLang} />
      <LatestBlogSection posts={recentPosts} lang={currentLang} />
      <FAQSection lang={currentLang} />
      <ContactSection lang={currentLang} />
      <SiteFooter lang={currentLang} />
    </div>
  );
}
