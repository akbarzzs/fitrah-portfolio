import Link from 'next/link';
import { dictionary, type Language } from '../../lib/dictionary';
import { localizedPath } from '../../lib/site';

export default function SiteFooter({ lang }: { lang: Language }) {
  const { footer, contact } = dictionary[lang];

  return (
    <footer className="py-8 bg-slate-900 border-t border-slate-800 text-slate-300 text-sm">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-center md:text-left">{footer}</p>
        <div className="flex gap-6">
          <Link href={localizedPath('/privacy', lang)} className="py-1 hover:text-white transition-colors">
            {contact.privacy}
          </Link>
        </div>
      </div>
    </footer>
  );
}
