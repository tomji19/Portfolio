import classes from "./TourifyCaseStudy.module.css";
import tourify from "../../assets/images/websiteimages/tourifycasestudy.png";

export default function TourifyCaseStudy() {
  return (
    <section className={`${classes.section} pt-20 md:pt-40 lg:pt-44`}>
      <div className={classes.container}>
        <img
          className={classes.image}
          src={tourify}
          alt="Tourify Case Study Image"
        />
      </div>
    </section>
  );
}
