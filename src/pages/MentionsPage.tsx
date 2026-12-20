import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import MentionImage from '../components/MentionImage';
import {
  MENTION_MILESTONES,
  MentionCategory,
} from '../data/hospitalData';
import { LanguageCode, TRANSLATIONS } from '../data/translations';

interface MentionsPageProps {
  language: LanguageCode;
}

export default function MentionsPage({ language }: MentionsPageProps) {
  const [filter, setFilter] = useState<MentionCategory>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const m = TRANSLATIONS[language].mentions;

  const filterTabs: Array<{ id: MentionCategory; label: string }> = [
    { id: 'all', label: m.filterAll },
    { id: 'awards', label: m.filterAwards },
    { id: 'fellowships', label: m.filterFellowships },
    { id: 'community', label: m.filterCommunity },
  ];

  const visibleItems =
    filter === 'all'
      ? MENTION_MILESTONES
      : MENTION_MILESTONES.filter((item) => item.category === filter);

  const closeModal = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return prev === 0 ? visibleItems.length - 1 : prev - 1;
    });
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return prev === visibleItems.length - 1 ? 0 : prev + 1;
    });
  }, [visibleItems.length]);

  useEffect(() => {
    setActiveIndex(null);
  }, [filter]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, closeModal, showPrev, showNext]);

  const activeItem = activeIndex !== null ? visibleItems[activeIndex] : null;
  const activeCopy = activeItem ? m.items[activeItem.id] : null;

  return (
    <div>
      {/* HEADER */}
      <section className="border-b border-slate-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-teal-clinical">
                {m.kicker}
              </p>
              <h1 className="mt-3 font-display text-[clamp(2.1rem,3.8vw,3.25rem)] font-extrabold leading-[1.15] tracking-tight text-navy">
                {m.heading}
              </h1>
              <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-slate-600 sm:text-lg">
                {m.subtitle}
              </p>
            </div>

            <div
              role="tablist"
              aria-label={m.heading}
              className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
            >
              {filterTabs.map((tab) => {
                const count =
                  tab.id === 'all'
                    ? MENTION_MILESTONES.length
                    : MENTION_MILESTONES.filter((item) => item.category === tab.id)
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
        </div>
      </section>

      {/* EDITORIAL GALLERY GRID */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item, idx) => {
              const copy = m.items[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-left transition-colors duration-150 hover:border-teal-clinical"
                >
                  <MentionImage
                    src={item.image}
                    alt={copy.title}
                    category={item.category}
                    index={item.index}
                    aspectClassName="aspect-[4/3]"
                    objectPosition={item.imagePosition}
                  />

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-xs font-semibold text-teal-clinical tabular-nums">
                        {item.index}.
                      </span>
                      <span className="text-xs text-slate-500">
                        {copy.categoryLabel}
                      </span>
                    </div>

                    <h2 className="mt-3 font-display text-lg font-bold leading-snug text-navy transition-colors group-hover:text-teal-clinical">
                      {copy.title}
                    </h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                      {copy.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                      <span>{copy.location ?? TRANSLATIONS[language].brandFull}</span>
                      <span className="font-semibold text-navy group-hover:text-teal-clinical">
                        {copy.highlight
                          ? `${copy.highlight} · ${m.viewLabel}`
                          : m.viewLabel}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* KEYBOARD-ACCESSIBLE IMAGE & DETAIL LIGHTBOX */}
      {activeItem && activeCopy && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="mention-modal-title"
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            <div className="relative">
              <MentionImage
                src={activeItem.image}
                alt={activeCopy.title}
                category={activeItem.category}
                index={activeItem.index}
                aspectClassName="aspect-[16/10]"
                objectPosition={activeItem.imagePosition}
                eager
              />
              <button
                type="button"
                aria-label={m.closeModal}
                onClick={closeModal}
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-navy shadow-md transition-colors hover:bg-white hover:text-teal-clinical"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs font-medium text-slate-500">
                <span className="font-semibold text-teal-clinical tabular-nums">
                  {activeItem.index}
                </span>{' '}
                · {activeCopy.categoryLabel}
                {activeCopy.highlight ? ` · ${activeCopy.highlight}` : ''}
              </p>

              <h3
                id="mention-modal-title"
                className="mt-2 font-display text-2xl font-bold tracking-tight text-navy"
              >
                {activeCopy.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {activeCopy.description}
              </p>
              {activeCopy.location && (
                <p className="mt-3 text-xs font-medium text-slate-500">
                  {m.locationLabel} · {activeCopy.location}
                </p>
              )}

              <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-5">
                <button
                  type="button"
                  onClick={showPrev}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-sm font-semibold text-navy transition-colors hover:bg-slate-50"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>{m.previous}</span>
                </button>

                <span className="text-xs font-medium text-slate-500 tabular-nums">
                  {activeIndex + 1} / {visibleItems.length}
                </span>

                <button
                  type="button"
                  onClick={showNext}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-sm font-semibold text-navy transition-colors hover:bg-slate-50"
                >
                  <span>{m.next}</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
