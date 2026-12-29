import FadeUp from '../fadeup';
import { dictionary, type Language } from '../../lib/dictionary';

// Same order as `services.items` in the dictionary.
const icons = [
  'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
  'M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2',
  'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z',
  'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
];

export default function ServicesSection({ lang }: { lang: Language }) {
  const { services } = dictionary[lang];

  return (
    <section id="services" className="scroll-mt-24 py-20 md:py-24 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        <FadeUp delay={100}>
          <div className="mb-12 md:flex md:justify-between md:items-end">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">{services.title}</h2>
              <p className="text-slate-500 text-lg">{services.desc}</p>
            </div>
          </div>
        </FadeUp>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {services.items.map((service, index) => (
            <FadeUp key={service.title} delay={index * 150}>
              <div className="bg-white h-full p-8 rounded-lg border border-slate-200 transition-colors duration-200 group">
                <div className="w-11 h-11 bg-slate-100 text-blue-700 rounded-md flex items-center justify-center mb-6">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={icons[index]}></path></svg>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-slate-800">{service.title}</h3>
                <p className="text-slate-500 leading-relaxed">{service.desc}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
