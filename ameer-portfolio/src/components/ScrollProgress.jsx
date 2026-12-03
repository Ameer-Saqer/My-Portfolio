import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Page scroll progress: a hairline along the navbar's bottom edge, inside the content container. */
export default function ScrollProgress() {
  const lineRef = useRef(null);

  useEffect(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isReduced) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          if (lineRef.current) {
            lineRef.current.style.transform = `scaleX(${self.progress})`;
          }
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div aria-hidden="true" className="hidden md:block absolute bottom-0 inset-x-0 pointer-events-none">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div
          ref={lineRef}
          className="h-[2px] bg-accent origin-left rtl:origin-right will-change-transform"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>
    </div>
  );
}
