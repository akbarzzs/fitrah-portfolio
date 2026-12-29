import Link from 'next/link';
import Image from 'next/image';
import FadeUp from '../fadeup';
import { dictionary, type Language } from '../../lib/dictionary';
import { localizedPath } from '../../lib/site';

export default function HeroSection({ lang }: { lang: Language }) {
  const { hero } = dictionary[lang];

  return (
    <section className="relative isolate flex items-center overflow-hidden bg-slate-50 px-6 pt-6 pb-16 md:py-28">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-0 md:gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="relative z-10 flex flex-col items-start text-left lg:col-span-6">
          <FadeUp>
            <div className="mb-6 inline-block border-l-2 border-blue-600 px-3 py-1 text-sm font-semibold tracking-wide text-blue-700">
              {hero.badge}
            </div>
            <h1 className="mb-6 text-4xl font-bold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
              {hero.titleMain} <br />
              <span className="text-blue-700">{hero.titleHighlight}</span>
            </h1>
            <p className="mb-8 max-w-xl text-lg leading-relaxed text-slate-600">
              {hero.desc}
            </p>
            <div>
              <Link
                href={`${localizedPath('/', lang)}#contact`}
                data-umami-event="konsultasi-hero"
                className="group inline-flex w-fit max-w-full items-center justify-center gap-2 rounded-md border border-blue-500 bg-blue-700 px-7 py-3.5 font-semibold text-white transition-colors duration-200 hover:bg-blue-800"
              >
                {hero.ctaPrimary}
                <svg className="h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </Link>
            </div>
          </FadeUp>
        </div>

        <div className="absolute inset-0 z-0 md:relative md:aspect-[16/9] lg:col-span-6 lg:col-start-7 lg:aspect-[4/3] md:overflow-hidden md:rounded-lg md:border md:border-slate-200 md:bg-white md:shadow-sm">
          <Image
            src="/images/hero-sop.webp"
            alt={hero.widgetImageAlt}
            fill
            sizes="(max-width: 1023px) 100vw, (max-width: 1536px) 50vw, 40vw"
            className="absolute inset-0 h-full w-full scale-105 object-cover blur-[2px] md:scale-100 md:blur-none"
            loading="eager"
            fetchPriority="high"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-slate-50/85 md:hidden" />
        </div>
      </div>
    </section>
  );
}
