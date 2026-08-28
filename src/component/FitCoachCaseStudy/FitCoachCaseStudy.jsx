import classes from "./FitCoachCaseStudy.module.css";
import fitcoach from "../../assets/images/websiteimages/fitcoachcasestudy.png";

export default function FitCoachCaseStudy() {
  return (
    <section className={`${classes.section} pt-20 md:pt-40 lg:pt-44`}>
      <div className={classes.container}>
        <img
          src={fitcoach}
          alt="Fit Coach Case Study Image"
          className={classes.image}
        />
      </div>
    </section>
  );
}
