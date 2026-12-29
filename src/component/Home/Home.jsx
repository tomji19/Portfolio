import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { scrollToSection } from "../../utils/scroll";
import HeroSection from "../HeroSection/HeroSection";
import WebsiteSection from "../WebsiteSection/WebsiteSection";
import AboutSection from "../AboutSection/AboutSection";
import LanguageSection from "../LanguageSection/LanguageSection";
import ContactSection from "../ContactSection/ContactSection";

export default function Home() {
  const { pathname, hash, state } = useLocation();
  const navigate = useNavigate();

  // Scroll to the section asked for by a link from another page, once on load
  useEffect(() => {
    const target = state?.scrollTo || hash.slice(1);
    if (!target) return;

    const timer = setTimeout(() => scrollToSection(target), 60);
    if (state?.scrollTo) navigate(pathname, { replace: true, state: null });
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <HeroSection />
      <WebsiteSection />
      <AboutSection />
      <LanguageSection />
      <ContactSection />
    </>
  );
}
