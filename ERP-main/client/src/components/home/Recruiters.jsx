import { useState } from 'react';
import './Recruiters.css';

const recruiters = [
  { name: 'Royal Caribbean', logo: '/place/royal.webp' },
  { name: 'Malar Hospital', logo: '/place/malarhospital.webp' },
  { name: 'Le Pondy', logo: '/place/lepondy.webp' },
  { name: 'Sai Lab', logo: '/place/sailab.webp' },
  { name: 'Sodexo', logo: '/place/sodexo.webp' },
  { name: 'SVP', logo: '/place/svp.webp' },
  { name: 'Taj Hotels', logo: '/place/taj.webp' },
  { name: 'Sri Srinivasa', logo: '/place/srisrinivasa.webp' },
  { name: 'Sterling', logo: '/place/sterling.webp' },
  { name: 'IHG Hotels', logo: '/place/ihg.webp' },
  { name: 'Sudha Sundar', logo: '/place/sudhasundar.webp' },
  { name: "Domino's", logo: '/place/domino.webp' },
  { name: 'Micro Labs', logo: '/place/microlabs.webp' },
  { name: 'Off Record', logo: '/place/offrecord.webp' },
  { name: 'KFC', logo: '/place/kfc.webp' },
  { name: 'Carnival Cruise Line', logo: '/place/carnival.webp' },
  { name: 'Anandha', logo: '/place/anandha.webp' },
  { name: 'Costa Cruises', logo: '/place/costa.webp' },
  { name: 'DSF Grand Plaza', logo: '/place/dsf.webp' },
  { name: 'GRT Hotels & Resorts', logo: '/place/grt.webp' },
];

export default function Recruiters() {
  const [failedImages, setFailedImages] = useState({});

  const markImageFailed = (name) => {
    setFailedImages((current) => ({ ...current, [name]: true }));
  };

  const renderGrid = (isDuplicate) => (
    <div className="recruiters-grid" aria-hidden={isDuplicate || undefined}>
      {recruiters.map((company, index) => {
        const hasFailed = Boolean(failedImages[company.name]);
        return (
          <div
            className="recruiter-logo-card"
            key={`${isDuplicate ? 'dup' : 'main'}-${company.name}-${index}`}
          >
            {!hasFailed ? (
              <>
                <img
                  src={company.logo}
                  alt={isDuplicate ? '' : company.name}
                  loading="lazy"
                  onError={() => markImageFailed(company.name)}
                />
                <span className="recruiter-card-name">{company.name}</span>
              </>
            ) : (
              <span className="recruiter-fallback-name">{company.name}</span>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <section id="recruiters" className="recruiters-section" aria-labelledby="recruiters-heading">
      <h2 id="recruiters-heading" className="recruiters-heading">
        FEW OF OUR PRESTIGIOUS RECRUITERS
      </h2>
      <div className="recruiters-window">
        <div className="recruiters-track">
          {renderGrid(false)}
          {renderGrid(true)}
        </div>
      </div>
    </section>
  );
}
