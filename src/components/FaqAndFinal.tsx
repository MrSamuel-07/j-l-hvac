import {useState} from 'react';
import {FAQ_ITEMS, PHONE_DISPLAY, PHONE_TEL, type FaqItem} from '../data/hvacData';

export function FaqAndFinal() {
  const [openIndices, setOpenIndices] = useState<Record<number, boolean>>({});

  const toggleItem = (index: number) => {
    setOpenIndices((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const renderFaqAnswer = (type: FaqItem['type']) => {
    switch (type) {
      case 'hours':
        return (
          <p>
            The Google listing for J And L Heating And Cooling shows open 24 hours. If your heat is
            out overnight, call{' '}
            <a href={PHONE_TEL}>
              <strong>{PHONE_DISPLAY}</strong>
            </a>{' '}
            rather than waiting until morning.
          </p>
        );
      case 'area':
        return (
          <p>
            This site is built for Rochester, NY. If you are just outside Rochester, call or text
            the shop to confirm whether they can come to you before booking.
          </p>
        );
      case 'ready':
        return (
          <p>
            Your address, what the system is doing, when the problem started, and the type of system
            if you know it (furnace, central AC, or both). A photo of the equipment label can help
            too.
          </p>
        );
      case 'cost':
        return (
          <p>
            No prices are published on this concept site, because none were supplied to publish.
            Ask about diagnostic and repair pricing when you call, before work begins.
          </p>
        );
      case 'book':
        return (
          <p>
            Any of the three. Call or text{' '}
            <a href={PHONE_TEL}>
              <strong>{PHONE_DISPLAY}</strong>
            </a>{' '}
            directly, or use the form above and it prepares the text for you to review and send.
          </p>
        );
    }
  };

  return (
    <>
      {/* FAQ */}
      <section className="block faq-section" id="faq">
        <div className="wrap">
          <div className="index-row mono">
            <span>06 — Questions</span>
            <span>Straight answers</span>
          </div>
          <div className="section-head reveal">
            <h2>
              Before you <span className="blue">call.</span>
            </h2>
            <p>What the listing confirms, and what to ask the shop directly.</p>
          </div>
          <div className="faq-list">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = !!openIndices[idx];
              return (
                <div key={item.question} className={isOpen ? 'faq-item open' : 'faq-item'}>
                  <button
                    className="faq-q"
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(idx)}
                  >
                    {item.question}
                    <span className="plus" aria-hidden="true">
                      +
                    </span>
                  </button>
                  <div className="faq-a">{renderFaqAnswer(item.type)}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL */}
      <div className="final">
        <div className="wrap">
          <span className="mono">J And L Heating And Cooling — Rochester, NY — Open 24 hours</span>
          <h2>
            Heating?
            <br />
            <span className="outline">Cooling?</span>
            <br />
            Call J&amp;L.
          </h2>
          <p>
            Heating when you require it, cooling when you desire it. One Rochester number, day or
            night.
          </p>
          <div className="final-actions">
            <a className="btn" href={PHONE_TEL}>
              Call {PHONE_DISPLAY}
            </a>
            <a className="btn ghost" href="#book">
              Book by text form
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
