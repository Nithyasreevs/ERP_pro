import { useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { FLASH_NEWS } from '../../data/home';

export default function TopTicker() {
  const [paused, setPaused] = useState(false);

  return (
    <div
      aria-label="Latest institute announcements"
      className="bg-[var(--surface)] border-y border-[#cce0f5] dark:border-[var(--line)] overflow-hidden"
    >
      <div className="site-container flex items-stretch h-10">
        <span className="shrink-0 bg-[#0b2e6b] text-white text-xs sm:text-[13px] font-extrabold px-3.5 sm:px-5 flex items-center whitespace-nowrap">
          Flash News
        </span>

        <div className="relative flex-1 min-w-0 overflow-hidden ticker-mask flex items-center">
          <div
            className="animate-marquee-ticker items-center text-xs sm:text-[13px] font-medium py-1"
            style={paused ? { animationPlayState: 'paused' } : undefined}
          >
            {[0, 1].map((dup) => (
              <div key={dup} aria-hidden={dup === 1} className="flex items-center gap-6 pl-10 shrink-0">
                {FLASH_NEWS.map((item) => (
                  <a
                    key={`${dup}-${item.id}`}
                    href="#why-oscar"
                    className="inline-flex items-center gap-2 whitespace-nowrap text-[var(--ink)] hover:text-[#1d6ef5] transition-colors"
                  >
                    <span className="rounded bg-[#dc2626] px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                      NEW
                    </span>
                    <span className="font-semibold">{item.tag}:</span>
                    <span>{item.text}</span>
                    <span className="text-[var(--muted)] opacity-45 ml-2" aria-hidden="true">
                      |
                    </span>
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-1 px-2 bg-[#f1f5f9] dark:bg-[var(--tint)] shrink-0">
          <button
            type="button"
            aria-label="Toggle ticker pause"
            onClick={() => setPaused((p) => !p)}
            className="h-7 w-7 rounded bg-[#0b2e6b] hover:bg-[#1d6ef5] text-white inline-flex items-center justify-center cursor-pointer"
          >
            {paused ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5" aria-hidden="true" />}
          </button>
          <a
            href="#why-oscar"
            aria-label="View campus overview"
            className="h-7 w-7 rounded bg-[#0b2e6b] hover:bg-[#1d6ef5] text-white inline-flex items-center justify-center"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href="#why-oscar"
            aria-label="View campus highlights"
            className="h-7 w-7 rounded bg-[#0b2e6b] hover:bg-[#1d6ef5] text-white inline-flex items-center justify-center"
          >
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
