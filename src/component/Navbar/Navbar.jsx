import { useEffect, useState, useRef } from "react";
import classes from "./Navbar.module.css";
import logonobackgroundwhite from "../../assets/images/logonobackgroundwhite.png";

const scrollToSection = (id, duration, closeMenu = null, animationRef = null) => {
  const target = document.getElementById(id);
  if (!target) return;

  // Cancel any existing scroll animation
  if (animationRef?.current) {
    cancelAnimationFrame(animationRef.current);
  }

  let offset = 175;
  if (id === "contact-section") {
    offset = 110;
  }

  const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
  const startPosition = window.scrollY;
  const distance = targetPosition - startPosition;

  // Always use custom animation for smooth, controlled scrolling
  let startTime = null;

  const animation = (currentTime) => {
    if (startTime === null) startTime = currentTime;
    const timeElapsed = currentTime - startTime;
    const progress = Math.min(timeElapsed / duration, 1);
    
    // Ease in-out cubic function for smooth animation
    const ease = progress < 0.5
      ? 4 * progress * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 3) / 2;
    
    const run = startPosition + distance * ease;
    window.scrollTo({
      top: run,
      behavior: 'auto' // Use 'auto' to prevent conflicts with our custom animation
    });

    if (progress < 1) {
      if (animationRef) {
        animationRef.current = requestAnimationFrame(animation);
      } else {
        requestAnimationFrame(animation);
      }
    } else {
      // Ensure we end exactly at target position
      window.scrollTo({
        top: targetPosition,
        behavior: 'auto'
      });
      if (animationRef) {
        animationRef.current = null;
      }
      if (closeMenu) {
        closeMenu(false);
      }
    }
  };

  if (animationRef) {
    animationRef.current = requestAnimationFrame(animation);
  } else {
    requestAnimationFrame(animation);
  }
};

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showScrollButton, setShowScrollButton] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const scrollAnimationRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsScrolled(true);
        setShowScrollButton(true);
      } else {
        setIsScrolled(false);
        setShowScrollButton(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const scrollToTop = () => {
    // Cancel any existing scroll animation
    if (scrollAnimationRef.current) {
      cancelAnimationFrame(scrollAnimationRef.current);
    }

    // Always use custom animation for smooth, controlled scrolling
    const startPosition = window.scrollY;
    const distance = -startPosition;
    const duration = 600;
    let startTime = null;

    const animation = (currentTime) => {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const progress = Math.min(timeElapsed / duration, 1);
      
      // Ease out cubic function for smooth animation
      const ease = 1 - Math.pow(1 - progress, 3);
      const run = startPosition + distance * ease;
      
      window.scrollTo({
        top: run,
        behavior: 'auto' // Use 'auto' to prevent conflicts with our custom animation
      });
      
      if (progress < 1) {
        scrollAnimationRef.current = requestAnimationFrame(animation);
      } else {
        // Ensure we end exactly at top
        window.scrollTo({
          top: 0,
          behavior: 'auto'
        });
        scrollAnimationRef.current = null;
      }
    };

    scrollAnimationRef.current = requestAnimationFrame(animation);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <section
        className={`${classes.navbarSection} ${
          isScrolled ? "bg-[rgba(0,0,0,0.7)]" : "bg-transparent"
        } transition-colors duration-500 fixed w-full flex justify-between px-3 md:px-10 py-7 end-0 start-0 left-0 z-10`}
      >
        <div className={`${classes.container} flex items-center`}>
          <a href="/" >
            <img
              src={logonobackgroundwhite}
              alt="Logo image in the header 'Youssef Ashour'"
              className={`${classes.logo} w-[80%] sm:w-[100%]`}
            />
          </a>
        </div>

        <div className="md:hidden">
          <button
            onClick={toggleMobileMenu}
            className="text-white text-3xl focus:outline-none"
          >
            {isMobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Desktop Navigation Links */}
        <div className={`${classes.navbarLinks} hidden md:block`}>
          <ul className="flex items-center text-3xl gap-3">
            <a
              href="#about-section"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("about-section", 800, null, scrollAnimationRef);
              }}
              className="relative cursor inline-flex items-center px-12 py-3 overflow-hidden text-2xl text-whites rounded-lg hover:text-black group hover:bg-gray-50"
            >
              <span className="absolute left-0 block w-full h-0 transition-all bg-[#d4a30f] opacity-100 group-hover:h-full top-1/2 group-hover:top-0 duration-900 ease"></span>
              <span className="absolute right-0 flex items-center justify-start w-10 h-10 duration-300 transform translate-x-full group-hover:translate-x-0 ease">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  ></path>
                </svg>
              </span>
              <span className="relative">About</span>
            </a>

            <a
              href="#contact-section"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("contact-section", 800, null, scrollAnimationRef);
              }}
              className="relative inline-flex items-center px-12 py-3 overflow-hidden text-2xl text-whites rounded-lg hover:text-black group hover:bg-gray-50"
            >
              <span className="absolute left-0 block w-full h-0 transition-all bg-[#d4a30f] opacity-100 group-hover:h-full top-1/2 group-hover:top-0 duration-900 ease"></span>
              <span className="absolute right-0 flex items-center justify-start w-10 h-10 duration-300 transform translate-x-full group-hover:translate-x-0 ease">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  ></path>
                </svg>
              </span>
              <span className="relative">Contact</span>
            </a>
          </ul>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="md:hidden fixed inset-0 bg-black bg-opacity-80 z-40 flex flex-col justify-center items-start mt-[10.4rem] overflow-y-auto">
            <ul
              className={`${classes.linkContainer} ${
                isScrolled ? "bg-[rgba(0,0,0,0.9)]" : "bg-transparent"
              } transition-colors duration-500 space-y-6 w-full p-5 pl-10`}
            >
              <li>
                <a
                  href="#about-section"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("about-section", 800, setIsMobileMenuOpen, scrollAnimationRef);
                  }}
                  className="text-white text-3xl hover:text-[#d4a30f] transition"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#contact-section"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(
                      "contact-section",
                      800,
                      setIsMobileMenuOpen,
                      scrollAnimationRef
                    );
                  }}
                  className="text-white text-3xl hover:text-[#d4a30f] transition"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
        )}
      </section>

      {showScrollButton && (
        <button
          onClick={scrollToTop}
          className="fixed cursor-pointer bottom-10 right-10 w-12 h-12 flex items-center justify-center rounded-full bg-white text-black shadow-lg transition duration-300 hover:bg-[#d4a30f] z-50"
        >
          ↑
        </button>
      )}
    </>
  );
}