import { useEffect, useRef, useState } from "react";
import classes from "./HeroSection.module.css";

const ROLE = "& Frontend Developer";

// "& Frontend Developer" types itself once. A selection box and a cursor, like
// in a design tool, glide to whichever job title is hovered.
export default function HeroTitle() {
  const [typed, setTyped] = useState(0);
  const [caret, setCaret] = useState(false);
  const [picked, setPicked] = useState("design");
  const [box, setBox] = useState(null);
  const [glide, setGlide] = useState(false);
  const titleRef = useRef(null);
  const designRef = useRef(null);
  const codeRef = useRef(null);
  const hovered = useRef(false);

  useEffect(() => {
    const timers = [];
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));
    later(() => setCaret(true), 1150);
    for (let i = 1; i <= ROLE.length; i++)
      later(() => setTyped(i), 1500 + i * 55);
    const done = 1500 + ROLE.length * 55;
    later(() => !hovered.current && setPicked("code"), done + 700);
    later(() => setCaret(false), done + 1500);
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    const measure = () => {
      const el = (picked === "design" ? designRef : codeRef).current;
      const em = parseFloat(getComputedStyle(titleRef.current).fontSize);
      const side = em * (window.innerWidth < 768 ? 0.1 : 0.16);
      setBox({
        left: el.offsetLeft - side,
        top: el.offsetTop - em * 0.1,
        width: el.offsetWidth + side * 2,
        height: el.offsetHeight + em * 0.16,
      });
    };
    measure();
    // Also runs when the font loads or the screen size changes
    const observer = new ResizeObserver(measure);
    observer.observe(titleRef.current);
    return () => observer.disconnect();
  }, [picked]);

  const pick = (title) => () => {
    hovered.current = true;
    setGlide(true);
    setPicked(title);
  };

  // Glide only once the opening animation has placed the box
  useEffect(() => {
    const timer = setTimeout(() => setGlide(true), 1300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <h1
      id="hero-title"
      ref={titleRef}
      className={`${classes.title} ${glide ? classes.glide : ""}`}
    >
      <span
        ref={designRef}
        className={classes.design}
        onPointerEnter={pick("design")}
      >
        Product Designer (UI/UX)
      </span>{" "}
      <span
        ref={codeRef}
        className={classes.code}
        onPointerEnter={pick("code")}
      >
        {ROLE.slice(0, typed)}
        {caret && <i aria-hidden="true" className={classes.caret} />}
        <span className={classes.untyped}>{ROLE.slice(typed)}</span>
      </span>
      {box && (
        <>
          <span aria-hidden="true" className={classes.box} style={box}>
            <i />
            <i />
            <i />
            <i />
          </span>
          <span
            aria-hidden="true"
            className={classes.cursor}
            style={{
              left: box.left + box.width - 1,
              top: box.top + box.height - 1,
            }}
          >
            <svg viewBox="0 0 20 20">
              <path d="M2 2l6 16 2.6-6.4L17 9z" />
            </svg>
            <span>Youssef</span>
          </span>
        </>
      )}
    </h1>
  );
}
