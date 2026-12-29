import { useLocation, useNavigate } from "react-router-dom";
import { scrollToSection } from "./scroll";

// Scrolls to a home page section, going back to the home page first if needed
export default function useSectionNav() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (id) => (event) => {
    event?.preventDefault();
    if (pathname === "/") scrollToSection(id);
    else navigate("/", { state: { scrollTo: id } });
  };
}
