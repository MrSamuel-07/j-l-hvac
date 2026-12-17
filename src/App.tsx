import {useCallback, useEffect, useRef, useState} from 'react';
import {BookingSection} from './components/BookingSection';
import {FaqAndFinal} from './components/FaqAndFinal';
import {FooterAndOverlays, type ModalType} from './components/FooterAndOverlays';
import {Header} from './components/Header';
import {Hero} from './components/Hero';
import {ProblemsAndServices} from './components/ProblemsAndServices';
import {ProcessAndProof} from './components/ProcessAndProof';
import {PHONE_DISPLAY, type ServiceOption} from './data/hvacData';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceOption | ''>('');
  const [message, setMessage] = useState('');
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [isFormFocused, setIsFormFocused] = useState(false);

  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  const toastTimerRef = useRef<number | null>(null);
  const focusTimerRef = useRef<number | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
      if (focusTimerRef.current !== null) window.clearTimeout(focusTimerRef.current);
    };
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setToastVisible(true);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastVisible(false);
    }, 2600);
  }, []);

  const copyText = useCallback(
    (text: string, doneMessage: string) => {
      const fallback = () => {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.className = 'sr-only';
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy');
          showToast(doneMessage);
        } catch {
          showToast(text);
        }
        document.body.removeChild(ta);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast(doneMessage), fallback);
      } else {
        fallback();
      }
    },
    [showToast]
  );

  const handleCopyPhone = useCallback(() => {
    copyText(PHONE_DISPLAY, `Copied ${PHONE_DISPLAY}`);
  }, [copyText]);

  const handleSelectService = useCallback(
    (service: ServiceOption, note = '', shouldScroll = false) => {
      setSelectedService(service);
      if (note) {
        setMessage((prev) => (prev.trim() ? prev : note));
      }
      if (shouldScroll) {
        showToast(`${service} selected`);
        const bookSection = document.getElementById('book');
        bookSection?.scrollIntoView({behavior: 'smooth', block: 'start'});
        if (focusTimerRef.current !== null) {
          window.clearTimeout(focusTimerRef.current);
        }
        focusTimerRef.current = window.setTimeout(() => {
          nameInputRef.current?.focus({preventScroll: true});
        }, 650);
      }
    },
    [showToast]
  );

  return (
    <>
      <Header onCopyPhone={handleCopyPhone} />
      <main id="top">
        <Hero
          selectedService={selectedService}
          onSelectService={handleSelectService}
        />
        <ProblemsAndServices onSelectService={handleSelectService} />
        <ProcessAndProof />
        <BookingSection
          selectedService={selectedService}
          message={message}
          nameInputRef={nameInputRef}
          onSelectService={(service) => handleSelectService(service, '', false)}
          onMessageChange={setMessage}
          onCopyPhone={handleCopyPhone}
          onCopyText={copyText}
          onShowToast={showToast}
          onFormFocusChange={setIsFormFocused}
        />
        <FaqAndFinal />
      </main>
      <FooterAndOverlays
        activeModal={activeModal}
        isFormFocused={isFormFocused}
        toastMessage={toastMessage}
        toastVisible={toastVisible}
        onOpenModal={setActiveModal}
        onCloseModal={() => setActiveModal(null)}
        onCopyPhone={handleCopyPhone}
      />
    </>
  );
}
