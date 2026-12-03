import './globals.css';
import type { Metadata } from 'next';
import { headers } from 'next/headers';
import Link from 'next/link';
import { dictionary } from '../lib/dictionary';

export const metadata: Metadata = {
  title: '404 | Fitrah Ali Akbar',
  robots: {
    index: false,
    follow: false,
  },
};

export const instant = false;

export default async function GlobalNotFound() {
  const requestHeaders = await headers();
  const lang = requestHeaders.get('x-not-found-language') === 'en' ? 'en' : 'id';
  const content = dictionary[lang].notFound;

  return (
    <html lang={lang} className="scroll-smooth" data-scroll-behavior="smooth">
      <body className="font-sans bg-slate-50 text-slate-800 antialiased">
        <main className="min-h-screen flex flex-col justify-center items-center text-center px-6">
          <h1 className="text-8xl md:text-9xl font-bold text-slate-200 mb-6 tracking-tight">404</h1>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">{content.title}</h2>
          <p className="text-slate-600 mb-8 max-w-md">
            {content.description}
          </p>
          <Link href={`/${lang}`} className="px-7 py-3.5 bg-blue-700 text-white font-semibold rounded-md hover:bg-blue-800 transition-colors">
            {content.home}
          </Link>
        </main>
      </body>
    </html>
  );
}
