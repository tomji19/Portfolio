import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { heroProjects } from "../../data/heroProjects";
import classes from "./HeroSection.module.css";

function ProjectLink({ project, className }) {
  return project.caseStudy ? (
    <Link
      to={project.caseStudy}
      className={className}
      aria-label={`Read case study: ${project.name}`}
    >
      Read case study →
    </Link>
  ) : (
    <a
      href={project.live}
      target="_blank"
      rel="noreferrer"
      className={className}
      aria-label={`View live site: ${project.name} (opens in a new tab)`}
    >
      View live site ↗
    </a>
  );
}

function Phone({ phone, side }) {
  return (
    <div className={`${classes.phone} ${side}`}>
      <img
        src={phone.src}
        alt={phone.alt}
        width="394"
        height="824"
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}

export default function HeroShowcase() {
  const [current, setCurrent] = useState(0);
  const [auto, setAuto] = useState(false);
  const [paused, setPaused] = useState(false);
  const [loadAll, setLoadAll] = useState(false);
  const stopped = useRef(false);
  const picksRef = useRef(null);
  const stageRef = useRef(null);

  // Swipe left or right on a phone to change project
  const touchStart = useRef(null);
  const onTouchStart = (e) => {
    const { clientX, clientY } = e.touches[0];
    touchStart.current = [clientX, clientY];
  };
  const onTouchEnd = (e) => {
    const { clientX, clientY } = e.changedTouches[0];
    const x = clientX - touchStart.current[0];
    const y = clientY - touchStart.current[1];
    if (Math.abs(x) < 45 || Math.abs(x) < Math.abs(y) * 1.5) return;
    const count = heroProjects.length;
    stop();
    setLoadAll(true);
    setCurrent((index) => (index + (x < 0 ? 1 : count - 1)) % count);
  };

  const stop = () => {
    stopped.current = true;
    setAuto(false);
  };

  // Load the other projects' images after the page itself, to open faster
  useEffect(() => {
    const timer = setTimeout(() => setLoadAll(true), 1800);
    return () => clearTimeout(timer);
  }, []);

  // Start switching projects once the title has finished typing
  useEffect(() => {
    const timer = setTimeout(() => setAuto(!stopped.current), 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!auto || paused) return;

    const timer = setInterval(() => {
      if (document.hidden || window.scrollY > window.innerHeight) return;
      setCurrent((index) => (index + 1) % heroProjects.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [auto, paused]);

  // On phones the names scroll sideways: keep the current one in view
  useEffect(() => {
    const row = picksRef.current;
    const button = row.children[current];
    row.scrollTo({
      left: button.offsetLeft - (row.clientWidth - button.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [current]);

  // The screen starts tilted back and straightens as the page scrolls
  useEffect(() => {
    const stage = stageRef.current;
    let frame = null;
    const update = () => {
      frame = null;
      const progress = Math.min(1, window.scrollY / 420);
      stage.style.setProperty("--progress", progress.toFixed(3));
    };
    const onScroll = () => {
      frame ??= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      className={classes.showcase}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={stop}
    >
      <div
        ref={picksRef}
        role="group"
        aria-label="Featured projects"
        className={classes.picks}
      >
        {heroProjects.map((project, i) => (
          <button
            key={project.name}
            type="button"
            aria-pressed={i === current}
            onClick={() => {
              stop();
              setLoadAll(true);
              setCurrent(i);
            }}
          >
            {project.name}
          </button>
        ))}
      </div>
      <div
        ref={stageRef}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className={classes.stage}
        style={{ "--glow": heroProjects[current].glow }}
      >
        <div className={classes.slides}>
          {heroProjects.map((project, i) => {
            const [first, second] = project.phones;
            return (
              <div
                key={project.name}
                hidden={i !== current && !loadAll}
                className={`${classes.slide} ${i === current ? classes.shown : ""} ${second ? "" : classes.solo}`}
              >
                <div className={classes.screen}>
                  <div>
                    <div className={classes.windowBar}>
                      <i />
                      <i />
                      <i />
                      <ProjectLink project={project} />
                    </div>
                    <img
                      src={project.screen}
                      alt={`${project.name} on a computer`}
                      width="1500"
                      height="900"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
                {second && <Phone phone={first} side={classes.left} />}
                <Phone phone={second || first} side={classes.right} />
                <ProjectLink project={project} className={classes.visit} />
              </div>
            );
          })}
        </div>
        <div className={classes.fade} />
      </div>
    </div>
  );
}
