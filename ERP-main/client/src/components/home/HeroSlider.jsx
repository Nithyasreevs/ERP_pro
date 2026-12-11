import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, LogIn } from 'lucide-react';
import { HERO_SLIDES } from '../../data/home';
import { useLanguage } from '../../i18n/LanguageContext';
import './HeroSlider.css';

export default function HeroSlider() {
  const { t } = useLanguage();
  const [current, setCurrent] = useState(0);
  const sectionRef = useRef(null);
  const touchStartXRef = useRef(null);

  // Measure combined height of top bar + header + navbar + flash news above hero
  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return undefined;

    const rootStyle = document.documentElement.style;
    const mainEl = sectionRef.current?.closest('main');
    const aboveElements = [];
    let sibling = mainEl?.previousElementSibling;
    while (sibling) {
      if (!sibling.classList.contains('sr-only')) {
        aboveElements.push(sibling);
      }
      sibling = sibling.previousElementSibling;
    }

    const updateHeaderOffset = () => {
      const measured = aboveElements.reduce(
        (total, el) => total + el.getBoundingClientRect().height,
        0,
      );
      rootStyle.setProperty('--header-offset', `${Math.round(measured)}px`);
    };

    updateHeaderOffset();

    let observer;
    if (typeof ResizeObserver !== 'undefined' && aboveElements.length > 0) {
      observer = new ResizeObserver(updateHeaderOffset);
      aboveElements.forEach((el) => observer.observe(el));
    }

    window.addEventListener('resize', updateHeaderOffset, { passive: true });
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', updateHeaderOffset);
    };
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[current];
  const headlineText = slide.isMainSlide
    ? `${t.hero.prefix} ${t.hero.highlight} ${t.hero.suffix}`
    : `${slide.headlinePrefix} ${slide.headlineHighlight} ${slide.headlineSuffix}`;

  const prevSlide = () => setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () => setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches?.[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches?.[0]?.clientX;
    if (typeof endX !== 'number') return;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) > 45) {
      if (delta < 0) nextSlide();
      else prevSlide();
    }
  };

  return (
    <section ref={sectionRef} aria-label="Featured Highlights" className="hero-section">
      <div
        className="hero-banner"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Full-bleed edge-to-edge background slides */}
        <div className="hero-slides-layer" aria-hidden="true">
          {HERO_SLIDES.map((item, idx) => (
            <div
              key={item.id}
              className={`hero-slide ${idx === current ? 'is-active' : ''}`}
            >
              <img
                src={item.image}
                alt={item.alt}
                width={item.width}
                height={item.height}
                loading={idx === 0 ? 'eager' : 'lazy'}
                className="hero-slide-img"
              />
            </div>
          ))}
        </div>

        {/* Directional gradient overlay */}
        <div aria-hidden="true" className="hero-overlay" />

        {/* Vertically centered slide content + right-aligned ERP Login card */}
        <div className="hero-content-shell">
          <div className="site-container hero-container">
            <div className="hero-content-row">
              <div className="hero-text-col">
                <span className="hero-badge">{slide.badge}</span>

                <p className="hero-eyebrow">{slide.eyebrow}</p>

                <h1 className="hero-headline">{headlineText}</h1>

                <p className="hero-subline">{slide.subline}</p>
                <p className="hero-caption">{slide.caption}</p>

                <div className="hero-cta-row">
                  <a href="#why-oscar" className="hero-btn hero-btn-blue">
                    Explore Oscar
                  </a>
                  <a href="#contact" className="hero-btn hero-btn-red">
                    {t.hero.applyCta}
                  </a>
                  <a href="#recruiters" className="hero-btn hero-btn-blue">
                    Recruiters
                  </a>
                </div>
              </div>

              <div className="hero-erp-col">
                <div className="hero-erp-card">
                  <p className="hero-erp-eyebrow">Institute ERP Portal</p>
                  <p className="hero-erp-desc">
                    Student, Teaching Staff, Admin &amp; Management Login
                  </p>
                  <Link to="/login" className="hero-erp-btn">
                    <LogIn className="h-4 w-4" aria-hidden="true" />
                    <span>ERP Login</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          aria-label="Previous slide"
          onClick={prevSlide}
          className="hero-arrow hero-arrow-left"
        >
          <ChevronLeft className="h-6 w-6" aria-hidden="true" />
        </button>

        <button
          type="button"
          aria-label="Next slide"
          onClick={nextSlide}
          className="hero-arrow hero-arrow-right"
        >
          <ChevronRight className="h-6 w-6" aria-hidden="true" />
        </button>

        <div role="tablist" aria-label="Slide selector" className="hero-dots">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={idx === current}
              aria-label={`Go to slide ${idx + 1}`}
              onClick={() => setCurrent(idx)}
              className={`hero-dot ${idx === current ? 'is-active' : ''}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
