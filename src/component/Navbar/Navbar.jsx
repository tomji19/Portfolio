import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useSectionNav from "../../utils/useSectionNav";
import logo from "../../assets/images/logo.svg";
import classes from "./Navbar.module.css";
import Button from "../ui/Button";
import { scrollToTop } from "../../utils/scroll";

const NAV_ITEMS = [
  {
    id: "selected-work",
    label: "Projects",
    icon: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10",
  },
  {
    id: "about-section",
    label: "About",
    icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
  },
  {
    id: "contact-section",
    label: "Contact",
    icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
  },
];

const [PROJECTS, ABOUT, CONTACT] = NAV_ITEMS;

export default function Navbar() {
  const [showScrollButton, setShowScrollButton] = useState(false);
  const goToSection = useSectionNav();

  useEffect(() => {
    const handleScroll = () => setShowScrollButton(window.scrollY > 100);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className={classes.header}>
        <div className={classes.bar}>
          <nav aria-label="Main" className={classes.links}>
            {[PROJECTS, ABOUT].map(({ id, label }) => (
              <a
                key={id}
                href={`/#${id}`}
                onClick={goToSection(id)}
                className={classes.link}
              >
                {label}
              </a>
            ))}
          </nav>
          <Link to="/" className={classes.logoLink}>
            <img
              src={logo}
              alt="Youssef Ashour — home"
              className={classes.logo}
            />
          </Link>
          <a
            href={`/#${CONTACT.id}`}
            onClick={goToSection(CONTACT.id)}
            className={classes.contact}
          >
            {CONTACT.label}
          </a>
        </div>
      </header>

      <nav
        aria-label="Main"
        className="md:hidden fixed bottom-0 left-0 right-0 bg-black border-t border-[#3a3434] z-[100] shadow-2xl pb-safe touch-manipulation"
      >
        <div className="grid grid-cols-3 h-16 min-h-[64px]">
          {NAV_ITEMS.map(({ id, label, icon }) => (
            <a
              key={id}
              href={`/#${id}`}
              onClick={goToSection(id)}
              className="flex flex-col items-center justify-center text-white hover:text-[#d4a30f] hover:bg-[#1a1a1a] transition-colors duration-150 active:bg-[#2a2a2a] touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#d4a30f]"
            >
              <svg
                aria-hidden="true"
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
                  d={icon}
                />
              </svg>
              <span className="text-sm font-medium tracking-wide">{label}</span>
            </a>
          ))}
        </div>
      </nav>

      {showScrollButton && (
        <Button
          type="button"
          variant="icon"
          size="md"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="fixed cursor-pointer bottom-24 md:bottom-10 right-4 md:right-10 z-50 text-lg touch-manipulation"
        >
          ↑
        </Button>
      )}
    </>
  );
}
