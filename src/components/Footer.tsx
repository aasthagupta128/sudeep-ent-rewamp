import { Globe, Phone } from 'lucide-react';
import {
  CENTER_LOCATIONS,
  HOSPITAL_CONTACT,
  PageId,
} from '../data/hospitalData';
import {
  LANGUAGE_OPTIONS,
  LanguageCode,
  TRANSLATIONS,
} from '../data/translations';

interface FooterProps {
  language: LanguageCode;
  onNavigate: (page: PageId, hash?: string) => void;
  onSelectLanguage: (lang: LanguageCode) => void;
}

export default function Footer({
  language,
  onNavigate,
  onSelectLanguage,
}: FooterProps) {
  const t = TRANSLATIONS[language];

  return (
    <footer className="bg-navy text-slate-300">
      <div className="mx-auto max-w-[1220px] px-6 py-16">
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-display text-2xl font-extrabold tracking-tight text-white transition-opacity hover:opacity-85"
            >
              {t.brandFull}
            </button>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              {t.footer.tagline}
            </p>
            <a
              href={HOSPITAL_CONTACT.phoneHref}
              className="mt-6 inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-white/10 tabular-nums"
            >
              <Phone className="h-4 w-4 text-sky-300" aria-hidden="true" />
              <span>{HOSPITAL_CONTACT.phoneDisplay}</span>
            </a>
          </div>

          {/* Navigation Mirror */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold tracking-wide text-white">
              {t.footer.hospitalHeading}
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  {t.nav.home}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  {t.nav.about}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('facilities')}
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  {t.nav.facilities}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('mentions')}
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  {t.nav.mentions}
                </button>
              </li>
            </ul>
          </div>

          {/* Centers Summary */}
          <div className="md:col-span-5">
            <h3 className="font-display text-sm font-semibold tracking-wide text-white">
              {t.footer.centersHeading}
            </h3>
            <ul className="mt-4 space-y-4 text-sm">
              {CENTER_LOCATIONS.map((center) => {
                const loc = t.centers[center.id];
                return (
                  <li
                    key={center.id}
                    className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between"
                  >
                    <span className="font-semibold text-white">
                      {loc.city}{' '}
                      <span className="font-normal text-slate-400">
                        · {loc.area}
                      </span>
                    </span>
                    <span className="text-slate-300 tabular-nums whitespace-nowrap">
                      {center.timings}
                    </span>
                  </li>
                );
              })}
              <li className="pt-1 text-slate-400">{t.footer.sundayClosed}</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {t.brandFull}. {t.footer.copyrightSuffix}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-slate-400">
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.footer.languageLabel}:</span>
            </span>
            {LANGUAGE_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => onSelectLanguage(opt.code)}
                className={`text-xs transition-colors ${
                  language === opt.code
                    ? 'font-bold text-white underline underline-offset-4'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {opt.nativeLabel}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
