import { ArrowUpRight, Phone } from 'lucide-react';
import AppointmentBanner from '../components/AppointmentBanner';
import {
  CENTER_LOCATIONS,
  DOCTOR_PROFILES,
  HOSPITAL_CONTACT,
  IMAGES,
} from '../data/hospitalData';
import { LanguageCode, TRANSLATIONS } from '../data/translations';

interface AboutPageProps {
  language: LanguageCode;
}

export default function AboutPage({ language }: AboutPageProps) {
  const t = TRANSLATIONS[language];
  const a = t.about;

  return (
    <div>
      {/* EDITORIAL HEADER */}
      <section className="border-b border-slate-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-teal-clinical">
              {a.kicker}
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.1rem,3.8vw,3.25rem)] font-extrabold leading-[1.15] tracking-tight text-navy">
              {a.heading}
            </h1>
            <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-slate-600 sm:text-lg">
              {a.subtitle}
            </p>
          </div>

          <div className="mt-10 aspect-[16/8] w-full overflow-hidden rounded-2xl bg-slate-100">
            <img
              src={IMAGES.hospitalLobby}
              alt={t.brandFull}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* CORE PILLARS */}
      <section className="py-20">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {a.pillars.map((pillar, idx) => (
              <div key={pillar.title} className="border-t border-slate-300 pt-6">
                <span className="text-xs font-semibold text-teal-clinical tabular-nums">
                  0{idx + 1}.
                </span>
                <h2 className="mt-2 font-display text-xl font-bold text-navy">
                  {pillar.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[0.95rem]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SPECIALIST BIOGRAPHIES */}
      <section className="border-y border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-teal-clinical">
              {a.specialistsKicker}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              {a.specialistsHeading}
            </h2>
          </div>

          <div className="mt-12 space-y-10">
            {DOCTOR_PROFILES.map((doc) => {
              const info = t.doctors[doc.id];
              return (
                <article
                  key={doc.id}
                  className="grid grid-cols-1 overflow-hidden rounded-2xl border border-slate-200 bg-canvas lg:grid-cols-12"
                >
                  <div className="aspect-[4/5] bg-slate-100 lg:col-span-4 lg:aspect-auto">
                    <img
                      src={doc.image}
                      alt={info.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-8 lg:col-span-8 lg:p-12">
                    <p className="text-xs font-semibold text-teal-clinical">
                      {info.experience}
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy">
                      {info.name}
                    </h3>
                    <p className="mt-1 text-base font-medium text-slate-700">
                      {info.role}
                    </p>
                    <p className="mt-5 max-w-[62ch] text-base leading-relaxed text-slate-600">
                      {info.summary}
                    </p>

                    <div className="mt-8 grid grid-cols-1 gap-8 border-t border-slate-200 pt-7 sm:grid-cols-2">
                      <div>
                        <h4 className="text-xs font-semibold text-slate-500">
                          {a.educationLabel}
                        </h4>
                        <ul className="mt-3 space-y-2 text-sm font-medium text-navy">
                          {info.qualifications.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold text-slate-500">
                          {a.specialisationsLabel}
                        </h4>
                        <ul className="mt-3 space-y-2 text-sm font-medium text-navy">
                          {info.specialisations.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-16">
            <AppointmentBanner language={language} />
          </div>
        </div>
      </section>

      {/* LOCATIONS & CONTACT */}
      <section id="locations" className="scroll-mt-20 py-20">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-teal-clinical">
              {a.locationsKicker}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              {a.locationsHeading}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CENTER_LOCATIONS.map((center) => {
              const loc = t.centers[center.id];
              return (
                <article
                  key={center.id}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-white p-8"
                >
                  <p className="text-xs font-medium text-slate-500">
                    {loc.established} · {loc.area}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold text-navy">
                    {t.brandFull}, {loc.city}
                  </h3>

                  <dl className="mt-6 space-y-4 text-sm">
                    <div>
                      <dt className="text-xs font-medium text-slate-500">
                        {a.hoursLabel}
                      </dt>
                      <dd className="mt-0.5 font-semibold text-slate-800 tabular-nums">
                        {t.home.days} · {center.timings}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-slate-500">
                        {a.phoneLabel}
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={HOSPITAL_CONTACT.phoneHref}
                          className="inline-flex items-center gap-1.5 font-semibold text-navy transition-colors hover:text-teal-clinical tabular-nums"
                        >
                          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{center.phone}</span>
                        </a>
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-slate-500">
                        {a.addressLabel}
                      </dt>
                      <dd className="mt-0.5 leading-relaxed text-slate-600">
                        {loc.address}
                      </dd>
                    </div>
                  </dl>

                  <a
                    href={center.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-teal-clinical transition-colors hover:text-navy"
                  >
                    <span>{a.directionsCta}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
