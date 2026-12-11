import { useEffect, useState } from "react";
import useInView from "../hooks/useInView";

// "500+" jaisi value 0 se ginti karke dikhata hai. "24/7" jaisi value jaisi hai waisi.
export default function CountUp({ value, duration = 1400 }) {
  const m = /^(\d+)(\D*)$/.exec(value);
  const [ref, inView] = useInView(0.3);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!m) return;
    const target = Number(m[1]);
    if (!inView) { setN(0); return; }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(target); return; }
    let raf;
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min((t - t0) / duration, 1);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView]); // eslint-disable-line react-hooks/exhaustive-deps

  return <span ref={ref}>{m ? `${n}${m[2]}` : value}</span>;
}
