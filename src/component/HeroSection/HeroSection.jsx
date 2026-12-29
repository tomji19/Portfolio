import { Link } from "react-router-dom";
import { profile } from "../../data/profile";
import { scrollToSection } from "../../utils/scroll";
import HeroShowcase from "./HeroShowcase";
import HeroTitle from "./HeroTitle";
import classes from "./HeroSection.module.css";

export default function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className={classes.hero}>
      <Link to="/souqhaly" className={classes.current}>
        Currently designing and building the <strong>Souqhaly</strong> app
        <span aria-hidden="true"> →</span>
      </Link>
      <HeroTitle />
      <p className={classes.intro}>
        I design and build bilingual dashboards and web apps. I work from user
        flows and Figma prototypes through to production interfaces built with
        React, Next.js, and TypeScript.
      </p>
      <div className={classes.buttons}>
        <a
          href="#selected-work"
          className={`${classes.button} ${classes.main}`}
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("selected-work");
          }}
        >
          View Selected Work
        </a>
        <a href={profile.resumeUrl} download className={classes.button}>
          Download Résumé
        </a>
      </div>
      <HeroShowcase />
    </section>
  );
}
