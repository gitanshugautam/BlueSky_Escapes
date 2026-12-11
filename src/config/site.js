// Naam badalna ho toh sirf yahin badlo. Poori site apne aap update ho jayegi.
export const SITE = {
  name: "Himalayan Tour & Travels",
  shortName: "Himalayan Travels",
  tagline: "Your Dream Destination, Our Responsibility",
  phone: "7018546930",
  whatsapp: "917018546930",
  email: "himalayantravel9@gmail.com",
  instagram: "https://www.instagram.com/himal_ayantourandtravel",
  whatsappMessage: "Hello, I would like to get more information about your tour packages.",
  instagramHandle: "@himal_ayantourandtravel",
};

// WhatsApp link jisme message pehle se likha aata hai. Alag message chahiye to waLink("...") mein likho.
export const waLink = (message = SITE.whatsappMessage) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
