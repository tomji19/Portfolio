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
  if (id === "websites") {
    offset = 120;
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


  return (
    <>
      <section
        className={`${classes.navbarSection} ${
          isScrolled ? "bg-[rgba(0,0,0,0.7)]" : "bg-transparent"
        } transition-colors duration-500 fixed w-full hidden md:flex justify-between items-center px-4 sm:px-6 md:px-10 py-4 sm:py-5 md:py-7 end-0 start-0 left-0 z-50`}
      >
        <div className={`${classes.container} flex items-center flex-shrink-0`}>
          <a href="/" className="flex items-center">
            <img
              src={logonobackgroundwhite}
              alt="Logo image in the header 'Youssef Ashour'"
              className={`${classes.logo} h-8 sm:h-10 md:h-12 w-auto max-w-[200px] sm:max-w-none`}
            />
          </a>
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

      </section>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-black border-t border-[#3a3434] z-[100] shadow-2xl pb-safe">
        <div className="grid grid-cols-3 h-16 min-h-[64px]">
          {/* Projects */}
          <a
            href="#websites"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("websites", 800, null, scrollAnimationRef);
            }}
            className="flex flex-col items-center justify-center text-white hover:text-[#d4a30f] hover:bg-[#1a1a1a] transition-all duration-300 active:bg-[#2a2a2a]"
          >
            <svg
              className="w-6 h-6 mb-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
              />
            </svg>
            <span className="text-xs font-medium">Projects</span>
          </a>

          {/* About */}
          <a
            href="#about-section"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("about-section", 800, null, scrollAnimationRef);
            }}
            className="flex flex-col items-center justify-center text-white hover:text-[#d4a30f] hover:bg-[#1a1a1a] transition-all duration-300 active:bg-[#2a2a2a]"
          >
            <svg
              className="w-6 h-6 mb-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
            <span className="text-xs font-medium">About</span>
          </a>

          {/* Contact */}
          <a
            href="#contact-section"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("contact-section", 800, null, scrollAnimationRef);
            }}
            className="flex flex-col items-center justify-center text-white hover:text-[#d4a30f] hover:bg-[#1a1a1a] transition-all duration-300 active:bg-[#2a2a2a]"
          >
            <svg
              className="w-6 h-6 mb-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
            <span className="text-xs font-medium">Contact</span>
          </a>
        </div>
      </nav>

      {showScrollButton && (
        <button
          onClick={scrollToTop}
          className="fixed cursor-pointer bottom-24 md:bottom-10 right-10 w-12 h-12 flex items-center justify-center rounded-full bg-white text-black shadow-lg transition duration-300 hover:bg-[#d4a30f] z-50"
        >
          ↑
        </button>
      )}
    </>
  );
}