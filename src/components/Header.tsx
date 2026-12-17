import {useState} from 'react';
import {PHONE_DISPLAY, PHONE_TEL} from '../data/hvacData';
import {CopyIcon} from './Icons';

interface HeaderProps {
  onCopyPhone: () => void;
}

export function Header({onCopyPhone}: HeaderProps) {
  const [conceptVisible, setConceptVisible] = useState(true);

  return (
    <>
      {conceptVisible && (
        <div className="concept" id="conceptBar">
          <div className="wrap">
            <p>
              <strong>Concept preview for J And L Heating And Cooling.</strong> Photos are
              placeholders to swap for real job photos. License details are marked to confirm
              before launch.
            </p>
            <button
              type="button"
              id="conceptClose"
              aria-label="Dismiss concept preview note"
              onClick={() => setConceptVisible(false)}
            >
              &times;
            </button>
          </div>
        </div>
      )}

      <header className="site-header">
        <div className="wrap header-in">
          <a className="brand" href="#top" aria-label="J And L Heating And Cooling, Rochester NY">
            <span className="brand-mark">
              J<span className="amp">&amp;</span>L<sup>&reg;</sup>
            </span>
            <span className="brand-sub">
              Heating And Cooling
              <br />
              Rochester, NY
            </span>
          </a>

          <nav className="main" aria-label="Main">
            <a href="#services">Services</a>
            <a href="#process">Process</a>
            <a href="#proof">Reviews</a>
            <a href="#faq">FAQ</a>
          </nav>

          <div className="header-actions">
            <div className="phone-block">
              <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
              <span>Open 24 hours</span>
            </div>
            <button
              className="copy-btn"
              type="button"
              aria-label={`Copy phone number ${PHONE_DISPLAY}`}
              onClick={onCopyPhone}
            >
              <CopyIcon />
            </button>
            <a className="btn" href="#book">
              Book service
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
