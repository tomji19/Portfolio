import { Link } from "react-router-dom";
import classes from "./HeroSection.module.css";
import video1 from "../../assets/videos/video1.mp4";
import { profile } from "../../data/profile";
import Button from "../ui/Button";
import { scrollToSection } from "../../utils/scroll";

export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className={`${classes.homeSection} w-full overflow-x-hidden`}
    >
      <div className={classes.videoOverlay} aria-hidden="true" />
      <video
        src={video1}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        tabIndex={-1}
        className={classes.backgroundVideo}
      />
      <div className={classes.content}>
        <p className={classes.eyebrow}>{profile.name}</p>
        <h1 id="hero-title" className={classes.title}>
          <span className={classes.titleLine}>Product Designer (UI/UX)</span>{" "}
          <span className={classes.titleLine}>&amp; Frontend Developer</span>
        </h1>
        <p className={classes.intro}>
          I design and build bilingual dashboards and web apps. I work from user
          flows and Figma prototypes through to production interfaces built with
          React, Next.js, and TypeScript.
        </p>
        <Link to="/souqhaly" className={classes.current}>
          Currently designing and building the <strong>Souqhaly</strong> app
          <span aria-hidden="true"> →</span>
        </Link>
        <div className={classes.buttons}>
          <Button
            as="a"
            href="#selected-work"
            size="lg"
            className="!text-[1.3rem] sm:!text-[1.4365rem] !px-10 sm:!px-[3.5rem] touch-manipulation"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("selected-work");
            }}
          >
            View Selected Work
          </Button>
          <Button
            as="a"
            href={profile.resumeUrl}
            download
            variant="secondary"
            size="lg"
            className="!text-[1.3rem] sm:!text-[1.4365rem] !px-10 sm:!px-[3.5rem] touch-manipulation"
          >
            Download Résumé
          </Button>
        </div>
      </div>
    </section>
  );
}
