import SectionHeading from "./SectionHeading";
import { FaWhatsapp } from "react-icons/fa";
import { waLink } from "../config/site";
import Reveal from "./Reveal";

// duration: "5 Days / 4 Nights" jaisa likhoge to card par dikhega, khali chhodoge to chhupa rahega.
const data = [
  { title: "Himachal Trip", duration: "", price: "₹6,999", img: "/images/Himachal1.jpg" },
  { title: "Ladakh Tour", duration: "", price: "₹12,999", img: "/images/ladakh.jpg" },
  { title: "Kashmir Trip", duration: "", price: "₹10,999", img: "/images/j.jpg" },
  { title: "Char Dham Yatra", duration: "", price: "₹13,500", img: "/images/4_dham.jpg" },
];

export default function Packages() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-20">
      <SectionHeading eyebrow="Tour packages" title="Popular packages" text="Carefully planned tours across the Himalayan region. Contact us for a detailed itinerary and quote." />

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {data.map((item, i) => (
          <Reveal key={item.title} variant="pop" delay={i * 100} className="h-full">
            <article className="lift group bg-white border border-line rounded-lg overflow-hidden flex flex-col h-full">
              <div className="relative overflow-hidden">
                <img src={item.img} alt={item.title} loading="lazy" className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-110" />
                <span className="absolute left-3 top-3 rounded-full bg-saffron px-3 py-1 text-sm font-bold text-ink shadow">From {item.price}</span>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                {item.duration && <p className="text-sm text-ink/60 mt-0.5">{item.duration}</p>}
                <div className="mb-4" />
                <a
                  href={waLink(`Hello, I am interested in the ${item.title} package. Please share more details.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="tap mt-auto flex items-center justify-center gap-2 border border-pine text-pine font-semibold py-2 rounded-md hover:bg-pine hover:text-white"
                >
                  <FaWhatsapp size={18} /> Enquire on WhatsApp
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
