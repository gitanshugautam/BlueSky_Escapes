import SectionHeading from "./SectionHeading";
import { useEffect, useState } from "react";
import { HiX, HiChevronLeft, HiChevronRight } from "react-icons/hi";

const photos = [
  { src: "/images/Himachal1.jpg", alt: "Himachal Pradesh mountains" },
  { src: "/images/ladakh.jpg", alt: "Ladakh landscape" },
  { src: "/images/Himachal3.jpg", alt: "Himachal valley view" },
  { src: "/images/4_dham.jpg", alt: "Char Dham Yatra" },
  { src: "/images/UTTARAKHAND.jpg", alt: "Uttarakhand" },
  { src: "/images/Himachal4.jpg", alt: "Himachal Pradesh scenery" },
  { src: "/images/rajasthan.jpg", alt: "Rajasthan" },
  { src: "/images/j.jpg", alt: "Jammu and Kashmir" },
];

export default function Gallery() {
  const [open, setOpen] = useState(null);
  const close = () => setOpen(null);
  const move = (d) => setOpen((i) => (i + d + photos.length) % photos.length);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <section className="max-w-7xl mx-auto px-4 py-20">
      <SectionHeading eyebrow="Moments" title="Photo gallery" />
      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3">
        {photos.map((p, i) => (
          <button key={p.src} onClick={() => setOpen(i)} aria-label={`View ${p.alt}`} className="tap overflow-hidden rounded-lg group">
            <img src={p.src} alt={p.alt} loading="lazy" className="w-full h-40 md:h-52 object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
        ))}
      </div>

      {open !== null && (
        <div role="dialog" aria-modal="true" aria-label="Photo viewer" className="lightbox fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4" onClick={close}>
          <button onClick={close} aria-label="Close" className="absolute top-4 right-4 text-white p-2"><HiX size={30} /></button>
          <button onClick={(e) => { e.stopPropagation(); move(-1); }} aria-label="Previous photo" className="absolute left-2 md:left-6 text-white p-2"><HiChevronLeft size={40} /></button>
          <img key={open} src={photos[open].src} alt={photos[open].alt} onClick={(e) => e.stopPropagation()} className="pop-in max-h-[85vh] max-w-full rounded-lg object-contain" />
          <button onClick={(e) => { e.stopPropagation(); move(1); }} aria-label="Next photo" className="absolute right-2 md:right-6 text-white p-2"><HiChevronRight size={40} /></button>
        </div>
      )}
    </section>
  );
}
