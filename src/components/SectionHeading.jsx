import Reveal from "./Reveal";

export default function SectionHeading({ eyebrow, title, text, center = false }) {
  return (
    <Reveal className={center ? "text-center" : ""}>
      {eyebrow && <p className="text-saffron-dark text-sm font-semibold uppercase tracking-widest">{eyebrow}</p>}
      <h2 className="mt-1 text-3xl md:text-4xl font-semibold text-pine-dark">{title}</h2>
      <span className={`mt-3 block h-1 w-14 rounded-full bg-saffron ${center ? "mx-auto" : ""}`} />
      {text && <p className={`mt-4 text-ink/70 max-w-xl ${center ? "mx-auto" : ""}`}>{text}</p>}
    </Reveal>
  );
}
