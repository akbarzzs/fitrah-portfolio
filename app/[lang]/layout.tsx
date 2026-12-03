import '../globals.css';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Navbar from '../../components/navbar';
import FloatingWA from '../../components/floatingwa';
import { isLanguage } from '../../lib/dictionary';
import { ogImages, siteUrl } from '../../lib/site';

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: 'Konsultan SOP & Job Description Perusahaan',
    template: '%s | Fitrah Ali Akbar',
  },
  description: 'Hentikan ketergantungan operasional bisnis pada figur tertentu. Layanan jasa pembuatan SOP, audit proses bisnis, dan sistem operasional oleh eks-Director HR Hotel Bintang 5.',
  openGraph: {
    title: 'Jasa Pembuatan SOP & Sistem Manajemen Perusahaan',
    description: 'Kami bantu susun SOP terstruktur, praktis, dan siap dieksekusi tim tanpa perlu Anda awasi 24/7.',
    siteName: 'Konsultan SOP & Job Description',
    locale: 'id_ID',
    type: 'website',
    images: ogImages('id', 'Konsultan SOP & Job Description'),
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
      </body>
    </html>
  );
}