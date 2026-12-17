import {type MouseEvent, useEffect, useRef} from 'react';
import {
  INSTAGRAM_HANDLE,
  PHONE_DISPLAY,
  PHONE_SMS,
  PHONE_TEL,
} from '../data/hvacData';
import {CalendarIcon, CopyIcon, MessageIcon, PhoneIcon} from './Icons';

export type ModalType = 'privacyModal' | 'termsModal' | null;

interface FooterAndOverlaysProps {
  activeModal: ModalType;
  isFormFocused: boolean;
  toastMessage: string;
  toastVisible: boolean;
  onOpenModal: (modal: ModalType) => void;
  onCloseModal: () => void;
  onCopyPhone: () => void;
}

export function FooterAndOverlays({
  activeModal,
  isFormFocused,
  toastMessage,
  toastVisible,
  onOpenModal,
  onCloseModal,
  onCopyPhone,
}: FooterAndOverlaysProps) {
  const privacyDialogRef = useRef<HTMLDialogElement | null>(null);
  const termsDialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const privacyEl = privacyDialogRef.current;
    const termsEl = termsDialogRef.current;

    if (activeModal === 'privacyModal') {
      if (termsEl?.open) termsEl.close();
      if (privacyEl && !privacyEl.open && privacyEl.showModal) privacyEl.showModal();
    } else if (activeModal === 'termsModal') {
      if (privacyEl?.open) privacyEl.close();
      if (termsEl && !termsEl.open && termsEl.showModal) termsEl.showModal();
    } else {
      if (privacyEl?.open) privacyEl.close();
      if (termsEl?.open) termsEl.close();
    }
  }, [activeModal]);

  const handleBackdropClick = (e: MouseEvent<HTMLDialogElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    ) {
      onCloseModal();
    }
  };

  const dockHidden = isFormFocused || activeModal !== null;
  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <div className="brand-mark">
                J<span className="amp">&amp;</span>L<sup>&reg;</sup>
              </div>
              <p>
                J And L Heating And Cooling — Rochester, New York. Heating when you require it,
                cooling when you desire it.
              </p>
              <p className="placeholder">
                License / registration details: to be confirmed and added before launch.
                [Placeholder]
              </p>
            </div>

            <div>
              <h3>Contact</h3>
              <ul>
                <li>
                  <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
                  <button
                    className="copy-btn"
                    type="button"
                    aria-label={`Copy phone number ${PHONE_DISPLAY}`}
                    onClick={onCopyPhone}
                  >
                    <CopyIcon size={15} />
                  </button>
                </li>
                <li>
                  <a href={PHONE_SMS}>Text the shop</a>
                </li>
                <li>Instagram: {INSTAGRAM_HANDLE}</li>
                <li>Open 24 hours</li>
                <li>Rochester, NY</li>
              </ul>
            </div>

            <div>
              <h3>Site</h3>
              <ul>
                <li>
                  <a href="#services">Services</a>
                </li>
                <li>
                  <a href="#process">How it works</a>
                </li>
                <li>
                  <a href="#proof">Google rating</a>
                </li>
                <li>
                  <a href="#book">Book service</a>
                </li>
                <li>
                  <a href="#faq">FAQ</a>
                </li>
                <li>
                  <button
                    type="button"
                    className="footer-modal-btn"
                    onClick={() => onOpenModal('privacyModal')}
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="footer-modal-btn"
                    onClick={() => onOpenModal('termsModal')}
                  >
                    Terms and Conditions
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              &copy; <span id="year">{currentYear}</span> J And L Heating And Cooling, Rochester,
              NY.
            </span>
            <span>Concept preview — details to confirm before launch.</span>
          </div>
        </div>
      </footer>

      <nav className={dockHidden ? 'dock hidden' : 'dock'} id="dock" aria-label="Quick contact">
        <a className="primary" href={PHONE_TEL} aria-label={`Call J And L at ${PHONE_DISPLAY}`}>
          <PhoneIcon />
        </a>
        <a href={PHONE_SMS} aria-label={`Text J And L at ${PHONE_DISPLAY}`}>
          <MessageIcon />
        </a>
        <a href="#book" aria-label="Book service">
          <CalendarIcon />
        </a>
      </nav>

      <dialog
        ref={privacyDialogRef}
        id="privacyModal"
        aria-labelledby="privacyTitle"
        onClose={onCloseModal}
        onClick={handleBackdropClick}
      >
        <div className="modal-in">
          <button
            className="modal-close"
            type="button"
            aria-label="Close privacy policy"
            onClick={onCloseModal}
          >
            &times;
          </button>
          <h2 id="privacyTitle">Privacy Policy</h2>
          <p>
            This concept site does not run a booking server. The booking form prepares a text
            message in your own messages app; nothing is transmitted by this page.
          </p>
          <ul>
            <li>
              Details you type stay in your browser until you choose to send the prepared text.
            </li>
            <li>
              If you call or text {PHONE_DISPLAY}, the shop receives the number and message you send,
              and may use them to respond to your request.
            </li>
            <li>
              Ask the shop directly how long they keep customer contact details and how to have them
              removed.
            </li>
            <li>
              Replace this placeholder policy with the business&rsquo;s confirmed policy before
              launch.
            </li>
          </ul>
        </div>
      </dialog>

      <dialog
        ref={termsDialogRef}
        id="termsModal"
        aria-labelledby="termsTitle"
        onClose={onCloseModal}
        onClick={handleBackdropClick}
      >
        <div className="modal-in">
          <button
            className="modal-close"
            type="button"
            aria-label="Close terms and conditions"
            onClick={onCloseModal}
          >
            &times;
          </button>
          <h2 id="termsTitle">Terms and Conditions</h2>
          <p>Placeholder terms for this concept preview. Confirm and replace before launch.</p>
          <ul>
            <li>
              Service area shown on this site is Rochester, NY. Confirm coverage for addresses
              outside Rochester by phone.
            </li>
            <li>
              No prices, offers, or guarantees are published on this site. Confirm diagnostic fees,
              repair pricing, and any warranty terms with the shop before work begins.
            </li>
            <li>
              Hours shown (open 24 hours) come from the public listing and may change; the
              shop&rsquo;s confirmation on the call governs.
            </li>
            <li>License and registration details are to be added once confirmed by the business.</li>
          </ul>
        </div>
      </dialog>

      <div className={toastVisible ? 'toast show' : 'toast'} id="toast" role="status" aria-live="polite">
        {toastMessage}
      </div>
    </>
  );
}
