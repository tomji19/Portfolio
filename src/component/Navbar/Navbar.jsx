import { useEffect, useState } from "react";
import classes from "./Navbar.module.css";
import logonobackgroundwhite from "../../assets/images/logonobackgroundwhite.png";
import Button from "../ui/Button";
import { scrollToSection, scrollToTop } from "../../utils/scroll";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showScrollButton, setShowScrollButton] = useState(false);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;

      requestAnimationFrame(() => {
        const scrolled = window.scrollY > 100;
        setIsScrolled((prev) => (prev === scrolled ? prev : scrolled));
        setShowScrollButton((prev) => (prev === scrolled ? prev : scrolled));
        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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

        <div className={`${classes.navbarLinks} hidden md:block`}>
          <ul className="flex items-center gap-2">
            <li>
              <Button
                as="a"
                href="#about-section"
                size="md"
                className="!px-[3.1875rem] !py-[0.85rem] !text-[1.1115rem] sm:!text-[1.27075rem]"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("about-section");
                }}
              >
                About
              </Button>
            </li>
            <li>
              <Button
                as="a"
                href="#contact-section"
                size="md"
                className="!px-[3.1875rem] !py-[0.85rem] !text-[1.1115rem] sm:!text-[1.27075rem]"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("contact-section");
                }}
              >
                Contact
              </Button>
            </li>
          </ul>
        </div>
      </section>

      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-black border-t border-[#3a3434] z-[100] shadow-2xl pb-safe touch-manipulation">
        <div className="grid grid-cols-3 h-16 min-h-[64px]">
          <a
            href="#websites"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("websites");
            }}
            className="flex flex-col items-center justify-center text-white hover:text-[#d4a30f] hover:bg-[#1a1a1a] transition-colors duration-150 active:bg-[#2a2a2a] touch-manipulation"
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

          <a
            href="#about-section"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("about-section");
            }}
            className="flex flex-col items-center justify-center text-white hover:text-[#d4a30f] hover:bg-[#1a1a1a] transition-colors duration-150 active:bg-[#2a2a2a] touch-manipulation"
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

          <a
            href="#contact-section"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("contact-section");
            }}
            className="flex flex-col items-center justify-center text-white hover:text-[#d4a30f] hover:bg-[#1a1a1a] transition-colors duration-150 active:bg-[#2a2a2a] touch-manipulation"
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
        <Button
          type="button"
          variant="icon"
          size="md"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="fixed cursor-pointer bottom-24 md:bottom-10 right-10 z-50 text-lg touch-manipulation"
        >
          ↑
        </Button>
      )}
    </>
  );
}
