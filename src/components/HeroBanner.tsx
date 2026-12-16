import {useState} from 'react';
import {Clock3, Monitor, Moon, ShieldCheck, Sun} from 'lucide-react';

export type ThemeMode = 'auto' | 'system' | 'dark' | 'light';

interface HeroBannerProps {
  themeMode: ThemeMode;
  onChangeThemeMode: (mode: ThemeMode) => void;
}

const THEME_BUTTONS: Array<{
  mode: ThemeMode;
  label: string;
  tooltip: string;
  alignClass: string;
  Icon: typeof Clock3;
}> = [
  {
    mode: 'auto',
    label: 'Auto',
    tooltip: 'Auto (6 AM–6 PM Light, 6 PM–6 AM Dark)',
    alignClass: 'left-1/2 -translate-x-1/2',
    Icon: Clock3,
  },
  {
    mode: 'system',
    label: 'System',
    tooltip: 'System (Follow OS / Browser)',
    alignClass: 'left-1/2 -translate-x-1/2',
    Icon: Monitor,
  },
  {
    mode: 'dark',
    label: 'Dark',
    tooltip: 'Dark Mode',
    alignClass: 'right-0',
    Icon: Moon,
  },
  {
    mode: 'light',
    label: 'Light',
    tooltip: 'Light Mode',
    alignClass: 'right-0',
    Icon: Sun,
  },
];

export function HeroBanner({themeMode, onChangeThemeMode}: HeroBannerProps) {
  const [logoError, setLogoError] = useState(false);

  return (
    <section
      id="top"
      aria-labelledby="portal-heading"
      className="relative border-b border-emerald-950/15 bg-[#065f46] text-white dark:border-emerald-200/10 dark:bg-[#053e2f]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden bg-[radial-gradient(ellipse_at_top,_rgba(52,211,153,0.16),_transparent_65%)] dark:bg-[radial-gradient(ellipse_at_top,_rgba(16,185,129,0.14),_transparent_68%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
        <div className="grid grid-cols-2 items-center gap-x-4 gap-y-3 md:grid-cols-[1fr_auto_1fr]">
          <a
            href="#top"
            className="font-display justify-self-start whitespace-nowrap text-sm font-bold tracking-tight text-emerald-100 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#065f46]"
          >
            CEA-RIA
          </a>

          <div
            role="group"
            aria-label="Theme mode"
            className="inline-flex items-center gap-1 justify-self-end rounded-lg border border-white/25 bg-white/10 p-1 backdrop-blur-xs md:col-start-3 md:row-start-1"
          >
            {THEME_BUTTONS.map(({mode, label, tooltip, alignClass, Icon}) => {
              const active = themeMode === mode;
              return (
                <div key={mode} className="group/tip relative">
                  <button
                    type="button"
                    onClick={() => onChangeThemeMode(mode)}
                    aria-pressed={active}
                    aria-label={tooltip}
                    title={tooltip}
                    className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 sm:h-9 sm:w-9 ${
                      active
                        ? 'bg-[#f5fbf7] text-[#065f46] shadow-xs dark:bg-emerald-400 dark:text-[#052e22]'
                        : 'text-emerald-100 hover:bg-white/15 hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only">{label}</span>
                  </button>
                  <span
                    role="tooltip"
                    className={`pointer-events-none absolute top-full z-40 mt-2 whitespace-nowrap rounded-md border border-emerald-200/25 bg-[#04281e] px-2.5 py-1 text-[11px] font-medium text-emerald-50 opacity-0 shadow-lg transition-opacity duration-150 group-hover/tip:opacity-100 group-focus-within/tip:opacity-100 ${alignClass}`}
                  >
                    {tooltip}
                  </span>
                </div>
              );
            })}
          </div>

          <a
            href="https://www.cea.lk"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Central Environmental Authority Sri Lanka official website (www.cea.lk)"
            className="col-span-2 inline-flex max-w-full items-center justify-center justify-self-center rounded-xl border border-emerald-300/25 bg-[#044835]/90 px-3.5 py-2 shadow-[0_10px_26px_-8px_rgba(2,28,20,0.52)] backdrop-blur-md transition-all duration-150 hover:scale-[1.01] hover:border-emerald-200/45 hover:bg-[#05543e]/95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#065f46] sm:px-4 sm:py-2.5 md:col-span-1 md:col-start-2 md:row-start-1 dark:border-emerald-400/20 dark:bg-[#032a20]/90 dark:shadow-[0_10px_26px_-8px_rgba(0,0,0,0.7),0_0_20px_-8px_rgba(16,185,129,0.16)] dark:hover:border-emerald-300/40 dark:hover:bg-[#043327]/95"
          >
            {!logoError ? (
              <img
                src="./assets/aistudio/CEA_Logo_w_Text_Light-Dark_Mode_CD_v3_7c8c0e15.png"
                alt="Central Environmental Authority official trilingual logo in Sinhala, Tamil, and English"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="block h-12 w-auto max-w-full object-contain sm:h-14 md:h-16"
              />
            ) : (
              <div className="flex flex-col items-center justify-center gap-1.5 px-2 py-1 text-emerald-50">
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
            className="font-display mt-2 flex w-full flex-col items-center gap-1 text-balance font-bold tracking-tight text-white"
          >
            <span lang="si" className="text-base leading-snug text-white sm:text-lg lg:text-xl">
              නියාමන බලපෑම් ඇගයීම් ප්‍රශ්නාවලිය
            </span>
            <span lang="ta" className="text-[0.84rem] leading-snug text-white sm:text-[0.945rem] lg:text-[1.05rem]">
              ஒழுங்குமுறை தாக்க மதிப்பீட்டு கேள்வித்தாள்
            </span>
            <span lang="en" className="text-[0.95rem] leading-snug text-white sm:text-[1.08rem] lg:text-[1.24rem]">
              Regulatory Impact Assessment Questionnaire
            </span>
          </h1>

          <p className="mt-1.5 text-sm leading-relaxed text-emerald-50/90 sm:text-base">
            Select the relevant sector and language to continue
          </p>
        </div>
      </div>
    </section>
  );
}
