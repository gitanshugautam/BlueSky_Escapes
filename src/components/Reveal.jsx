import useInView from "../hooks/useInView";

// Screen par aate hi animate hota hai, aur upar-neeche scroll karne par har baar dobara.
// variant="pop" = spring wala popup, delay = stagger (ms).
export default function Reveal({ children, className = "", variant = "up", delay = 0 }) {
  const [ref, shown] = useInView(0.12);
  return (
    <div
      ref={ref}
      style={{ transitionDelay: shown ? `${delay}ms` : "0ms" }}
      className={`reveal ${variant === "pop" ? "reveal-pop" : ""} ${shown ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
