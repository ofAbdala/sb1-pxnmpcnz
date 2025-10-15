import { useEffect, useRef } from 'react';
import { trackCustomEvent } from '../lib/facebook-pixel';

export const useScrollTracking = (sectionName: string) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const hasTracked = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasTracked.current) {
            hasTracked.current = true;
            trackCustomEvent('SectionView', {
              section_name: sectionName,
              timestamp: new Date().toISOString(),
            });
          }
        });
      },
      {
        threshold: 0.5,
        rootMargin: '0px',
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, [sectionName]);

  return sectionRef;
};
