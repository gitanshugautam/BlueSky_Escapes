// ⚠️ Ye sirf NAMOONE hain. Client ki asli gaadiyon ke hisaab se naam, seats aur photo badlo.
// img: "/images/fleet/innova.jpg" daalo to photo dikhegi, khali rahe to icon dikhega.
// icon: "sedan" | "suv" | "van"
export const FLEET = [
  { id: "sedan", name: "Sedan", model: "", seats: 4, icon: "sedan", img: "" },
  { id: "suv", name: "SUV / MUV", model: "", seats: 6, icon: "suv", img: "" },
  { id: "traveller", name: "Tempo Traveller", model: "", seats: 12, icon: "van", img: "" },
];

// Jo service client nahi deta use yahan se hata do.
// icon: "route" | "map" | "plane" | "mountain"
export const SERVICES = [
  { title: "Outstation trips", desc: "One-way and round trips in our own vehicles.", icon: "route" },
  { title: "Local sightseeing", desc: "Explore the sights around town at your own pace.", icon: "map" },
  { title: "Airport & station transfers", desc: "Comfortable pickup and drop for arrivals and departures.", icon: "plane" },
  { title: "Tour packages", desc: "Complete Himalayan packages with our own cars.", icon: "mountain" },
];
