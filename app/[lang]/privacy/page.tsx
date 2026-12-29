import Link from 'next/link';
import { notFound } from 'next/navigation';
import { umamiWebsiteId } from '../../../lib/analytics';
import SiteFooter from '../../../components/home/site-footer';
import { whatsappUrl } from '../../../lib/contact';
import { dictionary, isLanguage } from '../../../lib/dictionary';
import { localizedPath, localizedUrl, ogImages } from '../../../lib/site';

export const instant = false;

type Props = {
  params: Promise<{ lang: string }>
}

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  const { title, desc } = dictionary[lang].privacyPage;
  const url = localizedUrl('/privacy', lang);

  return {
    title,
    description: desc,
    alternates: {
      canonical: url,
      languages: {
        id: localizedUrl('/privacy', 'id'),
        en: localizedUrl('/privacy', 'en'),
        'x-default': localizedUrl('/privacy', 'id'),
      },
    },
    openGraph: { title, description: desc, url, images: ogImages(lang, title) },
  };
}

export default async function Privacy({ params }: Props) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  const t = dictionary[lang].privacyPage;
  const sections = umamiWebsiteId ? [...t.sections, t.analytics] : t.sections;

  return (
    <>
      <header className="border-b border-slate-200 bg-slate-50 px-6 py-14 md:py-20">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3 tracking-tight">{t.title}</h1>
          <p className="text-lg text-slate-600">{t.desc}</p>
        </div>
      </header>

      <div className="bg-white px-6 py-12 md:py-16">
        <div className="max-w-3xl mx-auto">
          <ol className="divide-y divide-slate-200">
            {sections.map((section, index) => (
              <li key={section.heading} className="flex gap-4 py-8 first:pt-0 md:gap-6">
                <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-slate-100 text-sm font-semibold text-blue-700">
                  {index + 1}
                </span>
                <div>
                  <h2 className="mb-2 text-xl font-semibold text-slate-900">{section.heading}</h2>
                  <p className="leading-relaxed text-slate-600">{section.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <aside className="mt-8 rounded-lg border border-blue-100 bg-blue-50 p-7">
            <h2 className="mb-5 text-xl font-semibold text-slate-900">{t.contactTitle}</h2>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href={whatsappUrl(dictionary[lang].floatingWhatsApp.message)} target="_blank" rel="noopener noreferrer" data-umami-event="whatsapp-privasi" className="inline-flex items-center justify-center rounded-md bg-blue-700 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-800">
                {dictionary[lang].blogDetail.ctaWhatsApp}
              </a>
              <Link href={`${localizedPath('/', lang)}#contact`} className="inline-flex items-center justify-center rounded-md border border-blue-300 bg-white px-6 py-3 font-semibold text-blue-800 transition-colors hover:bg-blue-100">
                {t.contactForm}
              </Link>
            </div>
          </aside>
        </div>
      </div>
      <SiteFooter lang={lang} />
    </>
  );
}
