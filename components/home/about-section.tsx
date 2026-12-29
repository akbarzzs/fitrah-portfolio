import Link from 'next/link';
import FadeUp from '../fadeup';
import { dictionary, type Language } from '../../lib/dictionary';
import { localizedPath } from '../../lib/site';

export default function AboutSection({ lang }: { lang: Language }) {
  const { about } = dictionary[lang];
  const points = [
    { title: about.point1Title, desc: about.point1Desc },
    { title: about.point2Title, desc: about.point2Desc },
  ];

  return (
    <section id="about" className="scroll-mt-24 bg-slate-50 border-y border-slate-200 py-20 md:py-24">
      <div className="max-w-7xl mx-auto px-6 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <FadeUp>
            <p className="mb-3 text-sm font-semibold tracking-wide text-blue-700">{about.badge}</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-5 leading-tight tracking-tight text-slate-900">
              {about.titlePart1} <span className="text-blue-700">{about.titlePart2}</span>
            </h2>
            <p className="mb-8 text-lg leading-relaxed text-slate-600">{about.desc}</p>
            <ul className="space-y-6 border-t border-slate-200 pt-8">
              {points.map((point) => (
                <li key={point.title} className="flex gap-4">
                  <svg className="mt-0.5 h-6 w-6 shrink-0 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <h3 className="mb-1 font-semibold text-slate-900">{point.title}</h3>
                    <p className="text-sm leading-relaxed text-slate-600">{point.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </FadeUp>
        </div>

        <div className="lg:col-span-7">
          <FadeUp delay={150}>
            <h3 className="mb-4 text-sm font-semibold text-slate-600">{about.industriesTitle}</h3>
            <ul className="grid gap-4 sm:grid-cols-2">
              {about.industries.map((industry) => (
                <li key={industry.name} className="rounded-xl border border-slate-200 bg-white p-6">
                  <p className="mb-2 text-xl font-semibold text-slate-900">{industry.name}</p>
                  <p className="text-sm leading-relaxed text-slate-600">{industry.desc}</p>
                </li>
              ))}
              <li className="flex flex-col justify-center rounded-xl bg-blue-700 p-6">
                <p className="mb-2 text-xl font-semibold text-white">{about.industriesNote}</p>
                <Link href={`${localizedPath('/', lang)}#contact`} className="font-semibold text-white underline underline-offset-4">
                  {about.industriesCta} →
                </Link>
              </li>
            </ul>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
