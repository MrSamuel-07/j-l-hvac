import {type FormEvent, type RefObject, useEffect, useRef, useState} from 'react';
import {
  PHONE_DISPLAY,
  PHONE_SMS,
  PHONE_SMS_RAW,
  PHONE_TEL,
  SERVICE_OPTIONS,
  WHEN_OPTIONS,
  type ServiceOption,
} from '../data/hvacData';
import {CopyIcon} from './Icons';

interface BookingSectionProps {
  selectedService: ServiceOption | '';
  message: string;
  nameInputRef: RefObject<HTMLInputElement | null>;
  onSelectService: (service: ServiceOption) => void;
  onMessageChange: (value: string) => void;
  onCopyPhone: () => void;
  onCopyText: (text: string, doneMessage: string) => void;
  onShowToast: (msg: string) => void;
  onFormFocusChange: (focused: boolean) => void;
}

export function BookingSection({
  selectedService,
  message,
  nameInputRef,
  onSelectService,
  onMessageChange,
  onCopyPhone,
  onCopyText,
  onShowToast,
  onFormFocusChange,
}: BookingSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [zip, setZip] = useState('');
  const [when, setWhen] = useState<string>(WHEN_OPTIONS[0]);

  const [invalidFields, setInvalidFields] = useState({
    name: false,
    phone: false,
    zip: false,
  });
  const [formError, setFormError] = useState('');
  const [preparedBody, setPreparedBody] = useState('');

  const formRef = useRef<HTMLFormElement | null>(null);
  const phoneInputRef = useRef<HTMLInputElement | null>(null);
  const zipInputRef = useRef<HTMLInputElement | null>(null);
  const preparedRef = useRef<HTMLDivElement | null>(null);
  const blurTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (blurTimerRef.current !== null) {
        window.clearTimeout(blurTimerRef.current);
      }
    };
  }, []);

  const handleFocusIn = () => {
    if (blurTimerRef.current !== null) {
      window.clearTimeout(blurTimerRef.current);
    }
    onFormFocusChange(true);
  };

  const handleFocusOut = () => {
    if (blurTimerRef.current !== null) {
      window.clearTimeout(blurTimerRef.current);
    }
    blurTimerRef.current = window.setTimeout(() => {
      const stillInside = !!formRef.current?.contains(document.activeElement);
      onFormFocusChange(stillInside);
    }, 60);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    let phoneDigits = cleanPhone.replace(/\D/g, '');
    if (phoneDigits.length === 11 && phoneDigits.startsWith('1')) {
      phoneDigits = phoneDigits.slice(1);
    }
    const cleanZip = zip.trim();
    const cleanMessage = message.trim();

    const badName = cleanName.length < 2;
    const badPhone = phoneDigits.length !== 10;
    const badZip = !/^\d{5}$/.test(cleanZip);

    setInvalidFields({
      name: badName,
      phone: badPhone,
      zip: badZip,
    });

    if (!selectedService || badName || badPhone || badZip) {
      setFormError(
        !selectedService
          ? 'Pick a service above, then check the highlighted fields.'
          : 'Please check the highlighted fields and try again.'
      );
      setPreparedBody('');

      if (badName) nameInputRef.current?.focus();
      else if (badPhone) phoneInputRef.current?.focus();
      else if (badZip) zipInputRef.current?.focus();
      return;
    }

    setFormError('');

    const lines = [
      `Hi J And L, this is ${cleanName}.`,
      `Service: ${selectedService}`,
      `Preferred time: ${when}`,
      `ZIP: ${cleanZip}`,
      `My phone: ${cleanPhone}`,
    ];
    if (cleanMessage) {
      lines.push(`Details: ${cleanMessage}`);
    }

    const body = lines.join('\n');
    setPreparedBody(body);
    onShowToast('Text prepared — review and send');

    window.setTimeout(() => {
      preparedRef.current?.scrollIntoView({behavior: 'smooth', block: 'nearest'});
    }, 30);
  };

  const smsHref = preparedBody
    ? `sms:${PHONE_SMS_RAW}?&body=${encodeURIComponent(preparedBody)}`
    : PHONE_SMS;

  return (
    <section className="block" id="book">
      <div className="wrap">
        <div className="index-row mono">
          <span>05 — Book service</span>
          <span>Rochester, NY only</span>
        </div>
        <div className="book-grid">
          <div className="book-intro reveal">
            <h2>
              Book by <span className="blue">text.</span>
            </h2>
            <p>
              Pick a service, add your details, and this form prepares a text message to J And L.
              You review it in your own messages app before anything sends.
            </p>
            <div className="book-phone">
              <span className="mono">Prefer to talk? Open 24 hours</span>
              <div className="num">
                <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
                <button
                  className="copy-btn"
                  type="button"
                  aria-label={`Copy phone number ${PHONE_DISPLAY}`}
                  onClick={onCopyPhone}
                >
                  <CopyIcon />
                </button>
              </div>
            </div>
          </div>

          <form
            ref={formRef}
            className="booking"
            id="bookingForm"
            noValidate
            onSubmit={handleSubmit}
            onFocus={handleFocusIn}
            onBlur={handleFocusOut}
          >
            <fieldset>
              <legend>What do you need?</legend>
              <div className="chips" id="serviceChips" role="group" aria-label="Choose a service">
                {SERVICE_OPTIONS.map((service) => (
                  <button
                    key={service}
                    className="chip"
                    type="button"
                    aria-pressed={selectedService === service}
                    onClick={() => onSelectService(service)}
                  >
                    {service}
                  </button>
                ))}
              </div>
            </fieldset>

            <p className={formError ? 'form-error show' : 'form-error'} id="formError" role="alert">
              {formError}
            </p>

            <div className="fields">
              <div className={invalidFields.name ? 'field invalid' : 'field'} id="fieldName">
                <label htmlFor="name">Your name</label>
                <input
                  ref={nameInputRef}
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Full name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (invalidFields.name) {
                      setInvalidFields((prev) => ({...prev, name: false}));
                    }
                  }}
                />
                <p className="error">Please add your name.</p>
              </div>

              <div className={invalidFields.phone ? 'field invalid' : 'field'} id="fieldPhone">
                <label htmlFor="phone">Your phone</label>
                <input
                  ref={phoneInputRef}
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="585-555-0123"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (invalidFields.phone) {
                      setInvalidFields((prev) => ({...prev, phone: false}));
                    }
                  }}
                />
                <p className="error">Please add a valid 10-digit phone number.</p>
              </div>

              <div className={invalidFields.zip ? 'field invalid' : 'field'} id="fieldZip">
                <label htmlFor="zip">Rochester ZIP</label>
                <input
                  ref={zipInputRef}
                  id="zip"
                  name="zip"
                  type="text"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  maxLength={5}
                  placeholder="146xx"
                  value={zip}
                  onChange={(e) => {
                    setZip(e.target.value);
                    if (invalidFields.zip) {
                      setInvalidFields((prev) => ({...prev, zip: false}));
                    }
                  }}
                />
                <p className="error">Please add a 5-digit ZIP code.</p>
                <p className="hint">
                  This concept serves Rochester, NY. Outside Rochester? Call to confirm.
                </p>
              </div>

              <div className="field">
                <label htmlFor="when">Preferred time</label>
                <select
                  id="when"
                  name="when"
                  value={when}
                  onChange={(e) => setWhen(e.target.value)}
                >
                  {WHEN_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field full">
                <label htmlFor="message">What is the system doing?</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Example: Furnace clicks but will not ignite. Started last night."
                  value={message}
                  onChange={(e) => onMessageChange(e.target.value)}
                />
              </div>
            </div>

            <button className="btn blue-btn booking-submit" type="submit">
              Prepare text to {PHONE_DISPLAY}
            </button>

            <p className="consent">
              By preparing this text, you agree J And L Heating And Cooling may reply by text or call
              about your request. Message and data rates may apply. Nothing is sent until you tap
              send in your messages app.
            </p>

            <div
              ref={preparedRef}
              className={preparedBody ? 'prepared show' : 'prepared'}
              id="prepared"
              aria-live="polite"
            >
              <h3>Your text is ready.</h3>
              <p>
                Open it in your messages app to send, or copy the summary if texting is not
                available.
              </p>
              <pre id="preparedText">{preparedBody}</pre>
              <div className="prepared-actions">
                <a className="btn" id="smsLink" href={smsHref}>
                  Open text app
                </a>
                <button
                  className="btn ghost"
                  type="button"
                  id="copySummary"
                  onClick={() => onCopyText(preparedBody, 'Summary copied')}
                >
                  Copy summary
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
