import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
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

const HOME_ICON = "M3 12l9-9 9 9M5 10v10a1 1 0 001 1h3v-6h6v6h3a1 1 0 001-1V10";

function TabIcon({ d }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d={d} />
    </svg>
  );
}

export default function Navbar() {
  const [showScrollButton, setShowScrollButton] = useState(false);
  const [compact, setCompact] = useState(false);
  const [active, setActive] = useState(null);
  const { pathname } = useLocation();
  const goToSection = useSectionNav();

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollButton(window.scrollY > 100);
      setCompact(window.scrollY > 60);
      // The last section whose top has passed the middle of the screen
      const reached = NAV_ITEMS.filter(({ id }) => {
        const section = document.getElementById(id);
        return (
          section &&
          section.getBoundingClientRect().top < window.innerHeight * 0.45
        );
      });
      // Case studies belong to Projects
      setActive(pathname === "/" ? (reached.at(-1)?.id ?? null) : PROJECTS.id);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const current = (id) => (id === active ? "location" : undefined);

  return (
    <>
      <header className={`${classes.header} ${compact ? classes.compact : ""}`}>
        <div className={classes.bar}>
          <nav aria-label="Main" className={classes.links}>
            {[PROJECTS, ABOUT].map(({ id, label }) => (
              <a
                key={id}
                href={`/#${id}`}
                onClick={goToSection(id)}
                aria-current={current(id)}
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
            aria-current={current(CONTACT.id)}
            className={classes.contact}
          >
            {CONTACT.label}
          </a>
        </div>
      </header>

      <nav aria-label="Tabs" className={classes.tabs}>
        <Link
          to="/"
          onClick={(e) => {
            if (pathname !== "/") return;
            e.preventDefault();
            scrollToTop();
          }}
          aria-current={active ? undefined : "location"}
          className={classes.tab}
        >
          <TabIcon d={HOME_ICON} />
          Home
        </Link>
        {NAV_ITEMS.map(({ id, label, icon }) => (
          <a
            key={id}
            href={`/#${id}`}
            onClick={goToSection(id)}
            aria-current={current(id)}
            className={classes.tab}
          >
            <TabIcon d={icon} />
            {label}
          </a>
        ))}
      </nav>

      {showScrollButton && (
        <Button
          type="button"
          variant="icon"
          size="md"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className={`${classes.toTop} text-lg`}
        >
          ↑
        </Button>
      )}
    </>
  );
}
