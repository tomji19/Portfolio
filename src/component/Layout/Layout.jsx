import { useEffect, useRef } from "react";
import { Outlet, ScrollRestoration, useLocation } from "react-router-dom";
import classes from "./Layout.module.css";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import usePageTitle from "../../utils/usePageTitle";

export default function Layout() {
  usePageTitle();
  const { pathname } = useLocation();
  const mainRef = useRef(null);
  const opened = useRef(pathname);

  // Pages slide in like app screens, except the first one
  useEffect(() => {
    if (opened.current === pathname) return;
    opened.current = pathname;
    mainRef.current.animate(
      [
        { opacity: 0, transform: "translateY(18px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 380, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" },
    );
  }, [pathname]);

  return (
    <div className={classes.layout}>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main
        ref={mainRef}
        id="main-content"
        tabIndex={-1}
        className={classes.content}
      >
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  );
}
