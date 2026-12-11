import { useEffect, useRef, useState } from 'react';
import {
  Award,
  Building2,
  Eye,
  FlaskConical,
  Play,
  Stethoscope,
  Target,
  Utensils,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ACTIVE_BRAND } from '../../config/brand';
import { CAMPUS_TOUR } from '../../data/home';
import { IMAGES } from '../../data/images';
import './CampusTourSection.css';

const HIGHLIGHT_ICONS = [Utensils, Stethoscope, Building2, Award];

function splitSentences(text = '') {
  const trimmed = text.trim();
  const periodIdx = trimmed.indexOf('. ');
  if (periodIdx === -1) {
    return { firstSentence: trimmed, remaining: '' };
  }
  return {
    firstSentence: trimmed.slice(0, periodIdx + 1),
    remaining: trimmed.slice(periodIdx + 2).trim(),
  };
}

export default function CampusTourSection() {
  const [thumbStage, setThumbStage] = useState('maxres'); // 'maxres' -> 'hq' -> 'local'
  const [isNearViewport, setIsNearViewport] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [manualPlayRequested, setManualPlayRequested] = useState(false);
  const [sectionEntered, setSectionEntered] = useState(false);
  const [expanded, setExpanded] = useState({ vision: false, mission: false });

  const sectionRef = useRef(null);
  const videoWrapRef = useRef(null);
  const iframeRef = useRef(null);

  const { id: videoId, title: videoTitle, watchUrl } = ACTIVE_BRAND.video;
  const thumbSrc =
    thumbStage === 'maxres'
      ? `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`
      : thumbStage === 'hq'
        ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
        : IMAGES.hero1.src;

  const visionParts = splitSentences(CAMPUS_TOUR.vision);
  const missionParts = splitSentences(CAMPUS_TOUR.mission);

  const advanceThumbFallback = () => {
    setThumbStage((prev) => (prev === 'maxres' ? 'hq' : 'local'));
  };

  const handleThumbLoad = (e) => {
    if (thumbStage !== 'local' && e.currentTarget.naturalWidth <= 120) {
      advanceThumbFallback();
    }
  };

  // Helper for YouTube IFrame Player API commands
  const postYtCommand = (func, args = []) => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(JSON.stringify({ event: 'command', func, args }), '*');
  };

  // Detect prefers-reduced-motion
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setPrefersReducedMotion(mq.matches);
      if (mq.matches) {
        setSectionEntered(true);
      }
    };
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  // Single one-time scroll entrance observer + lazy video trigger
  useEffect(() => {
    const rootEl = sectionRef.current;
    if (!rootEl || typeof IntersectionObserver === 'undefined') {
      setIsNearViewport(true);
      setSectionEntered(true);
      return undefined;
    }

    const entranceObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsNearViewport(true);
          setSectionEntered(true);
          entranceObserver.disconnect();
        }
      },
      { rootMargin: '200px 0px', threshold: 0.08 },
    );

    entranceObserver.observe(rootEl);
    return () => entranceObserver.disconnect();
  }, []);

  // Autoplay when >= 40% of video card is visible; pause when scrolled out of view
  useEffect(() => {
    const cardEl = videoWrapRef.current;
    if (!cardEl || typeof IntersectionObserver === 'undefined') return undefined;

    const playbackObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const visibleEnough = entry.isIntersecting && entry.intersectionRatio >= 0.4;

        if (prefersReducedMotion && !manualPlayRequested) {
          return;
        }

        if (visibleEnough) {
          setIsPlaying(true);
          postYtCommand('playVideo');
        } else {
          setIsPlaying(false);
          postYtCommand('pauseVideo');
        }
      },
      { threshold: [0, 0.4, 0.75] },
    );

    playbackObserver.observe(cardEl);
    return () => playbackObserver.disconnect();
  }, [prefersReducedMotion, manualPlayRequested]);

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (nextMuted) {
      postYtCommand('mute');
    } else {
      postYtCommand('unMute');
      postYtCommand('setVolume', [100]);
    }
  };

  const handleReducedMotionPlay = () => {
    setIsNearViewport(true);
    setManualPlayRequested(true);
    setIsPlaying(true);
    setTimeout(() => postYtCommand('playVideo'), 300);
  };

  const toggleCard = (key) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const showIframe = isNearViewport && (!prefersReducedMotion || manualPlayRequested);
  const embedSrc = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=${
    isPlaying || !prefersReducedMotion ? 1 : 0
  }&mute=1&loop=1&playlist=${videoId}&controls=0&disablekb=1&fs=0&iv_load_policy=3&modestbranding=1&rel=0&playsinline=1&enablejsapi=1`;

  return (
    <div ref={sectionRef} className="why-oscar-root">
      <div className="why-oscar-main-grid">
        {/* Left column top: Pill + Heading + Intro */}
        <div
          className={`why-oscar-header-block ${
            sectionEntered ? 'why-anim-in' : 'why-anim-up-hidden'
          }`}
        >
          <span className="why-oscar-pill">About Oscar</span>
          <h2 className="why-oscar-heading">{CAMPUS_TOUR.title}</h2>
          <p className="why-oscar-intro">{CAMPUS_TOUR.subtitle}</p>
        </div>

        {/* Right column (on desktop) / Middle slot (on tablet & mobile): Video Card + Offset Backdrop */}
        <div
          className={`why-oscar-video-col ${
            sectionEntered ? 'why-anim-in' : 'why-anim-right-hidden'
          }`}
        >
          <div className="why-oscar-video-stage">
            <div aria-hidden="true" className="why-oscar-video-backdrop" />

            <div ref={videoWrapRef} className="why-oscar-video-card">
              <img
                src={thumbSrc}
                alt={videoTitle}
                width={1280}
                height={720}
                loading="lazy"
                onLoad={handleThumbLoad}
                onError={advanceThumbFallback}
                className="why-oscar-poster-img"
              />

              {showIframe ? (
                <iframe
                  ref={iframeRef}
                  src={embedSrc}
                  title={videoTitle}
                  allow="autoplay; encrypted-media; picture-in-picture"
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="why-oscar-iframe-cover"
                />
              ) : null}

              {/* Transparent shield overlay blocks YouTube hover/pause UI */}
              <div aria-hidden="true" className="why-oscar-iframe-shield" />
              <div aria-hidden="true" className="why-oscar-video-scrim" />

              <div className="why-oscar-preview-pill">
                <img
                  src={ACTIVE_BRAND.logo}
                  alt={`${ACTIVE_BRAND.shortName} logo`}
                  width={20}
                  height={20}
                  loading="lazy"
                />
                <span>Campus Walkthrough Preview</span>
              </div>

              {prefersReducedMotion && !manualPlayRequested ? (
                <button
                  type="button"
                  onClick={handleReducedMotionPlay}
                  aria-label={`Play ${videoTitle}`}
                  className="why-oscar-reduced-play"
                >
                  <Play size={22} fill="currentColor" aria-hidden="true" />
                </button>
              ) : null}

              <div className="why-oscar-video-overlay-bottom">
                <p className="why-oscar-video-title">Campus &amp; Practical Labs Showcase</p>
                <p className="why-oscar-video-subtitle">
                  Kovilpatti Main Campus · Hospitality &amp; Healthcare
                </p>
              </div>

              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={isMuted ? 'Unmute campus walkthrough video' : 'Mute campus walkthrough video'}
                aria-pressed={!isMuted}
                className="why-oscar-mute-btn"
              >
                {isMuted ? (
                  <VolumeX size={18} aria-hidden="true" />
                ) : (
                  <Volume2 size={18} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Left column bottom: Compact Vision & Mission Cards + Watch on YouTube link */}
        <div
          className={`why-oscar-mv-block ${
            sectionEntered ? 'why-anim-in' : 'why-anim-up-hidden'
          }`}
        >
          <div className="why-oscar-mv-pair">
            <article className="why-mv-compact why-mv-compact--vision">
              <div className="why-mv-compact-header">
                <span className="why-mv-compact-badge why-mv-compact-badge--vision" aria-hidden="true">
                  <Eye size={16} />
                </span>
                <h3 className="why-mv-compact-title">Our Vision</h3>
              </div>

              <div className="why-mv-compact-body-wrap">
                <p className={`why-mv-compact-text ${expanded.vision ? 'is-expanded' : ''}`}>
                  {visionParts.firstSentence}
                </p>
                {visionParts.remaining ? (
                  <div className={`why-mv-expandable ${expanded.vision ? 'is-open' : ''}`}>
                    <div className="why-mv-expandable-inner">
                      <p className="why-mv-compact-more">{visionParts.remaining}</p>
                    </div>
                  </div>
                ) : null}
              </div>

              {visionParts.remaining ? (
                <button
                  type="button"
                  onClick={() => toggleCard('vision')}
                  aria-expanded={expanded.vision}
                  className="why-mv-read-btn"
                >
                  {expanded.vision ? 'Show less' : 'Read more'}
                </button>
              ) : null}
            </article>

            <article className="why-mv-compact why-mv-compact--mission">
              <div className="why-mv-compact-header">
                <span className="why-mv-compact-badge why-mv-compact-badge--mission" aria-hidden="true">
                  <Target size={16} />
                </span>
                <h3 className="why-mv-compact-title">Our Mission</h3>
              </div>

              <div className="why-mv-compact-body-wrap">
                <p className={`why-mv-compact-text ${expanded.mission ? 'is-expanded' : ''}`}>
                  {missionParts.firstSentence}
                </p>
                {missionParts.remaining ? (
                  <div className={`why-mv-expandable ${expanded.mission ? 'is-open' : ''}`}>
                    <div className="why-mv-expandable-inner">
                      <p className="why-mv-compact-more">{missionParts.remaining}</p>
                    </div>
                  </div>
                ) : null}
              </div>

              {missionParts.remaining ? (
                <button
                  type="button"
                  onClick={() => toggleCard('mission')}
                  aria-expanded={expanded.mission}
                  className="why-mv-read-btn"
                >
                  {expanded.mission ? 'Show less' : 'Read more'}
                </button>
              ) : null}
            </article>
          </div>

          <div className="why-oscar-yt-wrap">
            <a
              href={watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="why-oscar-yt-link"
            >
              Watch on YouTube ↗
            </a>
          </div>
        </div>
      </div>

      {/* Feature Chips Row below grid (margin-top 48px) */}
      <div className="why-oscar-chips-row">
        {CAMPUS_TOUR.highlights.map((label, idx) => {
          const IconComp = HIGHLIGHT_ICONS[idx] || FlaskConical;
          return (
            <div key={label} className="why-oscar-chip">
              <div className="why-oscar-chip-inner">
                <IconComp size={16} className="why-oscar-chip-icon" aria-hidden="true" />
                <span>{label}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
