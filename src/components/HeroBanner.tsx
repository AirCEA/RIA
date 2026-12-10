import {useState} from 'react';
import {Moon, ShieldCheck, Sun} from 'lucide-react';

interface HeroBannerProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function HeroBanner({theme, onToggleTheme}: HeroBannerProps) {
  const [logoError, setLogoError] = useState(false);
  const isDark = theme === 'dark';

  return (
    <section
      id="top"
      aria-labelledby="portal-heading"
      className="relative overflow-hidden border-b border-emerald-950/15 bg-[#065f46] text-white dark:border-emerald-200/10 dark:bg-[#053e2f]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(52,211,153,0.16),_transparent_65%)] dark:bg-[radial-gradient(ellipse_at_top,_rgba(16,185,129,0.14),_transparent_68%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
        <div className="grid grid-cols-2 items-center gap-x-4 gap-y-3 md:grid-cols-[1fr_auto_1fr]">
          <a
            href="#top"
            className="font-display justify-self-start whitespace-nowrap text-sm font-bold tracking-tight text-emerald-100 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#065f46]"
          >
            CEA-RIA
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={isDark}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex min-h-[38px] cursor-pointer items-center gap-2 justify-self-end whitespace-nowrap rounded-lg border border-white/25 bg-white/12 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-xs transition-all duration-150 hover:border-white/45 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#065f46] md:col-start-3 md:row-start-1"
          >
            {isDark ? (
              <>
                <Sun className="h-4 w-4 text-emerald-200" aria-hidden="true" />
                <span>Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-emerald-100" aria-hidden="true" />
                <span>Dark Mode</span>
              </>
            )}
          </button>

          <a
            href="https://www.cea.lk"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Central Environmental Authority Sri Lanka official website (www.cea.lk)"
            className="col-span-2 inline-flex max-w-full items-center justify-center justify-self-center rounded-xl border border-white/65 bg-[#f5fbf7]/90 px-3.5 py-2 shadow-[0_10px_26px_-8px_rgba(3,35,25,0.36)] backdrop-blur-md transition-all duration-150 hover:scale-[1.01] hover:border-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#065f46] sm:px-4 sm:py-2.5 md:col-span-1 md:col-start-2 md:row-start-1 dark:border-emerald-200/50 dark:bg-[#daf2e3]/82 dark:shadow-[0_10px_26px_-8px_rgba(0,0,0,0.45),0_0_20px_-8px_rgba(52,211,153,0.28)] dark:hover:border-emerald-100"
          >
            {!logoError ? (
              <img
                src="./assets/aistudio/CEA_Logo_w_Text_cde34f14.png"
                alt="Central Environmental Authority official trilingual logo in Sinhala, Tamil, and English"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="block h-12 w-auto max-w-full object-contain sm:h-14 md:h-16"
              />
            ) : (
              <div className="flex flex-col items-center justify-center gap-1.5 px-2 py-1 text-[#065f46] dark:text-emerald-100">
                <ShieldCheck className="h-7 w-7" aria-hidden="true" />
                <div className="font-display text-xs font-bold sm:text-sm">
                  මධ්‍යම පරිසර අධිකාරිය · மத்திய சுற்றாடல் அதிகாரசபை · Central Environmental Authority
                </div>
              </div>
            )}
          </a>
        </div>

        <div className="mt-4 flex flex-col items-center text-center">
          <p className="text-[11px] font-semibold tracking-[0.16em] text-emerald-100/90 uppercase sm:text-xs">
            Central Environmental Authority · Sri Lanka
          </p>

          <h1
            id="portal-heading"
            className="font-display mt-1.5 w-full text-balance text-xl font-bold tracking-tight text-white sm:text-2xl lg:text-[1.85rem] lg:leading-snug"
          >
            Regulatory Impact Assessment Questionnaire
          </h1>

          <p className="mt-1 text-sm leading-relaxed text-emerald-50/90 sm:text-base">
            Select the relevant sector and language to continue
          </p>
        </div>
      </div>
    </section>
  );
}
