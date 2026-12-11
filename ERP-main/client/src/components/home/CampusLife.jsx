import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import './CampusLife.css';

// Editable Campus Life cards array (place replacement photos inside client/public/images/campus/)
const CAMPUS_CARDS = [
  {
    title: 'Library & Hostel',
    desc: 'Digital reference library & safe student residences',
    image: '/images/campus/library.jpg',
  },
  {
    title: 'Training Kitchen',
    desc: 'Commercial culinary bays & bakery studio',
    image: '/images/campus/kitchen.jpg',
  },
  {
    title: 'Clinical Lab',
    desc: 'Biochemistry, hematology & microscopy',
    image: '/images/campus/lab.jpg',
  },
  {
    title: 'F&B Service Studio',
    desc: 'Fine dining, banquet & mocktail bar training',
    image: '/images/campus/fnb.jpg',
  },
  {
    title: 'Sports & Fitness',
    desc: 'Outdoor recreation courts & wellness activities',
    image: '/images/campus/sports.jpg',
  },
  {
    title: 'Auditorium',
    desc: 'Seminar hall, culinary fests & convocation stage',
    image: '/images/campus/auditorium.jpg',
  },
];

export default function CampusLife() {
  const [selectedCard, setSelectedCard] = useState(null);
  const [activeDot, setActiveDot] = useState(0);
  const [touchPaused, setTouchPaused] = useState(false);
  const windowRef = useRef(null);

  const repeatedCards = [...CAMPUS_CARDS, ...CAMPUS_CARDS];
  const pauseAnimation = Boolean(selectedCard) || touchPaused;

  useEffect(() => {
    if (!selectedCard) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCard(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [selectedCard]);

  const scrollStep = (dir) => {
    const container = windowRef.current;
    if (!container) return;
    const firstCard = container.querySelector('.campus-card');
    const stepPx = firstCard ? firstCard.getBoundingClientRect().width + 24 : 384;
    container.scrollBy({ left: dir * stepPx, behavior: 'smooth' });
    setActiveDot((prev) => (prev + dir + CAMPUS_CARDS.length) % CAMPUS_CARDS.length);
  };

  const scrollToDot = (idx) => {
    const container = windowRef.current;
    setActiveDot(idx);
    if (!container) return;
    const firstCard = container.querySelector('.campus-card');
    const stepPx = firstCard ? firstCard.getBoundingClientRect().width + 24 : 384;
    container.scrollTo({ left: idx * stepPx, behavior: 'smooth' });
  };

  return (
    <section
      id="campus-showcase"
      className="campus-life-section"
      aria-labelledby="campus-life-heading"
    >
      <div className="campus-life-container">
        <h2 id="campus-life-heading" className="campus-life-heading">
          CAMPUS LIFE
        </h2>

        <div className="campus-carousel-wrap">
          <button
            type="button"
            className="campus-arrow left"
            aria-label="Scroll campus cards left"
            onClick={() => scrollStep(-1)}
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>

          <div
            ref={windowRef}
            className="campus-window"
            onTouchStart={() => setTouchPaused(true)}
            onTouchEnd={() => setTouchPaused(false)}
          >
            <div
              className="campus-cards-track"
              style={pauseAnimation ? { animationPlayState: 'paused' } : undefined}
            >
              {repeatedCards.map((card, idx) => (
                <button
                  key={`${card.title}-${idx}`}
                  type="button"
                  onClick={() => setSelectedCard(card)}
                  className="campus-card"
                >
                  <span className="campus-img-box">
                    <img
                      src={card.image}
                      alt={card.title}
                      width={360}
                      height={250}
                      loading="lazy"
                    />
                  </span>
                  <span className="campus-caption">
                    <span className="campus-card-title">{card.title}</span>
                    <span className="campus-card-desc">{card.desc}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="campus-arrow right"
            aria-label="Scroll campus cards right"
            onClick={() => scrollStep(1)}
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="campus-dots" role="tablist" aria-label="Campus life highlights">
          {CAMPUS_CARDS.map((card, idx) => (
            <button
              key={card.title}
              type="button"
              role="tab"
              aria-selected={activeDot === idx}
              aria-label={`View ${card.title}`}
              onClick={() => scrollToDot(idx)}
              className={`campus-dot ${activeDot === idx ? 'active' : ''}`}
            />
          ))}
        </div>
      </div>

      {selectedCard ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCard.title}
          className="campus-modal-backdrop"
          onClick={() => setSelectedCard(null)}
        >
          <div className="campus-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="campus-modal-close"
              aria-label="Close popup"
              onClick={() => setSelectedCard(null)}
            >
              <X size={20} aria-hidden="true" />
            </button>

            <img
              src={selectedCard.image}
              alt={selectedCard.title}
              className="campus-modal-image"
            />

            <div className="campus-modal-copy">
              <h3>{selectedCard.title}</h3>
              <p>{selectedCard.desc}</p>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
