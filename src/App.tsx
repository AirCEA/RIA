import {useEffect, useState} from 'react';
import {motion, MotionConfig} from 'motion/react';
import {ExternalLink, FileText, Globe2} from 'lucide-react';
import {HeroBanner, type ThemeMode} from './components/HeroBanner';
import {SectorSection} from './components/SectorSection';
import {
  LANGUAGE_HINTS,
  LANGUAGE_OPTIONS,
  LANGUAGE_PICKER_TITLE,
  SECTOR_GROUPS,
  type LanguageCode,
} from './data/riaForms';

const THEME_STORAGE_KEY = 'cea-ria-theme-mode';

function getInitialThemeMode(): ThemeMode {
  if (typeof window === 'undefined') {
    return 'auto';
  }
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'auto' || saved === 'system' || saved === 'dark' || saved === 'light') {
      return saved;
    }
  } catch {
    // Ignore storage errors in restricted iframes
  }
  return 'auto';
}

function resolveTheme(mode: ThemeMode): 'light' | 'dark' {
  if (mode === 'dark') return 'dark';
  if (mode === 'light') return 'light';
  if (mode === 'system') {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  }
  // Auto: 6:00 AM to 5:59 PM -> Light, 6:00 PM to 5:59 AM -> Dark
  const hour = new Date().getHours();
  return hour >= 6 && hour < 18 ? 'light' : 'dark';
}

const SECTOR_NAV_LINKS = [
  {id: 'public', href: '#public', label: 'Public', count: '3 forms'},
  {id: 'industry', href: '#industry', label: 'Industry', count: '3 forms'},
  {id: 'stakeholder', href: '#stakeholder', label: 'Stakeholder', count: '3 forms'},
  {id: 'guidelines', href: '#guidelines', label: 'Guidelines', count: 'Info'},
] as const;

export default function App() {
  const [themeMode, setThemeMode] = useState<ThemeMode>(getInitialThemeMode);
  const [highlightedLang, setHighlightedLang] = useState<'all' | LanguageCode>('all');
  const [activeSectionId, setActiveSectionId] = useState<string>('public');
  const [copiedFormId, setCopiedFormId] = useState<string | null>(null);
  const [copyStatusText, setCopyStatusText] = useState('');

  useEffect(() => {
    const applyResolvedTheme = () => {
      const resolved = resolveTheme(themeMode);
      document.documentElement.classList.toggle('dark', resolved === 'dark');
    };

    applyResolvedTheme();

    try {
      localStorage.setItem(THEME_STORAGE_KEY, themeMode);
    } catch {
      // Ignore storage errors in restricted iframes
    }

    if (themeMode === 'system' && window.matchMedia) {
      const media = window.matchMedia('(prefers-color-scheme: dark)');
      const onMediaChange = () => applyResolvedTheme();
      media.addEventListener('change', onMediaChange);
      return () => media.removeEventListener('change', onMediaChange);
    }

    if (themeMode === 'auto') {
      const intervalId = window.setInterval(applyResolvedTheme, 30_000);
      return () => window.clearInterval(intervalId);
    }
  }, [themeMode]);

  const handleCopyLink = async (id: string, href: string) => {
    try {
      await navigator.clipboard.writeText(href);
      setCopiedFormId(id);
      setCopyStatusText('Form link copied to clipboard.');
      window.setTimeout(() => {
        setCopiedFormId((current) => (current === id ? null : current));
      }, 2200);
    } catch {
      setCopyStatusText('Unable to copy automatically. Please open the form link directly.');
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#cde8d6] text-[#0f241d] transition-colors duration-200 dark:bg-[#0b1512] dark:text-emerald-50">
        <HeroBanner themeMode={themeMode} onChangeThemeMode={setThemeMode} />

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <motion.section
            aria-labelledby="language-picker-heading"
            initial={{opacity: 0, y: 10}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
            className="mb-10 rounded-2xl border-[1.5px] border-emerald-800/25 bg-[#f4f8ee] p-5 shadow-[0_10px_28px_-6px_rgba(6,95,70,0.16)] sm:p-6 dark:border-emerald-400/30 dark:bg-[#17352b] dark:shadow-[0_10px_28px_-6px_rgba(0,0,0,0.55),0_0_22px_-6px_rgba(16,185,129,0.2)]"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h2
                  id="language-picker-heading"
                  className="font-display text-sm font-bold leading-snug text-[#065f46] sm:text-base dark:text-emerald-200"
                >
                  {LANGUAGE_PICKER_TITLE}
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-[#466156] dark:text-emerald-100/80">
                  All 9 questionnaires are visible below. Jump directly to a sector or select a language to highlight matching forms.
                </p>
              </div>

              {highlightedLang !== 'all' && (
                <button
                  type="button"
                  onClick={() => setHighlightedLang('all')}
                  className="shrink-0 cursor-pointer self-start text-xs font-semibold text-[#065f46] underline underline-offset-4 transition-colors hover:text-[#047857] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] dark:text-emerald-300 dark:hover:text-emerald-200"
                >
                  Show all languages
                </button>
              )}
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 border-t border-emerald-950/10 pt-5 lg:grid-cols-2 lg:gap-6 dark:border-emerald-200/15">
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold tracking-wide text-[#3b5248] dark:text-emerald-200/80">
                  Jump to Sector
                </span>
                <nav
                  aria-label="Sector selection"
                  className="grid grid-cols-2 gap-1.5 rounded-xl border border-emerald-950/12 bg-[#d9ede0] p-1.5 sm:grid-cols-4 dark:border-emerald-300/15 dark:bg-[#112921]"
                >
                  {SECTOR_NAV_LINKS.map((item) => {
                    const isActive = activeSectionId === item.id;
                    return (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={() => setActiveSectionId(item.id)}
                        className={`inline-flex min-h-[38px] items-center justify-center whitespace-nowrap rounded-lg px-3 py-1.5 text-center text-xs font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] ${
                          isActive
                            ? 'bg-[#f4f8ee] text-[#065f46] shadow-xs dark:bg-[#1e4337] dark:text-emerald-200'
                            : 'text-[#1e3d31] hover:bg-[#f4f8ee]/75 hover:text-[#065f46] dark:text-emerald-100/80 dark:hover:bg-[#1e4337]/70 dark:hover:text-white'
                        }`}
                      >
                        {item.label}
                      </a>
                    );
                  })}
                </nav>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold tracking-wide text-[#3b5248] dark:text-emerald-200/80">
                  Select Language
                </span>
                <div
                  role="group"
                  aria-label="Choose language"
                  className="grid grid-cols-2 gap-1.5 rounded-xl border border-emerald-950/12 bg-[#d9ede0] p-1.5 sm:grid-cols-[1.35fr_1fr_1fr_1fr] dark:border-emerald-300/15 dark:bg-[#112921]"
                >
                  {LANGUAGE_OPTIONS.map((option) => {
                    const active = highlightedLang === option.code;
                    return (
                      <button
                        key={option.code}
                        type="button"
                        onClick={() => setHighlightedLang(option.code)}
                        aria-pressed={active}
                        className={`min-h-[38px] cursor-pointer whitespace-nowrap rounded-lg px-2.5 py-1.5 text-center text-xs font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] ${
                          active
                            ? 'bg-[#065f46] text-white shadow-xs dark:bg-emerald-500 dark:text-[#052e22]'
                            : 'text-[#1e3d31] hover:bg-[#f4f8ee]/75 hover:text-[#065f46] dark:text-emerald-100/80 dark:hover:bg-[#1e4337]/70 dark:hover:text-white'
                        }`}
                      >
                        {option.nativeLabel}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 border-t border-emerald-950/8 pt-3.5 dark:border-emerald-200/10">
              <p
                aria-live="polite"
                className="text-xs leading-relaxed font-medium text-[#065f46] sm:text-sm dark:text-emerald-300"
              >
                {LANGUAGE_HINTS[highlightedLang]}
              </p>
            </div>
          </motion.section>

          <div className="sr-only" aria-live="polite">
            {copyStatusText}
          </div>

          <div className="space-y-12">
            {SECTOR_GROUPS.map((sector) => (
              <SectorSection
                key={sector.id}
                sector={sector}
                highlightedLang={highlightedLang}
                copiedFormId={copiedFormId}
                onCopyLink={handleCopyLink}
              />
            ))}
          </div>

          <section
            id="guidelines"
            aria-labelledby="guidelines-heading"
            className="mt-14 scroll-mt-8 rounded-2xl border-[1.5px] border-emerald-800/20 bg-[#f4f8ee] p-6 shadow-[0_8px_26px_-6px_rgba(6,95,70,0.14)] sm:p-8 dark:border-emerald-400/30 dark:bg-[#17352b] dark:shadow-[0_10px_28px_-6px_rgba(0,0,0,0.5),0_0_22px_-6px_rgba(16,185,129,0.18)]"
          >
            <h2
              id="guidelines-heading"
              className="font-display text-lg font-bold tracking-tight text-[#0f241d] sm:text-xl dark:text-emerald-50"
            >
              Submission Guidelines
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="flex items-start gap-3">
                <FileText
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#065f46] dark:text-emerald-400"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold text-[#0f241d] dark:text-emerald-50">
                    Verify Your Sector
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#466156] dark:text-emerald-100/75">
                    Select Public, Industry, or Stakeholder depending on your role before submitting your assessment.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Globe2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#065f46] dark:text-emerald-400"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold text-[#0f241d] dark:text-emerald-50">
                    Choose One Language
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#466156] dark:text-emerald-100/75">
                    Each sector questionnaire is identical in scope across Sinhala (සිංහල), Tamil (தமிழ்), and English.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ExternalLink
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#065f46] dark:text-emerald-400"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold text-[#0f241d] dark:text-emerald-50">
                    Official Google Forms
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#466156] dark:text-emerald-100/75">
                    Forms open securely in a new browser tab. Use Copy Link to share a direct form URL with colleagues.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-emerald-950/12 bg-[#bfe0cb] py-8 text-center dark:border-emerald-200/10 dark:bg-[#08100e]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <p className="text-sm font-semibold text-[#065f46] dark:text-emerald-300">
              <a
                href="https://www.cea.lk"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline-offset-4 transition-colors hover:text-[#047857] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] dark:hover:text-emerald-200"
              >
                Central Environmental Authority · Sri Lanka
              </a>
            </p>
            <p className="mt-1.5 text-xs text-[#4a6359] dark:text-emerald-100/70">
              Choose the correct sector and language before submitting the form.
            </p>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
