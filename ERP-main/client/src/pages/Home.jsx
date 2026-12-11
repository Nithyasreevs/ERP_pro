import { useState } from 'react';
import PublicLayout from '../layouts/PublicLayout';
import HeroSlider from '../components/home/HeroSlider';
import StatCounter from '../components/home/StatCounter';
import Academics from '../components/home/Academics';
import CampusLife from '../components/home/CampusLife';
import CampusTourSection from '../components/home/CampusTourSection';
import SocialProofBar from '../components/home/SocialProofBar';
import AdmissionContacts from '../components/home/AdmissionContacts';
import Recruiters from '../components/home/Recruiters';
import { STATS_BAND } from '../data/home';

export function Home() {
  const [toast, setToast] = useState(null);

  const showToast = (title, message, type = 'success') => {
    setToast({ title, message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.title === title ? null : prev));
    }, 4500);
  };

  return (
    <PublicLayout
      toast={toast}
      onDismissToast={() => setToast(null)}
      onNotify={showToast}
    >
      {/* 1. HOME WRAPPER: Hero -> WHY OSCAR ? -> Stats Band */}
      <div id="top">
        <HeroSlider onNotify={showToast} />

        {/* WHY OSCAR ? Video Showcase + Vision & Mission directly below Hero */}
        <section id="why-oscar" aria-label="Why Oscar Institute" className="py-14 lg:py-20 bg-[var(--bg)] border-b border-[var(--line)]">
          <div className="site-container">
            <CampusTourSection />
          </div>
        </section>

        <section
          aria-label="Institute statistics"
          className="py-6 lg:py-8 bg-[var(--warm)] border-b border-[var(--line)]"
        >
          <div className="site-container">
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-[var(--shadow-card)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[var(--line)]">
              {STATS_BAND.map((stat, idx) => (
                <StatCounter key={stat.id} item={stat} index={idx} />
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* 2. ACADEMICS SECTION */}
      <Academics />

      {/* 3. CAMPUS LIFE CAROUSEL */}
      <div id="campus-life">
        <CampusLife />
      </div>

      {/* Social Proof Bar */}
      <section aria-label="Community rating and channels" className="py-10 bg-[var(--tint)] border-b border-[var(--line)]">
        <div className="site-container">
          <SocialProofBar onNotify={showToast} />
        </div>
      </section>

      {/* 4. CONTACT WRAPPER: Regional Centres + Recruiters right above Footer */}
      <div id="contact">
        <AdmissionContacts />
        <Recruiters />
      </div>
    </PublicLayout>
  );
}

export default Home;
