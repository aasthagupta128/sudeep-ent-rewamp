import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import AppointmentBanner from '../components/AppointmentBanner';
import {
  IMAGES,
  SPECIAL_FACILITIES,
  SpecialtyCategory,
} from '../data/hospitalData';
import { LanguageCode, TRANSLATIONS } from '../data/translations';

interface FacilitiesPageProps {
  language: LanguageCode;
  initialFilter?: SpecialtyCategory;
}

export default function FacilitiesPage({
  language,
  initialFilter = 'all',
}: FacilitiesPageProps) {
  const [filter, setFilter] = useState<SpecialtyCategory>(initialFilter);
  const t = TRANSLATIONS[language];
  const f = t.facilities;

  useEffect(() => {
    setFilter(initialFilter);
  }, [initialFilter]);

  const filterTabs: Array<{ id: SpecialtyCategory; label: string }> = [
    { id: 'all', label: f.filterAll },
    { id: 'ear', label: f.filterEar },
    { id: 'nose', label: f.filterNose },
    { id: 'throat', label: f.filterThroat },
  ];

  const visibleFacilities =
    filter === 'all'
      ? SPECIAL_FACILITIES
      : SPECIAL_FACILITIES.filter((item) => item.category === filter);

  const jumpToProcedure = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* HEADER & OVERVIEW */}
      <section className="border-b border-slate-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-teal-clinical">
              {f.kicker}
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.1rem,3.8vw,3.25rem)] font-extrabold leading-[1.15] tracking-tight text-navy">
              {f.heading}
            </h1>
            <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-slate-600 sm:text-lg">
              {f.subtitle}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 items-stretch gap-8 overflow-hidden rounded-2xl border border-slate-200 bg-canvas lg:grid-cols-12">
            <div className="min-h-[260px] bg-slate-100 lg:col-span-6">
              <img
                src={IMAGES.modularOT}
                alt={f.heading}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center gap-4 p-8 text-base leading-relaxed text-slate-600 lg:col-span-6 lg:p-10">
              <p>{f.overviewP1}</p>
              <p>{f.overviewP2}</p>
            </div>
          </div>

          <div className="mt-12">
            <AppointmentBanner language={language} />
          </div>
        </div>
      </section>

      {/* GENERAL FACILITIES */}
      <section className="py-20">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-teal-clinical">
              {f.generalKicker}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              {f.generalHeading}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {f.generalItems.map((item, idx) => (
              <div key={item.title}>
                <span className="text-xs font-semibold text-teal-clinical tabular-nums">
                  0{idx + 1}.
                </span>
                <h3 className="mt-1.5 font-display text-base font-bold text-navy">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SPECIAL FACILITIES & SURGERIES */}
      <section className="border-t border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-teal-clinical">
                {f.specialKicker}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                {f.specialHeading}
              </h2>
            </div>

            <div
              role="tablist"
              aria-label={f.specialHeading}
              className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
            >
              {filterTabs.map((tab) => {
                const count =
                  tab.id === 'all'
                    ? SPECIAL_FACILITIES.length
                    : SPECIAL_FACILITIES.filter((item) => item.category === tab.id)
                        .length;
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className={`rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 sm:text-sm ${
                      active
                        ? 'bg-white text-navy shadow-sm'
                        : 'text-slate-600 hover:text-navy'
                    }`}
                  >
                    {tab.label} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Jump Directory */}
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-y border-slate-200 py-4 text-sm">
            {visibleFacilities.map((fac) => {
              const info = f.items[fac.id];
              return (
                <button
                  key={fac.id}
                  type="button"
                  onClick={() => jumpToProcedure(fac.id)}
                  className="font-medium text-slate-600 transition-colors hover:text-teal-clinical whitespace-nowrap"
                >
                  <span className="mr-1.5 text-xs text-slate-400 tabular-nums">
                    {fac.index}
                  </span>
                  {info.title}
                </button>
              );
            })}
          </div>

          {/* Procedure Cards */}
          <div className="mt-10 divide-y divide-slate-200">
            {visibleFacilities.map((fac) => {
              const info = f.items[fac.id];
              return (
                <article
                  key={fac.id}
                  id={fac.id}
                  className="scroll-mt-24 grid grid-cols-1 gap-6 py-10 lg:grid-cols-12 lg:gap-10"
                >
                  <div className="lg:col-span-4">
                    <p className="text-xs font-medium text-slate-500">
                      <span className="tabular-nums">{fac.index}</span> ·{' '}
                      {info.categoryLabel}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-navy">
                      {info.title}
                    </h3>
                    <a
                      href={fac.referenceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-clinical transition-colors hover:text-navy"
                    >
                      <span>{info.referenceLabel}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="lg:col-span-8">
                    <p className="text-base leading-relaxed text-slate-700">
                      {info.description}
                    </p>
                    <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-6">
                      <h4 className="text-xs font-semibold tracking-wide text-navy">
                        {f.postCareLabel}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {info.afterCare}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
