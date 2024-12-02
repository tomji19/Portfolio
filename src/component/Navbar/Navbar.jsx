import { useEffect, useState } from "react";
import classes from "./Navbar.module.css";
import logonobackgroundwhite from "../../assets/images/logonobackgroundwhite.png";

const scrollToSection = (id, duration, closeMenu = null) => {
  const target = document.getElementById(id);
  if (target) {
    let offset = 175;
    if (id === "contact-section") {
      offset = 110;
    }

    const targetPosition =
      target.getBoundingClientRect().top + window.pageYOffset - offset;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    let startTime = null;

    const animation = (currentTime) => {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const run = ease(timeElapsed, startPosition, distance, duration);
      window.scrollTo(0, run);
      if (timeElapsed < duration) requestAnimationFrame(animation);

      if (timeElapsed >= duration && closeMenu) {
        closeMenu(false);
      }
    };

    const ease = (t, b, c, d) => {
      t /= d / 2;
      if (t < 1) return (c / 2) * t * t + b;
      t--;
      return (-c / 2) * (t * (t - 2) - 1) + b;
    };

    requestAnimationFrame(animation);
  }
};

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showScrollButton, setShowScrollButton] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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
    const scrollStep = -window.scrollY / (500 / 15);
    const scrollInterval = setInterval(() => {
      if (window.scrollY !== 0) {
        window.scrollBy(0, scrollStep);
      } else {
        clearInterval(scrollInterval);
      }
    }, 15);
  };

  // const toggleMobileMenu = () => {
  //   setIsMobileMenuOpen(!isMobileMenuOpen);
  // };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <section
        className={`${classes.navbarSection} ${
          isScrolled ? "bg-[rgba(0,0,0,0.7)]" : "bg-transparent"
        } transition-colors duration-500 fixed flex justify-between px-10 py-7 end-0 start-0 left-0 z-10`}
      >
        <div className={`${classes.container} flex items-center`}>
          <img
            src={logonobackgroundwhite}
            alt="Logo image in the header 'Youssef Ashour'"
            className={`${classes.logo} sm:w-[100%]`}
          />
        </div>

        {/* Hamburger Menu Icon for Mobile */}
        {/* <div className="md:hidden">
            <button
              onClick={toggleMobileMenu}
              className="text-white text-3xl focus:outline-none"
            >
              {isMobileMenuOpen ? "✕" : (isMobileMenuOpen ? null : "☰")}
            </button>
          </div> */}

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
                scrollToSection("about-section", 1000);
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
              <span className="relative">About</span>
            </a>

            <a
              href="#contact-section"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("contact-section", 1000);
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
          <div className="md:hidden fixed inset-0 bg-black bg-opacity-80 z-40 flex flex-col justify-center items-start mt-[10.4rem]">
            <ul
              className={`${classes.linkContainer} ${
                isScrolled ? "bg-[rgba(0,0,0,0.9)]" : "bg-transparent"
              } transition-colors duration-500 space-y-6 w-[100rem] p-5 pl-10`}
            >
              <li>
                <a
                  href="#about-section"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("about-section", 1000, setIsMobileMenuOpen);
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
                      1000,
                      setIsMobileMenuOpen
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
          className="fixed bottom-10 right-10 w-12 h-12 flex items-center justify-center rounded-full bg-white text-black shadow-lg transition duration-300 hover:bg-[#d4a30f] z-50"
        >
          ↑
        </button>
      )}
    </>
  );
}
