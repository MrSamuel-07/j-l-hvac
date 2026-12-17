import {
  SERVICE_CARDS,
  SYMPTOM_ITEMS,
  type ServiceOption,
} from '../data/hvacData';
import {ArrowRightIcon, ClockIcon, FlameIcon, SnowflakeIcon} from './Icons';

interface ProblemsAndServicesProps {
  onSelectService: (service: ServiceOption, note?: string, scroll?: boolean) => void;
}

export function ProblemsAndServices({onSelectService}: ProblemsAndServicesProps) {
  const renderServiceIcon = (id: 'heating' | 'cooling' | 'maintenance') => {
    switch (id) {
      case 'heating':
        return <FlameIcon />;
      case 'cooling':
        return <SnowflakeIcon />;
      case 'maintenance':
        return <ClockIcon />;
    }
  };

  return (
    <>
      {/* TRUST */}
      <div className="trust">
        <div className="wrap trust-grid">
          <div className="trust-item">
            <strong>
              4.9<span className="blue">★</span>
            </strong>
            <span>Google rating</span>
          </div>
          <div className="trust-item">
            <strong>41</strong>
            <span>Google reviews</span>
          </div>
          <div className="trust-item">
            <strong>24 hrs</strong>
            <span>Listed open, day and night</span>
          </div>
          <div className="trust-item">
            <strong>Rochester</strong>
            <span>New York service area</span>
          </div>
        </div>
      </div>

      {/* PROBLEM */}
      <section className="block" id="problem">
        <div className="wrap">
          <div className="index-row mono">
            <span>01 — The problem</span>
            <span>Rochester, NY</span>
          </div>
          <div className="section-head reveal">
            <h2>
              No heat at 2 a.m. is not a <span className="blue">tomorrow</span> problem.
            </h2>
            <p>
              Rochester winters and humid summers do not wait for business hours. Pick what your
              system is doing — it pre-fills the booking form below.
            </p>
          </div>
          <div className="symptoms">
            {SYMPTOM_ITEMS.map((item) => (
              <button
                key={item.number}
                className="symptom"
                type="button"
                onClick={() => onSelectService(item.service, item.note, true)}
              >
                <span className="no">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="arrow">
                  <ArrowRightIcon />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="block services" id="services">
        <div className="wrap">
          <div className="index-row mono">
            <span>02 — Services</span>
            <span>J&amp;L / Rochester</span>
          </div>
          <div className="section-head reveal">
            <h2>
              Heating. Cooling. <span className="blue">Handled.</span>
            </h2>
            <p>
              Straightforward service for the two systems your house depends on. Choose one and the
              booking form is set for you.
            </p>
          </div>
          <div className="service-grid">
            {SERVICE_CARDS.map((card) => (
              <article
                key={card.id}
                className={card.featured ? 'service featured reveal' : 'service reveal'}
              >
                <div className="top">
                  <span className="mono">{card.number}</span>
                  {renderServiceIcon(card.id)}
                </div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <ul>
                  {card.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <button
                  className="btn"
                  type="button"
                  onClick={() => onSelectService(card.service, '', true)}
                >
                  {card.buttonLabel}
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
