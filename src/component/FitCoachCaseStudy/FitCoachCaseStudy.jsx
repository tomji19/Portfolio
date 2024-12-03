import { useEffect, useState } from "react";
import classes from "./FitCoachCaseStudy.module.css";
import fitcoach from "../../assets/images/websiteimages/fitcoachcasestudy.png";

export default function FitCoachCaseStudy() {
  return (
    <>
      <section>
        <div className="container mt-[4rem]">
          <img src={fitcoach} alt="Fit Coach Case Study Image" />
        </div>
      </section>
    </>
  );
}
