import {useEffect, useRef, useState} from 'react';

interface CountUpNumberProps {
  target: number;
}

export function CountUpNumber({target}: CountUpNumberProps) {
  const [display, setDisplay] = useState(target.toFixed(1));
  const ref = useRef<HTMLSpanElement | null>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || animatedRef.current) return;

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || !('IntersectionObserver' in window)) {
      setDisplay(target.toFixed(1));
      return;
    }

    let rafId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || animatedRef.current) continue;
          animatedRef.current = true;
          observer.unobserve(entry.target);

          let start: number | null = null;
          const duration = 1100;

          const tick = (ts: number) => {
            if (start === null) start = ts;
            const p = Math.min((ts - start) / duration, 1);
            const value = target * (1 - Math.pow(1 - p, 3));
            setDisplay(value.toFixed(1));
            if (p < 1) {
              rafId = requestAnimationFrame(tick);
            } else {
              setDisplay(target.toFixed(1));
            }
          };

          rafId = requestAnimationFrame(tick);
        }
      },
      {threshold: 0.18}
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target]);

  return (
    <span ref={ref} className="tabular">
      {display}
    </span>
  );
}
