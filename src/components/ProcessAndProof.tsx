import {INSTAGRAM_HANDLE, PHONE_DISPLAY, PHONE_TEL} from '../data/hvacData';
import {CountUpNumber} from './CountUpNumber';

export function ProcessAndProof() {
  return (
    <>
      {/* PROCESS */}
      <section className="block" id="process">
        <div className="wrap">
          <div className="index-row mono">
            <span>03 — How it works</span>
            <span>Three steps</span>
          </div>
          <div className="section-head reveal">
            <h2>
              Call. Describe. <span className="blue">Book.</span>
            </h2>
            <p>No account, no portal, no phone tree maze. A Rochester shop, open 24 hours, one number.</p>
          </div>
          <div className="steps">
            <div className="step reveal">
              <div className="big">1</div>
              <h3>Call or text</h3>
              <p>
                Reach J And L at{' '}
                <a href={PHONE_TEL}>
                  <strong>{PHONE_DISPLAY}</strong>
                </a>{' '}
                — listed open 24 hours, so a 2 a.m. no-heat call is still a call worth making.
              </p>
            </div>
            <div className="step reveal">
              <div className="big">2</div>
              <h3>Describe the system</h3>
              <p>
                What it is doing, when it started, and anything you have already checked. That helps
                the visit start in the right place.
              </p>
            </div>
            <div className="step reveal">
              <div className="big">3</div>
              <h3>Book a time</h3>
              <p>
                Agree on a time that works, confirm the Rochester address, and know who is coming and
                why.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROOF */}
      <section className="block proof" id="proof">
        <div className="wrap">
          <div className="index-row mono">
            <span>04 — Proof</span>
            <span>Google listing</span>
          </div>
          <div className="proof-grid">
            <div className="proof-num" aria-label="4.9 out of 5">
              <CountUpNumber target={4.9} />
              <span className="blue">★</span>
            </div>
            <div className="proof-copy reveal">
              <h2>41 reviews. One number to call.</h2>
              <p>
                That is the public record for J And L Heating And Cooling in Rochester: a{' '}
                <strong>4.9-star Google rating across 41 reviews</strong>, and hours listed as{' '}
                <strong>open 24 hours</strong>.
              </p>
              <p>No invented testimonials here. Read the reviews on Google, then decide.</p>
              <div className="proof-facts">
                <div>
                  <span>Google rating</span>
                  <strong>4.9 / 5</strong>
                </div>
                <div>
                  <span>Review count</span>
                  <strong>41 reviews</strong>
                </div>
                <div>
                  <span>Hours</span>
                  <strong>Open 24 hours</strong>
                </div>
                <div>
                  <span>Instagram</span>
                  <strong>{INSTAGRAM_HANDLE}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
