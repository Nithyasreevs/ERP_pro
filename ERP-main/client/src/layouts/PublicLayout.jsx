import { CheckCircle2, Info, X } from 'lucide-react';
import TopTicker from '../components/home/TopTicker';
import UtilityBar from '../components/home/UtilityBar';
import Header from '../components/home/Header';
import Footer from '../components/home/Footer';
import WhatsAppFab from '../components/home/WhatsAppFab';

export default function PublicLayout({ children, onSelectCourseFilter, toast, onDismissToast, onNotify }) {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[var(--navy)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <UtilityBar onNotify={onNotify} />
      <Header onSelectCourseFilter={onSelectCourseFilter} />
      <TopTicker />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer onSelectCourseFilter={onSelectCourseFilter} onNotify={onNotify} />
      <WhatsAppFab />

      {toast ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 right-4 z-50 max-w-sm rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3 shadow-[var(--shadow-elevated)] flex items-start gap-3"
        >
          {toast.type === 'info' ? (
            <Info className="h-5 w-5 shrink-0 text-[var(--teal)] mt-0.5" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--success)] mt-0.5" aria-hidden="true" />
          )}
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-[var(--ink)]">{toast.title}</p>
            {toast.message ? <p className="mt-0.5 text-xs text-[var(--muted)]">{toast.message}</p> : null}
          </div>
          <button
            type="button"
            onClick={onDismissToast}
            aria-label="Close notification"
            className="rounded-md p-1 text-[var(--muted)] hover:bg-[var(--tint)] hover:text-[var(--ink)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
