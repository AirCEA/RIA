import {ArrowUpRight, Check, Copy} from 'lucide-react';
import type {LanguageCode, SectorGroup} from '../data/riaForms';

interface SectorSectionProps {
  sector: SectorGroup;
  highlightedLang: 'all' | LanguageCode;
  copiedFormId: string | null;
  onCopyLink: (id: string, href: string) => void;
}

export function SectorSection({
  sector,
  highlightedLang,
  copiedFormId,
  onCopyLink,
}: SectorSectionProps) {
  return (
    <section
      id={sector.id}
      aria-labelledby={`${sector.id}-heading`}
      className="scroll-mt-8 border-t border-emerald-950/10 pt-10 first:border-t-0 first:pt-0 dark:border-emerald-200/10"
    >
      <div className="mb-6 flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="font-display text-sm font-bold tabular-nums text-[#059669] dark:text-emerald-400">
              {sector.indexLabel}
            </span>
            <h2
              id={`${sector.id}-heading`}
              className="font-display flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-xl font-bold tracking-tight text-[#0f241d] sm:text-2xl dark:text-emerald-50"
            >
              <span
                lang="si"
                className={`transition-opacity duration-150 ${
                  highlightedLang === 'all' || highlightedLang === 'si'
                    ? highlightedLang === 'si'
                      ? 'text-[#065f46] opacity-100 dark:text-emerald-300'
                      : 'opacity-100'
                    : 'opacity-45'
                }`}
              >
                {sector.titles.si}
              </span>
              <span aria-hidden="true" className="text-emerald-900/30 dark:text-emerald-200/30">
                ·
              </span>
              <span
                lang="ta"
                className={`transition-opacity duration-150 ${
                  highlightedLang === 'all' || highlightedLang === 'ta'
                    ? highlightedLang === 'ta'
                      ? 'text-[#065f46] opacity-100 dark:text-emerald-300'
                      : 'opacity-100'
                    : 'opacity-45'
                }`}
              >
                {sector.titles.ta}
              </span>
              <span aria-hidden="true" className="text-emerald-900/30 dark:text-emerald-200/30">
                ·
              </span>
              <span
                lang="en"
                className={`transition-opacity duration-150 ${
                  highlightedLang === 'all' || highlightedLang === 'en'
                    ? 'text-[#065f46] opacity-100 dark:text-emerald-300'
                    : 'opacity-45'
                }`}
              >
                {sector.titles.en}
              </span>
            </h2>
          </div>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#466156] dark:text-emerald-100/75">
            {sector.description}
          </p>
        </div>

        <p className="text-xs font-medium text-[#4a6359] dark:text-emerald-200/65">
          3 language forms available
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
        {sector.forms.map((form) => {
          const isHighlighted =
            highlightedLang === 'all' || highlightedLang === form.language;
          const isFocusMatch =
            highlightedLang !== 'all' && highlightedLang === form.language;
          const isCopied = copiedFormId === form.id;

          return (
            <article
              key={form.id}
              className={`group flex flex-col justify-between rounded-xl border-[1.5px] bg-[#f4f8ee] p-5 transition-all duration-200 dark:bg-[#17352b] ${
                isFocusMatch
                  ? 'border-[#059669] ring-3 ring-[#059669]/25 shadow-[0_12px_30px_-6px_rgba(5,150,105,0.28)] dark:border-emerald-400 dark:ring-emerald-400/25 dark:shadow-[0_12px_32px_-6px_rgba(16,185,129,0.28)]'
                  : 'border-emerald-800/25 shadow-[0_6px_22px_-6px_rgba(6,95,70,0.16)] hover:-translate-y-0.5 hover:border-[#059669]/75 hover:shadow-[0_14px_32px_-6px_rgba(5,150,105,0.26)] dark:border-emerald-400/30 dark:shadow-[0_8px_26px_-6px_rgba(0,0,0,0.55),0_0_22px_-6px_rgba(16,185,129,0.2)] dark:hover:border-emerald-300/70 dark:hover:shadow-[0_12px_32px_-6px_rgba(16,185,129,0.34)]'
              } ${
                isHighlighted
                  ? 'opacity-100'
                  : 'opacity-50 hover:opacity-100 focus-within:opacity-100'
              }`}
            >
              <a
                href={form.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 flex-col rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-4 dark:focus-visible:ring-offset-[#17352b]"
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    aria-hidden="true"
                    className="font-display inline-grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-emerald-900/15 bg-[#e2efe4] text-sm font-bold text-[#065f46] transition-colors duration-150 group-hover:bg-[#065f46] group-hover:text-white dark:border-emerald-400/25 dark:bg-[#1f4639] dark:text-emerald-200 dark:group-hover:bg-emerald-400 dark:group-hover:text-[#052e22]"
                  >
                    {form.scriptMark}
                  </span>

                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#4a6359] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#065f46] dark:text-emerald-200/80 dark:group-hover:text-emerald-300">
                    <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>

                <h3 className="font-display mt-4 text-base font-bold leading-snug text-[#0f241d] transition-colors group-hover:text-[#065f46] dark:text-emerald-50 dark:group-hover:text-emerald-200">
                  {form.title}
                </h3>

                <p className="mt-1 text-sm text-[#4a6359] dark:text-emerald-100/80">
                  {form.nativeSubtitle}
                </p>
              </a>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-emerald-950/10 pt-3.5 dark:border-emerald-200/15">
                <a
                  href={form.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[#065f46] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] dark:text-emerald-300"
                >
                  <span>Open Google Form</span>
                </a>

                <button
                  type="button"
                  onClick={() => onCopyLink(form.id, form.href)}
                  aria-label={`Copy link for ${form.title}`}
                  className="inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-emerald-950/15 bg-[#e9f3ea] px-3 py-1.5 text-xs font-medium text-[#2c443a] transition-colors duration-150 hover:border-[#059669]/50 hover:bg-[#dcecdf] hover:text-[#065f46] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] dark:border-emerald-300/20 dark:bg-[#112921] dark:text-emerald-100/90 dark:hover:border-emerald-400/50 dark:hover:bg-[#1f4438] dark:hover:text-emerald-100"
                >
                  {isCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#059669] dark:text-emerald-400" aria-hidden="true" />
                      <span className="text-[#065f46] dark:text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
