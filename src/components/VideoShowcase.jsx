import SectionHeading from "./SectionHeading";
import { useEffect, useRef } from "react";
import Reveal from "./Reveal";

const clips = [
  { src: "/videos/video1.mp4", poster: "/videos/poster1.jpg" },
  { src: "/videos/video2.mp4", poster: "/videos/poster2.jpg" },
  { src: "/videos/video3.mp4", poster: "/videos/poster3.jpg" },
];

// Video tabhi load aur play hoti hai jab screen par aaye, isse site tez rehti hai.
function LazyVideo({ src, poster }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!v.getAttribute("src")) v.src = src;
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [src]);
  return <video ref={ref} poster={poster} muted loop playsInline preload="none" className="w-full h-full object-cover" />;
}

export default function VideoShowcase() {
  return (
    <section className="bg-white border-y border-line py-20">
      <div className="max-w-5xl mx-auto px-4">
        <SectionHeading eyebrow="Watch" title="See the journey" text="A glimpse of the places we take you." />
        <div className="mt-8 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 md:grid md:grid-cols-3 md:overflow-visible">
          {clips.map((c, i) => (
            <Reveal key={c.src} variant="pop" delay={i * 120} className="shrink-0 w-[72%] sm:w-[45%] md:w-auto snap-center">
              <div className="lift aspect-[9/16] rounded-lg overflow-hidden bg-line">
                <LazyVideo {...c} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
