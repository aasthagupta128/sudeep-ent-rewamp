import { useState } from 'react';
import { Globe, Menu, Phone, X } from 'lucide-react';
import { HOSPITAL_CONTACT, PageId } from '../data/hospitalData';
import {
  LANGUAGE_OPTIONS,
  LanguageCode,
  TRANSLATIONS,
} from '../data/translations';

interface NavbarProps {
  activePage: PageId;
  language: LanguageCode;
  onNavigate: (page: PageId, hash?: string) => void;
  onSelectLanguage: (lang: LanguageCode) => void;
}

export default function Navbar({
  activePage,
  language,
  onNavigate,
  onSelectLanguage,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = TRANSLATIONS[language];

  const navItems: Array<{ label: string; page: PageId; hash?: string }> = [
    { label: t.nav.home, page: 'home' },
    { label: t.nav.about, page: 'about' },
    { label: t.nav.facilities, page: 'facilities' },
    { label: t.nav.mentions, page: 'mentions' },
    { label: t.nav.locations, page: 'about', hash: 'locations' },
  ];

  const handleLinkClick = (page: PageId, hash?: string) => {
    setMobileOpen(false);
    onNavigate(page, hash);
  };

  return (
    <header className="sticky top-0 z-50 h-16 w-full border-b border-slate-200/90 bg-white/92 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1220px] items-center justify-between gap-8 px-6">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="font-display text-xl font-extrabold tracking-tight text-navy whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-80"
        >
          {t.brandShort}
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {navItems.map((item) => {
            const isActive = !item.hash && activePage === item.page;
            return (
              <button
                key={item.page + (item.hash ?? '')}
                type="button"
                onClick={() => handleLinkClick(item.page, item.hash)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-navy font-semibold'
                    : 'text-slate-600 hover:text-navy'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-teal-clinical"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={HOSPITAL_CONTACT.phoneHref}
            className="hidden md:inline-flex items-center gap-2 rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-navy-soft"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.nav.bookCall}</span>
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-navy transition-colors duration-150 hover:bg-slate-50 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-b border-slate-200 bg-white px-6 py-5 shadow-lg md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = !item.hash && activePage === item.page;
              return (
                <button
                  key={item.page + (item.hash ?? '')}
                  type="button"
                  onClick={() => handleLinkClick(item.page, item.hash)}
                  className={`flex min-h-[44px] items-center justify-between border-b border-slate-100 py-2.5 text-left text-base font-medium transition-colors ${
                    isActive
                      ? 'text-teal-clinical font-semibold'
                      : 'text-slate-700'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}

            {/* Mobile Language Switcher */}
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 py-3">
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500">
                <Globe className="h-4 w-4" aria-hidden="true" />
                <span>{t.languagePrompt.changeLanguage}</span>
              </span>
              <div className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1">
                {LANGUAGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => {
                      onSelectLanguage(opt.code);
                      setMobileOpen(false);
                    }}
                    className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                      language === opt.code
                        ? 'bg-white text-navy shadow-sm'
                        : 'text-slate-600'
                    }`}
                  >
                    {opt.nativeLabel}
                  </button>
                ))}
              </div>
            </div>

            <a
              href={HOSPITAL_CONTACT.phoneHref}
              className="mt-4 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-navy px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-soft tabular-nums"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>
                {t.nav.callPrefix} {HOSPITAL_CONTACT.phoneDisplay}
              </span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
