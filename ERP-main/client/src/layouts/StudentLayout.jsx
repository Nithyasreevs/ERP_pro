import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { ChevronDown, LogOut, UserRound } from 'lucide-react';
import { ACTIVE_BRAND } from '../config/brand';
import { STUDENT_BOTTOM_NAV, STUDENT_MORE_NAV, STUDENT_NAV } from '../config/studentNav';
import { student, notices as initialNotices, leaveRequests as initialLeaves, certificates as initialCertificates, queries as initialQueries } from '../data/student';
import { useLanguage } from '../i18n/LanguageContext';
import { BottomSheet, Toast } from '../components/panel/Shared';

export default function StudentLayout() {
  const { lang, setLang, t } = useLanguage();
  const s = t.student;
  const location = useLocation();
  const [moreOpen, setMoreOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileMenuRef = useRef(null);
  const [toast, setToast] = useState('');
  const [noticeRows, setNoticeRows] = useState(initialNotices);
  const [leaves, setLeaves] = useState(initialLeaves);
  const [certificateRows, setCertificateRows] = useState(initialCertificates);
  const [queryRows, setQueryRows] = useState(initialQueries);
  const title = STUDENT_NAV.find((item) => item.path === location.pathname);
  const labelFor = (item) => s[item.key] || item.label;
  const toggleLanguage = () => setLang(lang === 'en' ? 'ta' : 'en');
  useEffect(() => {
    const closeOutside = (event) => { if (!profileMenuRef.current?.contains(event.target)) setProfileOpen(false); };
    const closeOnEscape = (event) => { if (event.key === 'Escape') setProfileOpen(false); };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => { document.removeEventListener('pointerdown', closeOutside); document.removeEventListener('keydown', closeOnEscape); };
  }, []);
  const context = { s, toast: (message) => { setToast(message); window.setTimeout(() => setToast(''), 2600); }, noticeRows, setNoticeRows, leaves, setLeaves, certificateRows, setCertificateRows, queryRows, setQueryRows };
  return <div className="panel-shell min-h-screen bg-[var(--tint)] text-[var(--ink)]">
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--surface)]/95 backdrop-blur">
      <div className="site-container flex min-h-[68px] items-center justify-between gap-3 py-2 sm:min-h-[76px]">
        <Link to="/student" className="flex min-w-0 items-center gap-2.5 sm:gap-3"><img src={ACTIVE_BRAND.logo} alt={`${ACTIVE_BRAND.shortName} logo`} className="h-10 w-10 shrink-0 rounded-full border border-[var(--line)] object-cover sm:h-11 sm:w-11"/><span className="min-w-0"><strong className="block truncate font-heading text-sm text-[var(--brand)] sm:text-base">{ACTIVE_BRAND.shortName}</strong><span className="block truncate text-[11px] font-semibold text-[var(--muted)] sm:text-xs">{s.portal}</span></span></Link>
        <div className="relative flex items-center gap-2">
          {title && <span className="hidden text-xs font-semibold text-[var(--muted)] md:block">{labelFor(title)}</span>}
          <div className="relative" ref={profileMenuRef}>
            <button type="button" onClick={() => setProfileOpen((open) => !open)} aria-label={s.profileMenu} aria-expanded={profileOpen} className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-[var(--line)] p-1.5 pr-2.5 hover:bg-[var(--navy-soft)]"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--brand-soft)] text-xs font-extrabold text-[var(--brand)]">KR</span><ChevronDown size={15} className="text-[var(--muted)]"/></button>
            {profileOpen && <section role="dialog" aria-label={s.profileMenu} className="site-card absolute right-0 top-[calc(100%+0.65rem)] z-[60] w-[min(19rem,calc(100vw-1.5rem))] rounded-2xl p-3 shadow-[var(--shadow-elevated)]"><div className="mb-2 flex items-center gap-3 border-b border-[var(--line)] px-2 pb-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--brand-soft)] text-xs font-extrabold text-[var(--brand)]">KR</span><span className="min-w-0"><strong className="block truncate text-sm text-[var(--navy)]">{student.name}</strong><span className="text-xs text-[var(--muted)]">{student.regNo}</span></span></div><Link to="/student/profile" onClick={() => setProfileOpen(false)} className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold text-[var(--navy)] hover:bg-[var(--navy-soft)]"><UserRound size={17}/>{s.profile}</Link><button type="button" onClick={() => { toggleLanguage(); setProfileOpen(false); }} className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-semibold text-[var(--navy)] hover:bg-[var(--navy-soft)]"><span className="grid h-[17px] w-[17px] place-items-center text-xs font-bold">文</span>{s.language}: {lang === 'en' ? 'English' : 'தமிழ்'}</button><Link to="/login" onClick={() => setProfileOpen(false)} className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold text-[var(--danger)] hover:bg-[var(--danger-soft)]"><LogOut size={17}/>{s.logout}</Link></section>}
          </div>
        </div>
      </div>
    </header>
    <div className="site-container flex min-h-[calc(100dvh-76px)] gap-5 py-4 pb-[calc(5.25rem+env(safe-area-inset-bottom))] lg:py-6">
      <aside className="hidden w-[232px] shrink-0 self-start lg:sticky lg:top-[92px] lg:block lg:max-h-[calc(100dvh-112px)] lg:overflow-y-auto"><nav aria-label={s.studentNavigation} className="rounded-2xl bg-[var(--navy-dark)] p-2 shadow-[var(--shadow-card)]">{STUDENT_NAV.map((item) => { const Icon = item.icon; return <NavLink key={item.path} to={item.path} end={item.path === '/student'} className={({ isActive }) => `mb-1 flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm transition-colors last:mb-0 ${isActive ? 'bg-[var(--brand)] font-bold text-white' : 'text-white/90 hover:bg-white/10'}`}><Icon size={17}/><span className="min-w-0">{labelFor(item)}</span></NavLink>; })}</nav><div className="mt-3 rounded-2xl bg-[var(--navy-dark)] p-4 text-white"><p className="text-xs font-bold uppercase tracking-wide text-white/65">{s.needHelp}</p><a href={`tel:${ACTIVE_BRAND.phone.replace(/\s/g, '')}`} className="mt-2 inline-flex min-h-11 items-center text-sm font-bold text-white underline decoration-[var(--brand)] decoration-2 underline-offset-4">{s.contactOffice}</a></div></aside>
      <main className="min-w-0 flex-1"><Outlet context={context}/></main>
    </div>
    <nav aria-label={s.studentNavigation} className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[var(--navy-dark)] pb-[env(safe-area-inset-bottom)] text-white shadow-[0_-5px_20px_rgba(15,23,42,.18)] lg:hidden"><div className="mx-auto grid max-w-xl grid-cols-5">{STUDENT_BOTTOM_NAV.map((item) => { const Icon = item.icon; return <NavLink key={item.path} to={item.path} end={item.path === '/student'} className={({ isActive }) => `flex min-h-[60px] flex-col items-center justify-center gap-1 px-1 text-[10px] font-semibold ${isActive ? 'text-white [&_svg]:text-[var(--brand)]' : 'text-white/70'}`}><Icon size={19}/><span>{labelFor(item)}</span></NavLink>; })}<button type="button" onClick={() => setMoreOpen(true)} className="flex min-h-[60px] flex-col items-center justify-center gap-1 text-[10px] font-semibold text-white/70"><UserRound size={19}/><span>{s.more}</span></button></div></nav>
    <BottomSheet open={moreOpen} title={s.more} onClose={() => setMoreOpen(false)}><nav className="grid grid-cols-2 gap-2">{STUDENT_MORE_NAV.map((item) => { const Icon = item.icon; return <NavLink key={item.path} to={item.path} onClick={() => setMoreOpen(false)} className={({ isActive }) => `flex min-h-12 items-center gap-2 rounded-xl border border-[var(--line)] px-3 text-sm font-semibold ${isActive ? 'bg-[var(--brand-soft)] text-[var(--brand)]' : 'text-[var(--navy)]'}`}><Icon size={17}/>{labelFor(item)}</NavLink>; })}</nav></BottomSheet>
    <Toast message={toast} onClose={() => setToast('')}/>
  </div>;
}
