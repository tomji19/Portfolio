import { useEffect, useState } from "react";
import classes from "./AboutSection.module.css";
import youssef from "../../assets/images/youssef.jpg";

export default function AboutSection() {
  return (
    <>
      <section id="about-section" className="px-4 sm:px-8 md:px-16 mb-20 w-full overflow-x-hidden">
        <div className="w-full max-w-full">
          <div className="w-full justify-center items-center gap-8 grid grid-cols-1">
            <div className="w-full flex-col justify-center items-center gap-10 inline-flex">
              <div className="w-full flex-col justify-center items-center gap-4 flex">
                <p className="text-2xl sm:text-2xl font-[Raleway] lg:text-2xl text-[#A9A9A9]">
                  About me
                </p>
                <h2 className="text-4xl sm:text-5xl lg:text-7xl text-center">
                  Youssef Ashour
                </h2>
                <p className="text-[#A9A9A9] font-[Raleway] w-[75%] md:w-[100%] text-lg sm:text-[1.3rem] lg:text-2xl text-center">
                <span className="text-2xl sm:text-3xl">M</span>otivated learner with a background in <span className="text-[#d4a30f]">web design</span>, now
                  becoming a frontend developer with a <span className="text-[#d4a30f]">UI/UX</span> focus. Passionate
                  about creating usercentered designs that enhance positive
                  experiences. Equipped with strong <span className="text-[#d4a30f]">problem solving skills</span> and
                  meticulous attention to detail. Eager to leverage my web
                  design knowledge as I enter the programming field and build a
                  rewarding career in <span className="text-[#d4a30f]">frontend developer</span>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}