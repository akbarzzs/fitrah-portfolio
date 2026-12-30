'use client';
import Link from "next/link";
import { useState, useEffect, type MouseEvent } from "react";
import { usePathname } from "next/navigation";
import { dictionary, type Language } from "../lib/dictionary";
import { localizedPath } from "../lib/site";

function NavbarContent({ lang }: { lang: Language }) {
  const [activeSection, setActiveSection] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const t = dictionary[lang].nav;
  const newLang: Language = lang === 'id' ? 'en' : 'id';
  const homePath = localizedPath('/', lang);
  const blogPath = localizedPath('/blog', lang);
  const currentPrefix = `/${lang}`;
  const routePath = pathname === currentPrefix
    ? '/'
    : pathname.startsWith(`${currentPrefix}/`)
      ? pathname.slice(currentPrefix.length)
      : '/';

  const preserveLanguageLocation = (event: MouseEvent<HTMLAnchorElement>, targetLang: Language) => {
    const params = new URLSearchParams(window.location.search);
    params.delete('lang');
    const query = params.toString();
    const hash = routePath === '/' ? window.location.hash : '';
    event.currentTarget.href =
      `${localizedPath(routePath, targetLang)}${query ? `?${query}` : ''}${hash}`;
  };

  useEffect(() => {
    const sectionIds = ["services", "about", "experience", "contact"];

    const updateActiveSection = () => {
      if (pathname !== homePath) {
        setActiveSection("");
        return;
      }

      const activationPoint = window.innerHeight * 0.4;
      const currentSection = sectionIds
        .map((id) => document.getElementById(id))
        .filter((section): section is HTMLElement => section !== null)
        .filter((section) => section.getBoundingClientRect().top <= activationPoint)
        .at(-1);

      setActiveSection(currentSection?.id ?? "");
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [homePath, pathname]);

  return (
    <nav aria-label={t.navigationLabel} className="sticky top-0 z-50 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 py-3.5 flex justify-between items-center">
        <Link href={homePath} className="flex min-w-0 max-w-[calc(100vw-6rem)] items-center gap-3 text-slate-900 hover:text-blue-700 transition-colors">
          <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-700 text-base font-bold tracking-tight text-white">SC</span>
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate text-lg font-semibold tracking-tight">{t.logoText}</span>
            <span className="text-[11px] sm:text-xs font-medium text-slate-500">{t.logoTagline}</span>
          </span>
        </Link>

        <button
          type="button"
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-slate-700 hover:bg-slate-100"
          aria-label={menuOpen ? t.closeMenu : t.menu}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>

        <div className="hidden lg:flex gap-7 items-center font-medium text-sm text-slate-600">
          <Link href={homePath} className={`${pathname === homePath && activeSection === '' ? 'text-blue-700' : 'hover:text-blue-700'} py-2 transition-colors`}>{t.home}</Link>
          <Link href={`${homePath}#services`} className={`${activeSection === 'services' ? 'text-blue-700' : 'hover:text-blue-700'} py-2 transition-colors`}>{t.services}</Link>
          <Link href={`${homePath}#about`} className={`${activeSection === 'about' ? 'text-blue-700' : 'hover:text-blue-700'} py-2 transition-colors`}>{t.about}</Link>
          <Link href={`${homePath}#experience`} className={`${activeSection === 'experience' ? 'text-blue-700' : 'hover:text-blue-700'} py-2 transition-colors`}>{t.experience}</Link>
          <Link href={blogPath} className={`${pathname.includes('/blog') ? 'text-blue-700' : 'hover:text-blue-700'} py-2 transition-colors`}>{t.blog}</Link>
          <Link href={`${homePath}#contact`} className={`${activeSection === 'contact' ? 'text-blue-700' : 'hover:text-blue-700'} py-2 transition-colors`}>{t.contact}</Link>

          {/* Toggle Switch Button ID | EN */}
          <a
            href={localizedPath(routePath, newLang)}
            onClick={(event) => preserveLanguageLocation(event, newLang)}
            className="relative inline-flex items-center bg-slate-100 border border-slate-200 rounded-md p-1 w-20 h-9 transition-colors hover:border-slate-300"
          >
            {/* Sliding Pill Indicator */}
            <span
              className={`absolute top-1 bottom-1 w-[34px] rounded bg-blue-700 transition-transform duration-200 ease-in-out ${
                lang === 'en' ? 'translate-x-[36px]' : 'translate-x-0'
              }`}
            />
            {/* Labels */}
            <span className={`relative z-10 w-1/2 text-center text-xs font-semibold transition-colors select-none ${lang === 'id' ? 'text-white' : 'text-slate-600'}`}>
              ID
            </span>
            <span className={`relative z-10 w-1/2 text-center text-xs font-semibold transition-colors select-none ${lang === 'en' ? 'text-white' : 'text-slate-600'}`}>
              EN
            </span>
            <span className="sr-only"> {t.switchLanguage}</span>
          </a>
        </div>
      </div>
      <div id="mobile-navigation" className={`${menuOpen ? 'block' : 'hidden'} lg:hidden border-t border-slate-200 px-6 py-4`}>
        <div className="max-w-7xl mx-auto flex flex-col gap-1 font-medium text-sm text-slate-600">
          <Link onClick={() => setMenuOpen(false)} href={homePath} className="py-2 hover:text-blue-700">{t.home}</Link>
          <Link onClick={() => setMenuOpen(false)} href={`${homePath}#services`} className="py-2 hover:text-blue-700">{t.services}</Link>
          <Link onClick={() => setMenuOpen(false)} href={`${homePath}#about`} className="py-2 hover:text-blue-700">{t.about}</Link>
          <Link onClick={() => setMenuOpen(false)} href={`${homePath}#experience`} className="py-2 hover:text-blue-700">{t.experience}</Link>
          <Link onClick={() => setMenuOpen(false)} href={blogPath} className="py-2 hover:text-blue-700">{t.blog}</Link>
          <Link onClick={() => setMenuOpen(false)} href={`${homePath}#contact`} className="py-2 hover:text-blue-700">{t.contact}</Link>
          <div role="group" aria-label={t.switchLanguage} className="self-start mt-2 inline-flex rounded-md border border-slate-200 bg-slate-100 p-1">
            {lang === 'id' ? (
              <span aria-current="page" className="min-w-11 rounded bg-blue-700 px-3 py-2 text-center text-xs font-semibold text-white">ID</span>
            ) : (
              <a
                href={localizedPath(routePath, 'id')}
                onClick={(event) => preserveLanguageLocation(event, 'id')}
                className="min-w-11 rounded px-3 py-2 text-center text-xs font-semibold text-slate-600 transition-colors hover:text-slate-900"
              >
                ID
              </a>
            )}
            {lang === 'en' ? (
              <span aria-current="page" className="min-w-11 rounded bg-blue-700 px-3 py-2 text-center text-xs font-semibold text-white">EN</span>
            ) : (
              <a
                href={localizedPath(routePath, 'en')}
                onClick={(event) => preserveLanguageLocation(event, 'en')}
                className="min-w-11 rounded px-3 py-2 text-center text-xs font-semibold text-slate-600 transition-colors hover:text-slate-900"
              >
                EN
              </a>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default function Navbar({ lang }: { lang: Language }) {
  return <NavbarContent lang={lang} />;
}