import { useEffect, useState } from "react";
import classes from "./AboutSection.module.css";
import youssef from "../../assets/images/youssef.jpg";

export default function AboutSection() {
  return (
    <>
      <section id="about-section" className="px-16 mb-20">
        <div className="w-full max-w-full lg:">
          <div className="w-[100%] justify-start items-center gap-8 grid lg:grid-cols-2 grid-cols-1">
            <div className="w-full flex-col justify-start lg:items-start items-center gap-10 inline-flex">
              <div className="w-full flex-col justify-start lg:items-start items-center gap-4 flex">
                <p className="text-2xl sm:text-2xl font-[Raleway] lg:text-2xl text-[#A9A9A9]">
                  About me
                </p>
                <h2 className="text-5xl sm:text-5xl lg:text-7xl lg:text-start text-center">
                  Youssef Ashour
                </h2>
                <p className="text-[#A9A9A9] font-[Raleway] sm:text-[1.3rem] lg:text-2xl lg:text-start text-center text-2xl">
                <span className="text-3xl">M</span>otivated learner with a background in <span className="text-[#d4a30f]">web design</span>, now
                  becoming a frontend developer with a <span className="text-[#d4a30f]">UI/UX</span> focus. Passionate
                  about creating usercentered designs that enhance positive
                  experiences. Equipped with strong <span className="text-[#d4a30f]">problem solving skills</span> and
                  meticulous attention to detail. Eager to leverage my web
                  design knowledge as I enter the programming field and build a
                  rewarding career in <span className="text-[#d4a30f]">frontend developer</span>.
                </p>
              </div>
            </div>
            <img
              className="lg:mx-0 mx-auto h-full rounded-lg object-cover"
              src={youssef}
              alt="about Us image"
            />
          </div>
        </div>
      </section>
    </>
  );
}
