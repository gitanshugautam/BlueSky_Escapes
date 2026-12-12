import { useEffect, useRef, useState } from "react";

// Animation sirf upar se neeche scroll karte waqt chalti hai (har baar), neeche se upar jate waqt nahi.
export default function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [inView, setInView] = useState(() => typeof IntersectionObserver === "undefined");

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.intersectionRatio >= threshold) setInView(true);
        else if (!e.isIntersecting) {
          // Upar nikal gaya = dikhta rahe (scroll-up par animation nahi).
          // Neeche hai = reset, taaki neeche scroll karne par dobara animate ho.
          setInView(e.boundingClientRect.top < 0);
        }
      },
      { threshold: [0, threshold] }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return [ref, inView];
}
