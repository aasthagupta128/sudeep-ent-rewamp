import { Phone } from 'lucide-react';
import { HOSPITAL_CONTACT } from '../data/hospitalData';
import { LanguageCode, TRANSLATIONS } from '../data/translations';

interface AppointmentBannerProps {
  language: LanguageCode;
  title?: string;
  subtitle?: string;
}

export default function AppointmentBanner({
  language,
  title,
  subtitle,
}: AppointmentBannerProps) {
  const b = TRANSLATIONS[language].banner;

  return (
    <div className="rounded-2xl bg-crimson px-7 py-8 text-white sm:px-10 sm:py-10">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="max-w-xl">
          <p className="text-xs font-semibold tracking-wide text-red-100">
            {b.kicker}
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-[1.75rem]">
            {title ?? b.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-red-100 sm:text-base">
            {subtitle ?? b.subtitle}
          </p>
        </div>
        <a
          href={HOSPITAL_CONTACT.phoneHref}
          className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-white px-6 py-3 text-sm font-bold text-crimson whitespace-nowrap shrink-0 transition-transform duration-150 hover:-translate-y-0.5 hover:bg-red-50 tabular-nums sm:text-base"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span>{HOSPITAL_CONTACT.phoneDisplay}</span>
        </a>
      </div>
    </div>
  );
}
