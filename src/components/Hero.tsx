import {useState} from 'react';
import {
  INSTAGRAM_HANDLE,
  PHONE_DISPLAY,
  PHONE_SMS,
  PHONE_TEL,
  type ServiceOption,
} from '../data/hvacData';
import {CountUpNumber} from './CountUpNumber';
import {PhoneIcon, StarIcon} from './Icons';

interface HeroProps {
  selectedService: ServiceOption | '';
  onSelectService: (service: ServiceOption, note?: string, scroll?: boolean) => void;
}

export function Hero({selectedService, onSelectService}: HeroProps) {
  const [heatingImgFailed, setHeatingImgFailed] = useState(false);
  const [coolingImgFailed, setCoolingImgFailed] = useState(false);

  return (
    <div className="hero" id="hero">
      <div className="wrap">
        <div className="hero-meta mono">
          <span>
            <span className="dot" aria-hidden="true" />
            Rochester, New York
          </span>
          <span>
            <strong className="blue">4.9★</strong> Google · 41 reviews
          </span>
          <span>Open 24 hours</span>
          <span>{INSTAGRAM_HANDLE}</span>
        </div>

        <div className="hero-grid">
          <div>
            <h1>
              <span className="line">Heating</span>
              <span className="sub">
                when you <em>require</em> it.
              </span>
              <span className="line cool">Cooling</span>
              <span className="sub">
                when you <em>desire</em> it.
              </span>
            </h1>

            <p className="hero-lede">
              <strong>J And L Heating And Cooling</strong> serves Rochester, NY — and the listing
              says <strong>open 24 hours</strong>. No heat, no cool air, or a system acting strange:
              call or text and describe what it is doing.
            </p>

            <div className="hero-ctas">
              <a className="btn blue-btn" href={PHONE_TEL}>
                <PhoneIcon />
                Call {PHONE_DISPLAY}
              </a>
              <a className="btn ghost" href="#book">
                Book by text form
              </a>
            </div>
          </div>

          <aside className="rating-card" aria-label="Google rating and hours">
            <div className="mono">Google rating</div>
            <div className="rating-num">
              <CountUpNumber target={4.9} />
              <small> / 5</small>
            </div>
            <div className="stars" role="img" aria-label="Rated 4.9 out of 5 stars">
              <StarIcon />
              <StarIcon />
              <StarIcon />
              <StarIcon />
              <StarIcon />
            </div>
            <p>
              From <strong>41 Google reviews</strong> for J And L Heating And Cooling.
            </p>
            <div className="rating-rows">
              <div>
                <span>Hours</span>
                <strong>Open 24 hours</strong>
              </div>
              <div>
                <span>Service area</span>
                <strong>Rochester, NY</strong>
              </div>
              <div>
                <span>Phone</span>
                <strong>{PHONE_DISPLAY}</strong>
              </div>
            </div>
            <a className="btn" href={PHONE_SMS}>
              Text the shop
            </a>
          </aside>
        </div>

        <div className="split" role="group" aria-label="Choose heating or cooling">
          <button
            className="split-panel"
            type="button"
            aria-pressed={selectedService === 'Heating repair'}
            onClick={() => onSelectService('Heating repair', '', true)}
          >
            {heatingImgFailed ? (
              <span className="split-fallback" aria-hidden="true" />
            ) : (
              <img
                src="/images/heating-service.jpg"
                alt="Technician inspecting an open residential furnace with a flashlight"
                width={1100}
                height={733}
                referrerPolicy="no-referrer"
                onError={() => setHeatingImgFailed(true)}
              />
            )}
            <span className="split-tag">Tap to book heating</span>
            <span className="split-copy">
              <span className="mono">01 / Require</span>
              <h2>Heating</h2>
              <p>Furnace not starting, short cycling, or rooms that never warm up.</p>
            </span>
          </button>

          <button
            className="split-panel cool-panel"
            type="button"
            aria-pressed={selectedService === 'Cooling repair'}
            onClick={() => onSelectService('Cooling repair', '', true)}
          >
            {coolingImgFailed ? (
              <span className="split-fallback" aria-hidden="true" />
            ) : (
              <img
                src="/images/cooling-service.jpg"
                alt="Technician servicing an outdoor air conditioning condenser unit"
                width={768}
                height={512}
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setCoolingImgFailed(true)}
              />
            )}
            <span className="split-tag">Tap to book cooling</span>
            <span className="split-copy">
              <span className="mono">02 / Desire</span>
              <h2>Cooling</h2>
              <p>AC blowing warm, weak airflow, or a condenser that will not run.</p>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
