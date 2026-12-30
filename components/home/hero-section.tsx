import Link from 'next/link';
import Image from 'next/image';
import FadeUp from '../fadeup';
import { dictionary, type Language } from '../../lib/dictionary';
import { localizedPath } from '../../lib/site';

export default function HeroSection({ lang }: { lang: Language }) {
  const { hero } = dictionary[lang];

  // Phone: photo behind the text. Tablet and up: text on the left, photo bleeds to the
  // right edge and fades into the text side. A portrait tablet gets a shorter hero so the
  // photo is not cropped to a narrow strip.
  return (
    <section className="relative isolate flex flex-col overflow-hidden bg-slate-50 md:min-h-[36rem] md:flex-row md:items-center lg:landscape:min-h-[calc(100svh-73px)] lg:landscape:max-h-[52rem]">
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-6 pb-16 md:py-10">
        <div className="md:max-w-[58%] lg:max-w-[38rem] 2xl:max-w-[46rem]">
          <FadeUp>
            <div className="mb-6 inline-block border-l-2 border-blue-600 px-3 py-1 text-sm font-semibold tracking-wide text-blue-700">
              {hero.badge}
            </div>
            <h1 className="mb-6 text-[clamp(2rem,10vw,2.75rem)] font-bold leading-[1.12] tracking-tight text-slate-900 min-[500px]:text-[2.4rem] sm:text-5xl md:text-[2.125rem] lg:text-4xl xl:text-5xl 2xl:text-6xl">
              <span className="block text-balance">{hero.titleMain} </span>
              <span className="block text-balance text-blue-700">{hero.titleHighlight}</span>
            </h1>
            <p className="mb-8 max-w-xl text-lg leading-relaxed text-slate-600 md:max-w-sm lg:max-w-md xl:max-w-lg">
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
      </div>

      <div className="absolute inset-0 z-0 overflow-hidden md:left-[46%] lg:left-[44%] 2xl:left-[50%]">
        <Image
          src="/images/hero-sop.webp"
          alt={hero.widgetImageAlt}
          fill
          sizes="(max-width: 1023px) 100vw, 60vw"
          className="scale-105 object-cover blur-[2px] md:scale-100 md:object-[32%_center] md:blur-none lg:object-center"
          loading="eager"
          fetchPriority="high"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-slate-50/85 md:bg-transparent md:bg-gradient-to-r md:from-slate-50 md:from-5% md:via-transparent md:via-30% md:to-transparent lg:via-40%" />
      </div>
    </section>
  );
}
