'use client';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { dictionary, isLanguage } from '../../lib/dictionary';
import { localizedPath } from '../../lib/site';

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { lang } = useParams<{ lang: string }>();
  const currentLang = isLanguage(lang) ? lang : 'id';
  const t = dictionary[currentLang].errorPage;

  return (
    <div className="min-h-[75vh] flex flex-col justify-center items-center text-center px-6 bg-slate-50">
      <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">{t.title}</h1>
      <p className="text-slate-600 mb-8 max-w-md mx-auto">{t.description}</p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={reset} className="px-7 py-3.5 bg-blue-700 text-white font-semibold rounded-md hover:bg-blue-800 transition-colors">
          {t.retry}
        </button>
        <Link href={localizedPath('/', currentLang)} className="px-7 py-3.5 border border-slate-300 bg-white text-slate-800 font-semibold rounded-md hover:bg-slate-100 transition-colors">
          {t.home}
        </Link>
      </div>
    </div>
  );
}
