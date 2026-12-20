import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  Phone,
  Star,
} from 'lucide-react';
import AppointmentBanner from '../components/AppointmentBanner';
import {
  CENTER_LOCATIONS,
  DOCTOR_PROFILES,
  HOSPITAL_CONTACT,
  HOSPITAL_STATS,
  IMAGES,
  PATIENT_REVIEWS,
  PageId,
  SpecialtyCategory,
} from '../data/hospitalData';
import {
  LANGUAGE_OPTIONS,
  LanguageCode,
  TRANSLATIONS,
} from '../data/translations';

interface HomePageProps {
  language: LanguageCode;
  onNavigate: (page: PageId, hash?: string, filter?: SpecialtyCategory) => void;
  onSelectLanguage: (lang: LanguageCode) => void;
}

const CARE_CATEGORIES: Array<Exclude<SpecialtyCategory, 'all'>> = [
  'ear',
  'nose',
  'throat',
];

export default function HomePage({
  language,
  onNavigate,
  onSelectLanguage,
}: HomePageProps) {
  const t = TRANSLATIONS[language];
  const h = t.home;

  return (
    <div>
      {/* HERO SPLIT */}
      <section className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto max-w-[1220px] px-6 py-14 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy Column */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold tracking-wide text-teal-clinical">
                {h.heroKicker}
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.15rem,4vw,3.4rem)] font-extrabold leading-[1.14] tracking-tight text-navy">
                {h.heroTitle}
              </h1>
              <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-slate-600 sm:text-[1.0625rem]">
                {h.heroDesc}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={HOSPITAL_CONTACT.phoneHref}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-navy px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-navy-soft tabular-nums"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {h.heroPrimaryCta} · {HOSPITAL_CONTACT.phoneDisplay}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('facilities')}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-navy whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-navy hover:bg-slate-50"
                >
                  <span>{h.heroSecondaryCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Subtle inline language switch */}
              <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <Globe className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                {LANGUAGE_OPTIONS.map((opt, idx) => (
                  <span key={opt.code} className="inline-flex items-center gap-2">
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    <button
                      type="button"
                      onClick={() => onSelectLanguage(opt.code)}
                      className={`transition-colors ${
                        language === opt.code
                          ? 'font-bold text-navy underline underline-offset-4'
                          : 'font-medium text-slate-500 hover:text-teal-clinical'
                      }`}
                    >
                      {opt.nativeLabel}
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* Right Image Column */}
            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] overflow-hidden rounded-2xl bg-slate-100">
                <img
                  src={IMAGES.heroSuite}
                  alt={h.heroImageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover lg:aspect-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FULL-WIDTH MILESTONE STRIP */}
      <section aria-label="Hospital milestones" className="bg-navy text-white">
        <div className="mx-auto max-w-[1220px] px-6 py-10">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-0">
            {HOSPITAL_STATS.map((stat, idx) => (
              <div
                key={stat.value}
                className={`${
                  idx > 0 ? 'lg:border-l lg:border-white/15 lg:pl-8' : ''
                }`}
              >
                <div className="font-display text-2xl font-bold tracking-tight text-white tabular-nums sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm text-slate-300">
                  {h.statsLabels[idx]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CENTERS & TIMINGS */}
      <section className="py-20">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-teal-clinical">
              {h.centersKicker}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              {h.centersHeading}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CENTER_LOCATIONS.map((center) => {
              const loc = t.centers[center.id];
              return (
                <article
                  key={center.id}
                  className="flex flex-col rounded-xl border border-slate-200 bg-white p-7 transition-colors duration-150 hover:border-slate-300"
                >
                  <p className="text-xs font-medium text-slate-500">
                    {loc.area} · {loc.established}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold text-navy">
                    {loc.city}
                  </h3>
                  <p className="mt-3 text-sm font-semibold text-slate-800 tabular-nums">
                    {h.days} · {center.timings}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {loc.address}
                  </p>
                  <a
                    href={center.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-teal-clinical transition-colors hover:text-navy"
                  >
                    <span>{h.openMaps}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* COCHLEAR IMPLANT SPOTLIGHT */}
      <section className="pb-20">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="overflow-hidden rounded-2xl bg-navy text-white">
            <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
              <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-7">
                <p className="text-xs font-semibold tracking-wide text-sky-300">
                  {h.cochlearKicker}
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-[2.25rem]">
                  {h.cochlearHeading}
                </h2>
                <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-slate-300">
                  {h.cochlearDesc}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href={HOSPITAL_CONTACT.phoneHref}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-bold text-navy whitespace-nowrap shrink-0 transition-colors hover:bg-slate-100 tabular-nums"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {h.cochlearCall} {HOSPITAL_CONTACT.phoneDisplay}
                    </span>
                  </a>
                  <a
                    href={HOSPITAL_CONTACT.cochlearReferenceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-white/25 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-white/10"
                  >
                    <span>{h.cochlearOverview}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
              <div className="min-h-[260px] bg-slate-800 lg:col-span-5">
                <img
                  src={IMAGES.cochlearCare}
                  alt={h.cochlearHeading}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOCUSED ENT CARE */}
      <section className="border-y border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-teal-clinical">
                {h.careKicker}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                {h.careHeading}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('facilities')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-clinical transition-colors hover:text-navy whitespace-nowrap shrink-0"
            >
              <span>{h.viewAllProcedures}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-12 divide-y divide-slate-200 border-t border-b border-slate-200">
            {h.careAreas.map((area, idx) => (
              <div
                key={area.title}
                className="grid grid-cols-1 items-start gap-4 py-8 md:grid-cols-12 md:items-center md:gap-8"
              >
                <div className="flex items-baseline gap-4 md:col-span-4">
                  <span className="text-sm font-semibold text-teal-clinical tabular-nums">
                    0{idx + 1}.
                  </span>
                  <h3 className="font-display text-2xl font-bold text-navy">
                    {area.title}
                  </h3>
                </div>
                <div className="md:col-span-6">
                  <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                    {area.description}
                  </p>
                  <p className="mt-2 text-xs font-medium text-slate-500">
                    {area.highlights}
                  </p>
                </div>
                <div className="md:col-span-2 md:text-right">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('facilities', undefined, CARE_CATEGORIES[idx])
                    }
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-teal-clinical whitespace-nowrap shrink-0"
                  >
                    <span>{h.explore}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KNOW YOUR DOCTORS */}
      <section className="py-20">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-teal-clinical">
                {h.doctorsKicker}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                {h.doctorsHeading}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-clinical transition-colors hover:text-navy whitespace-nowrap shrink-0"
            >
              <span>{h.fullDoctorProfiles}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {DOCTOR_PROFILES.map((doc) => {
              const info = t.doctors[doc.id];
              return (
                <article
                  key={doc.id}
                  className="grid grid-cols-1 overflow-hidden rounded-2xl border border-slate-200 bg-white sm:grid-cols-12"
                >
                  <div className="aspect-[4/5] bg-slate-100 sm:col-span-5 sm:aspect-auto">
                    <img
                      src={doc.image}
                      alt={info.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-7 sm:col-span-7">
                    <p className="text-xs font-medium text-teal-clinical">
                      {info.experience}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-bold text-navy">
                      {info.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-slate-600">
                      {info.role}
                    </p>
                    <div className="my-5 h-px bg-slate-200" />
                    <ul className="space-y-1.5 text-sm text-slate-700">
                      {info.qualifications.map((q) => (
                        <li key={q}>{q}</li>
                      ))}
                    </ul>
                    <p className="mt-4 text-xs text-slate-500">
                      {info.specialisations.join(' · ')}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="border-y border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] overflow-hidden rounded-2xl bg-slate-100">
                <img
                  src={IMAGES.modularOT}
                  alt={h.whyHeading}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold tracking-wide text-teal-clinical">
                {h.whyKicker}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                {h.whyHeading}
              </h2>

              <div className="mt-8 divide-y divide-slate-200 border-t border-slate-200">
                {h.whyPoints.map((item, idx) => (
                  <div key={item.title} className="py-5">
                    <div className="flex items-baseline gap-3">
                      <span className="text-xs font-semibold text-teal-clinical tabular-nums">
                        0{idx + 1}.
                      </span>
                      <h3 className="font-display text-lg font-bold text-navy">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 pl-6 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-16">
            <AppointmentBanner language={language} />
          </div>
        </div>
      </section>

      {/* PATIENT REVIEWS */}
      <section className="py-20">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-teal-clinical">
              {h.reviewsKicker}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              {h.reviewsHeading}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PATIENT_REVIEWS.map((review) => {
              const localized = t.reviews[review.id];
              return (
                <figure
                  key={review.id}
                  className="flex flex-col rounded-xl border border-slate-200 bg-white p-7"
                >
                  <div
                    className="flex items-center gap-1 text-amber-500"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-700 sm:text-[0.95rem]">
                    “{localized.quote}”
                  </blockquote>
                  <figcaption className="mt-6 border-t border-slate-100 pt-4">
                    <div className="text-sm font-bold text-navy">
                      {localized.author}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-500">
                      {localized.treatment} · {localized.location}
                    </div>
                  </figcaption>
                </figure>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={HOSPITAL_CONTACT.reviewSubmitUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-soft"
            >
              {h.leaveReview}
            </a>
            <a
              href={HOSPITAL_CONTACT.googleReviewsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-slate-50"
            >
              <span>{h.readMoreReviews}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
