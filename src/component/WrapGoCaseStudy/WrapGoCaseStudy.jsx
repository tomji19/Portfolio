import classes from "./WrapGoCaseStudy.module.css";
import wrapandgo from "../../assets/images/websiteimages/wrapgocasestudy.png";

export default function WrapGoCaseStudy() {
  return (
    <section className={`${classes.section} pt-20 md:pt-40 lg:pt-44`}>
      <div className={classes.container}>
        <img
          src={wrapandgo}
          alt="Wrap and Go Case Study Image"
          className={classes.image}
        />
      </div>
    </section>
  );
}
