import { useEffect } from "react";
import { SITE } from "../config/site";

// Har page ka apna browser-tab title aur Google description set karta hai.
export default function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE.name}` : `${SITE.name} | Tour Packages & Car Rental`;
    if (description) {
      const tag = document.querySelector('meta[name="description"]');
      if (tag) tag.setAttribute("content", description);
    }
  }, [title, description]);
}
