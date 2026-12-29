import { useLocation, useNavigate } from "react-router-dom";
import { scrollToSection } from "./scroll";

export default function useSectionNav() {
  const e = useLocation();
  const t = useNavigate();
  return (n) => (r) => {
    r && r.preventDefault();
    e.pathname === "/"
      ? scrollToSection(n)
      : t("/", {
          state: {
            scrollTo: n,
          },
        });
  };
}
