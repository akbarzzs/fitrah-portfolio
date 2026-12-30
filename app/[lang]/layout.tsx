import '../globals.css';
import type { Metadata } from 'next';
import Script from 'next/script';
import { notFound } from 'next/navigation';
import Navbar from '../../components/navbar';
import FloatingWA from '../../components/floatingwa';
import { isLanguage } from '../../lib/dictionary';
import { ogImages, siteUrl } from '../../lib/site';
import { umamiWebsiteId } from '../../lib/analytics';

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: 'S Consulting | Konsultan SOP & Job Description',
    template: '%s | S Consulting',
  },
  description: 'Hentikan ketergantungan operasional bisnis pada figur tertentu. Layanan jasa pembuatan SOP, audit proses bisnis, dan sistem operasional untuk koperasi, perhotelan, retail, tourism, dan startup.',
  openGraph: {
    title: 'Jasa Pembuatan SOP & Sistem Manajemen Perusahaan',
    description: 'Kami bantu susun SOP terstruktur, praktis, dan siap dieksekusi tim tanpa perlu Anda awasi 24/7.',
    siteName: 'S Consulting',
    locale: 'id_ID',
    type: 'website',
    images: ogImages('id', 'S Consulting'),
  },
  twitter: { card: 'summary_large_image' },
};

export function generateStaticParams() {
  return [{ lang: 'id' }, { lang: 'en' }];
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();

  return (
    <html lang={lang} className="scroll-smooth" data-scroll-behavior="smooth">
      <body className="font-sans bg-slate-50 text-slate-800 antialiased flex flex-col min-h-screen">
        <Navbar lang={lang} />
        <main className="flex-grow">
          {children}
          <FloatingWA lang={lang} />
        </main>
        {umamiWebsiteId && (
          <Script src="https://cloud.umami.is/script.js" data-website-id={umamiWebsiteId} />
        )}
      </body>
    </html>
  );
}