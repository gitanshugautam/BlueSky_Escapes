import { useEffect, useRef, useState } from "react";

// true jab element screen par aaye, false jab poora bahar jaye. Isliye animation har baar dobara chalti hai.
export default function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [inView, setInView] = useState(() => typeof IntersectionObserver === "undefined");

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.intersectionRatio >= threshold) setInView(true);
        else if (!e.isIntersecting) setInView(false);
      },
      { threshold: [0, threshold] }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return [ref, inView];
}
