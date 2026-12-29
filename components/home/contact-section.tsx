import { whatsappUrl } from '../../lib/contact';
import { dictionary, type Language } from '../../lib/dictionary';
import FadeUp from '../fadeup';
import ContactForm from '../contactform';

export default function ContactSection({ lang }: { lang: Language }) {
  const { contact, floatingWhatsApp } = dictionary[lang];

  return (
    <section id="contact" className="scroll-mt-24 py-20 md:py-24 bg-slate-100 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        <FadeUp>
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight leading-tight text-slate-900">{contact.title}</h2>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed max-w-md">{contact.desc}</p>
              <a href={whatsappUrl(floatingWhatsApp.message)} target="_blank" rel="noopener noreferrer" data-umami-event="whatsapp-kontak" className="inline-flex items-center gap-3 text-slate-700 hover:text-blue-700 transition-colors group">
                <span className="p-3 bg-white border border-slate-200 rounded-md group-hover:border-blue-300 transition-colors" aria-hidden="true">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.9 9.9 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                </span>
                <span className="font-medium">{contact.whatsappBtn}</span>
              </a>
            </div>
            <ContactForm lang={lang} />
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
