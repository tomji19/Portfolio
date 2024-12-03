import { useEffect, useState } from "react";
import classes from "./WrapGoCaseStudy.module.css";
import wrapandgo from "../../assets/images/websiteimages/wrapgocasestudy.png";


export default function WrapGoCaseStudy() {
  return (
    <>
      <section>
      <div className="absolute top-0 left-0 right-0 bottom-0 h-[7rem] bg-black"></div>
        <div className="container">
          <img src={wrapandgo} alt="Wrap and Go Case Study Image" />
        </div>
      </section>
    </>
  );
}
