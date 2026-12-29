import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { scrollToSection } from "../../utils/scroll";
import HeroSection from "../HeroSection/HeroSection";
import WebsiteSection from "../WebsiteSection/WebsiteSection";
import AboutSection from "../AboutSection/AboutSection";
import LanguageSection from "../LanguageSection/LanguageSection";
import ContactSection from "../ContactSection/ContactSection";

export default function Home() {
  const e = useLocation();
  const t = useNavigate();
  useEffect(() => {
    var l;
    var i;
    const n =
      ((l = e.state) == null ? undefined : l.scrollTo) ||
      (e.hash ? e.hash.slice(1) : null);
    if (!n) return;
    const r = setTimeout(() => scrollToSection(n), 60);
    (i = e.state) != null &&
      i.scrollTo &&
      t(e.pathname, {
        replace: true,
        state: null,
      });
    return () => clearTimeout(r);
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
