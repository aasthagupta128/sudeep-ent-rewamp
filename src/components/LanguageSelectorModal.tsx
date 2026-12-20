import { Globe, X } from 'lucide-react';
import {
  LANGUAGE_OPTIONS,
  LanguageCode,
} from '../data/translations';

interface LanguageSelectorModalProps {
  isOpen: boolean;
  currentLanguage: LanguageCode | null;
  onSelect: (lang: LanguageCode) => void;
  onClose?: () => void;
}

export default function LanguageSelectorModal({
  isOpen,
  currentLanguage,
  onSelect,
  onClose,
}: LanguageSelectorModalProps) {
  if (!isOpen) return null;

  const canDismiss = Boolean(currentLanguage && onClose);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="language-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-navy/75 p-4 backdrop-blur-md"
      onClick={() => {
        if (canDismiss && onClose) onClose();
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-2xl sm:p-9"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-teal-clinical">
            <Globe className="h-5 w-5" aria-hidden="true" />
          </div>
          {canDismiss && onClose && (
            <button
              type="button"
              aria-label="Close language selector"
              onClick={onClose}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:bg-slate-50 hover:text-navy"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <p className="mt-5 text-xs font-semibold tracking-wide text-teal-clinical">
          Sudeep ENT Hospital
        </p>

        <h2
          id="language-modal-title"
          className="mt-2 font-display text-2xl font-bold leading-snug tracking-tight text-navy"
        >
          Choose your language
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
          अपनी पसंदीदा भाषा चुनें · તમારી પસંદગીની ભાષા પસંદ કરો
        </p>

        <div className="mt-7 flex flex-col gap-3">
          {LANGUAGE_OPTIONS.map((option) => {
            const isCurrent = currentLanguage === option.code;
            return (
              <button
                key={option.code}
                type="button"
                onClick={() => onSelect(option.code)}
                className={`flex min-h-[64px] w-full items-center justify-between rounded-xl border px-5 py-3.5 text-left transition-colors duration-150 ${
                  isCurrent
                    ? 'border-teal-clinical bg-sky-50/60 text-navy'
                    : 'border-slate-200 bg-white text-navy hover:border-navy hover:bg-slate-50'
                }`}
              >
                <div>
                  <div className="font-display text-lg font-bold leading-tight text-navy">
                    {option.nativeLabel}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500">
                    {option.promptCta}
                  </div>
                </div>
                <span className="text-xs font-semibold text-teal-clinical">
                  {option.englishLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
