import classes from "./HeroSection.module.css";
import video1 from "../../assets/videos/video1.mp4";
import Button from "../ui/Button";
import { scrollToSection } from "../../utils/scroll";

export default function HeroSection() {
  return (
    <section className={`${classes.homeSection} w-full overflow-x-hidden`}>
      <div className={classes.homeContainer}>
        <div className={classes.videoOverlay}></div>
        <video
          src={video1}
          autoPlay
          loop
          muted
          playsInline
          className={`${classes.backgroundVideo}`}
        />
        <div className={`${classes.textOverlay}`}>
          <h1 className="text-8xl sm:text-8xl md:text-8xl lg:text-9xl">FrontEnd Developer</h1>
          <p className="text-2xl sm:text-2xl md:text-4xl md:mb-5 lg:text-4xl mb-1 sm:-mb-[5rem] lg:mb-12">From a Designer to a Developer</p>
        </div>
        <div className={`${classes.buttons}`}>
          <Button
            as="a"
            href="#websites"
            size="lg"
            className="!text-[1.4365rem] touch-manipulation"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("websites");
            }}
          >
            Projects
          </Button>
        </div>
      </div>
    </section>
  );
}
