import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import useSectionNav from "../../utils/useSectionNav";
import logonobackgroundwhite from "../../assets/images/logonobackgroundwhite.png";
import classes from "./Navbar.module.css";
import Button from "../ui/Button";
import { scrollToTop } from "../../utils/scroll";

const NAV_ITEMS = [
  {
    id: "selected-work",
    label: "Projects",
  },
  {
    id: "about-section",
    label: "About",
  },
  {
    id: "contact-section",
    label: "Contact",
  },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showScrollButton, setShowScrollButton] = useState(false);
  const l = useSectionNav();
  useEffect(() => {
    let i = false;
    const o = () => {
      i ||
        ((i = true),
        requestAnimationFrame(() => {
          const a = window.scrollY > 100;
          setIsScrolled((s) => (s === a ? s : a));
          setShowScrollButton((s) => (s === a ? s : a));
          i = false;
        }));
    };
    window.addEventListener("scroll", o, {
      passive: true,
    });
    return () => window.removeEventListener("scroll", o);
  }, []);
  return (
    <>
      <div
        className={`md:hidden fixed inset-x-0 top-0 z-50 flex items-center px-4 py-3 transition-colors duration-500 ${isScrolled ? "bg-[rgba(0,0,0,0.9)] border-b border-[#2a2a2a]" : "bg-transparent"}`}
      >
        <Link to="/" className="rounded-md">
          <img
            src={logonobackgroundwhite}
            alt="Youssef Ashour — home"
            className="h-8 w-auto"
          />
        </Link>
      </div>
      <header
        className={`${classes.navbarSection} ${isScrolled ? "bg-[rgba(0,0,0,0.85)]" : "bg-transparent"} transition-colors duration-500 fixed w-full hidden md:flex justify-between items-center px-6 lg:px-10 py-4 lg:py-6 end-0 start-0 left-0 z-50`}
      >
        <div className={`${classes.container} flex items-center flex-shrink-0`}>
          <Link to="/" className="flex items-center rounded-md">
            <img
              src={logonobackgroundwhite}
              alt="Youssef Ashour — home"
              className={`${classes.logo} h-10 md:h-12 w-auto`}
            />
          </Link>
        </div>
        <nav aria-label="Main" className={classes.navbarLinks}>
          <ul className="flex items-center gap-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <Button
                  as="a"
                  href={`/#${item.id}`}
                  size="md"
                  className="!px-8 lg:!px-11 !py-[0.85rem] !text-[1.15rem] lg:!text-[1.27rem]"
                  onClick={l(item.id)}
                >
                  {item.label}
                </Button>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <nav
        aria-label="Main"
        className="md:hidden fixed bottom-0 left-0 right-0 bg-black border-t border-[#3a3434] z-[100] shadow-2xl pb-safe touch-manipulation"
      >
        <div className="grid grid-cols-3 h-16 min-h-[64px]">
          <a
            href="/#selected-work"
            onClick={l("selected-work")}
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
                d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
              />
            </svg>
            <span className="text-sm font-medium tracking-wide">Projects</span>
          </a>
          <a
            href="/#about-section"
            onClick={l("about-section")}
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
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
            <span className="text-sm font-medium tracking-wide">About</span>
          </a>
          <a
            href="/#contact-section"
            onClick={l("contact-section")}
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
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
            <span className="text-sm font-medium tracking-wide">Contact</span>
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
          className="fixed cursor-pointer bottom-24 md:bottom-10 right-4 md:right-10 z-50 text-lg touch-manipulation"
        >
          ↑
        </Button>
      )}
    </>
  );
}
