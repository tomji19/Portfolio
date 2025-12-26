import { useRef } from "react";
import classes from "./HeroSection.module.css";
import video1 from "../../assets/videos/video1.mp4";

export default function HeroSection() {
  const scrollAnimationRef = useRef(null);

  const scrollToSection = (sectionId, duration) => {
    const section = document.getElementById(sectionId);
    if (!section) return;

    // Cancel any existing scroll animation
    if (scrollAnimationRef.current) {
      cancelAnimationFrame(scrollAnimationRef.current);
    }

    const targetPosition = section.getBoundingClientRect().top + window.scrollY - 120;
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
        scrollAnimationRef.current = requestAnimationFrame(animation);
      } else {
        // Ensure we end exactly at target position
        window.scrollTo({
          top: targetPosition,
          behavior: 'auto'
        });
        scrollAnimationRef.current = null;
      }
    };

    scrollAnimationRef.current = requestAnimationFrame(animation);
  };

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
          <a
            href="#websites"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('websites', 800);
            }}
            className="relative text-2xl inline-flex items-center px-12 py-3 overflow-hidden text-white bg-[#ffffff33] rounded-lg hover:text-black group hover:bg-gray-50"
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
            <span className="relative">projects</span>
          </a>
        </div>
      </div>
    </section>
  );
}