import { useEffect, useState, useRef } from "react"; // Import useRef
import HeroSection from "../HeroSection/HeroSection";
import WebsiteSection from "../WebsiteSection/WebsiteSection";
import AboutSection from "../AboutSection/AboutSection";
import Loader from "../Loader/Loader"; // Import the Loader component
import Navbar from "../Navbar/Navbar"; // Import the Navbar component
import classes from './Home.module.css'; // Use CSS modules for styling
import LanguageSection from "../LanguageSection/LanguageSection";
import ContactSection from "../ContactSection/ContactSection";
import CertificationSection from "../CertificationSection/CertificationSection";

export default function Home() {
  const [loading, setLoading] = useState(true); // State for loading
  const [fadeIn, setFadeIn] = useState(false); // State for fade-in effect
  const fadeInRef = useRef(fadeIn); // Create a ref for fadeIn state

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false); // Stop loading
      setFadeIn(true); // Trigger fade-in effect
    }, 1000); // Duration of loading

    return () => clearTimeout(timer); // Cleanup timer
  }, []);

  useEffect(() => {
    if (!loading) {
      // Force reflow to ensure fade-in works
      setFadeIn(false); // Reset fadeIn to false
      setTimeout(() => {
        fadeInRef.current = true; // Update ref
        setFadeIn(true); // Set fadeIn to true after a short delay
      }, 50); // Increased delay to ensure transition
    }
  }, [loading]);

  return (
    <>
      {loading ? (
        <Loader /> // Show loader while loading
      ) : (
        <div className={`${classes.fadeIn} ${fadeIn ? classes.visible : classes.hidden}`}>
          <Navbar />
          <HeroSection />
          <AboutSection />
          <WebsiteSection />
          <LanguageSection />
          <ContactSection />
          <CertificationSection />
        </div>
      )}
    </>
  );
}