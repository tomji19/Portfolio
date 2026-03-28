import { useEffect, useState } from "react";
import classes from "./LanguageSection.module.css";
import html from "../../assets/images/html.svg";
import css from "../../assets/images/css.png";
import bootstrap from "../../assets/images/bootstrap.svg";
import tailwind from "../../assets/images/tailwindcss.svg";
import javascript from "../../assets/images/javascript.svg";
import react from "../../assets/images/react.svg";
import wordpress from "../../assets/images/wordpress.svg";
import figma from "../../assets/images/figma.svg";
import firebase from "../../assets/images/firebase.svg";
import netlify from "../../assets/images/netlify.svg";
import github from "../../assets/images/github.svg";
import git from "../../assets/images/git.svg";
import vercel from "../../assets/images/vercel.svg";
import supabase from "../../assets/images/supabase.png";
import nextjs from "../../assets/images/nextjs.png";
import cursor from "../../assets/images/cursor.png";
import claude from "../../assets/images/claude.svg";


export default function LanguageSection() {
  const cardClass =
    "w-[50%] md:w-[50%] lg:w-[50%] bg-[#0a0a0a] border border-[#3a3434] rounded-lg shadow-md p-10 flex justify-center";
  const labelClass = "text-[1rem] sm:text-[1.9rem] md:text-4xl";

  return (
    <>
      <section className="px-16 py-7 max-w-[100%] -ml-4">
        <div>
          <div className="flex items-center">
            <div className="hidden sm:hidden md:block md:w-[70%] md:-4 md:text-start">
              <h1 className="text-8xl">Skills</h1>
            </div>
            <div className="md:w-[60%] md:p-4">
              <div className="flex flex-wrap w-full justify-center">
                <div className="w-full flex mb-10">
                  <div className={`${cardClass} ml-0`}>
                    <img className="w-[2.4rem] sm:w-[3.1rem] md:w-[4.1rem]" src={bootstrap} alt="Bootstrap" />
                    <div className="flex items-center ml-2">
                      <h3 className={labelClass}>Bootstrap</h3>
                    </div>
                  </div>
                  <div className={`${cardClass} ml-5`}>
                    <img className="w-[2.4rem] sm:w-[3.1rem] md:w-[4.1rem]" src={tailwind} alt="TailwindCSS" />
                    <div className="flex items-center ml-2">
                      <h3 className={labelClass}>TailwindCSS</h3>
                    </div>
                  </div>
                </div>

                <div className="w-full flex mb-10">
                  <div className={`${cardClass} ml-0`}>
                    <img className="w-[2.4rem] sm:w-[3.1rem] md:w-[4.1rem]" src={javascript} alt="Javascript" />
                    <div className="flex items-center ml-2">
                      <h3 className={labelClass}>Javascript</h3>
                    </div>
                  </div>
                  <div className={`${cardClass} ml-5`}>
                    <img className="w-[2.4rem] sm:w-[3.1rem] md:w-[4.1rem]" src={react} alt="React" />
                    <div className="flex items-center ml-2">
                      <h3 className={labelClass}>React</h3>
                    </div>
                  </div>
                </div>

                <div className="w-full flex mb-10">
                  <div className={`${cardClass} ml-0`}>
                    <img className="w-[2.9rem] sm:w-[3.6rem] md:w-[4rem] invert" src={nextjs} alt="Next.js" />
                    <div className="flex items-center ml-2">
                      <h3 className={labelClass}>Next.js</h3>
                    </div>
                  </div>
                  <div className={`${cardClass} ml-5`}>
                    <img className="w-[2.4rem] sm:w-[3.1rem] md:w-[4.1rem]" src={wordpress} alt="WordPress" />
                    <div className="flex items-center ml-2">
                      <h3 className={labelClass}>WordPress</h3>
                    </div>
                  </div>
                </div>

                <div className="w-full flex mb-10">
                  <div className={`${cardClass} ml-0`}>
                    <img className="w-[2.4rem] sm:w-[3.1rem] md:w-[4.1rem]" src={figma} alt="Figma" />
                    <div className="flex items-center ml-2">
                      <h3 className={labelClass}>Figma</h3>
                    </div>
                  </div>
                  <div className={`${cardClass} ml-5`}>
                    <img className="w-[2.4rem] sm:w-[3.1rem] md:w-[4.1rem]" src={firebase} alt="Firebase" />
                    <div className="flex items-center ml-2">
                      <h3 className={labelClass}>Firebase</h3>
                    </div>
                  </div>
                </div>

                <div className="w-full flex mb-10">
                  <div className={`${cardClass} ml-0`}>
                    <img className="w-[2.4rem] sm:w-[3.1rem] md:w-[4.1rem]" src={netlify} alt="Netlify" />
                    <div className="flex items-center ml-2">
                      <h3 className={labelClass}>Netlify</h3>
                    </div>
                  </div>
                  <div className={`${cardClass} ml-5`}>
                    <img className="w-[2.4rem] sm:w-[3.1rem] md:w-[4.1rem]" src={github} alt="Github" />
                    <div className="flex items-center ml-2">
                      <h3 className={labelClass}>Github</h3>
                    </div>
                  </div>
                </div>

                <div className="w-full flex mb-10">
                  <div className={`${cardClass} ml-0`}>
                    <img className="w-[2.4rem] sm:w-[3.1rem] md:w-[4.1rem]" src={git} alt="Git" />
                    <div className="flex items-center ml-2">
                      <h3 className="text-[1.3rem] sm:text-[1.9rem] md:text-4xl">Git</h3>
                    </div>
                  </div>
                  <div className={`${cardClass} ml-5`}>
                    <img className="w-[2.4rem] sm:w-[3.1rem] md:w-[3.3rem]" src={vercel} alt="Vercel" />
                    <div className="flex items-center ml-2">
                      <h3 className={labelClass}>Vercel</h3>
                    </div>
                  </div>
                </div>

                <div className="w-full flex mb-10">
                  <div className={`${cardClass} ml-0`}>
                    <img className="w-[2.4rem] sm:w-[3.1rem] md:w-[3.3rem]" src={supabase} alt="Supabase" />
                    <div className="flex items-center ml-2">
                      <h3 className={labelClass}>Supabase</h3>
                    </div>
                  </div>
                  <div className={`${cardClass} ml-5`}>
                    <img className="w-[2.4rem] sm:w-[3.1rem] md:w-[3.9rem]" src={cursor} alt="Cursor" />
                    <div className="flex items-center ml-2">
                      <h3 className={labelClass}>Cursor</h3>
                    </div>
                  </div>
                </div>

                <div className="w-full flex mb-10">
                  <div className={`${cardClass} ml-0`}>
                    <img className="w-[2.4rem] sm:w-[3.1rem] md:w-[3.3rem]" src={claude} alt="Claude" />
                    <div className="flex items-center ml-2">
                      <h3 className={labelClass}>Claude</h3>
                    </div>
                  </div>
                  <div className="w-[50%] md:w-[50%] lg:w-[50%] opacity-0 pointer-events-none" aria-hidden="true" />
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
