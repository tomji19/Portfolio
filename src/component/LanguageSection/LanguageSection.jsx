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

export default function LanguageSection() {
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
                <div className="w-full flex mb-10 justify-center">
                  <div className="w-[50%] md:w-[50%] lg:w-[50%] bg-[#0a0a0a] border border-[#3a3434] rounded-lg shadow-md p-10 flex justify-center ml-0">
                    <img
                      className="w-[2.4rem] sm:w-[3.1rem] md:w-[4.1rem]"
                      src={bootstrap}
                      alt="Bootstrap"
                    />
                    <div className="flex items-center ml-2">
                      <h3 className="text-[1rem] sm:text-[1.9rem] md:text-4xl">Bootstrap</h3>
                    </div>
                  </div>

                  <div className="w-[50%] md:w-[50%] lg:w-[50%] bg-[#0a0a0a] border border-[#3a3434] rounded-lg shadow-md p-10 flex justify-center ml-5">
                    <img
                      className="w-[2.4rem] sm:w-[3.1rem] md:w-[4.1rem]"
                      src={tailwind}
                      alt="tailwindcss"
                    />
                    <div className="flex items-center ml-2">
                      <h3 className="text-[1rem] sm:text-[1.9rem] md:text-4xl">TailwindCSS</h3>
                    </div>
                  </div>
                </div>

                <div className="w-full flex mb-10">
                  <div className="w-[50%] md:w-[50%] lg:w-[50%] bg-[#0a0a0a] border border-[#3a3434] rounded-lg shadow-md p-10 flex justify-center ml-0">
                    <img
                      className="w-[2.4rem] sm:w-[3.1rem] md:w-[4.1rem]"
                      src={javascript}
                      alt="javascript"
                    />
                    <div className="flex items-center ml-2">
                      <h3 className="text-[1rem] sm:text-[1.9rem] md:text-4xl">Javascript</h3>
                    </div>
                  </div>

                  <div className="w-[50%] md:w-[50%] lg:w-[50%] bg-[#0a0a0a] border border-[#3a3434] rounded-lg shadow-md p-10 flex justify-center ml-5">
                    <img className="w-[2.4rem] sm:w-[3.1rem] md:w-[4.1rem]" src={react} alt="react" />
                    <div className="flex items-center ml-2">
                      <h3 className="text-[1rem] sm:text-[1.9rem] md:text-4xl">React</h3>
                    </div>
                  </div>
                </div>

                <div className="w-full flex mb-10">
                  <div className="w-[50%] md:w-[50%] lg:w-[50%] bg-[#0a0a0a] border border-[#3a3434] rounded-lg shadow-md p-10 flex justify-center ml-0">
                    <img
                      className="w-[2.4rem] sm:w-[3.1rem] md:w-[4.1rem]"
                      src={wordpress}
                      alt="WordPress"
                    />
                    <div className="flex items-center ml-2">
                      <h3 className="text-[1rem] sm:text-[1.9rem] md:text-4xl">WordPress</h3>
                    </div>
                  </div>

                  <div className="w-[50%] md:w-[50%] lg:w-[50%] bg-[#0a0a0a] border border-[#3a3434] rounded-lg shadow-md p-10 flex justify-center ml-5">
                    <img className="w-[2.4rem] sm:w-[3.1rem] md:w-[4.1rem]" src={figma} alt="Figma" />
                    <div className="flex items-center ml-2">
                      <h3 className="text-[1rem] sm:text-[1.9rem] md:text-4xl">Figma</h3>
                    </div>
                  </div>
                </div>

                <div className="w-full flex mb-10">
                  <div className="w-[50%] md:w-[50%] lg:w-[50%] bg-[#0a0a0a] border border-[#3a3434] rounded-lg shadow-md p-10 flex justify-center ml-0">
                    <img className="w-[2.4rem] sm:w-[3.1rem] md:w-[4.1rem]" src={firebase} alt="Firebase" />
                    <div className="flex items-center ml-2">
                      <h3 className="text-[1rem] sm:text-[1.9rem] md:text-4xl">Firebase</h3>
                    </div>
                  </div>

                  <div className="w-[50%] md:w-[50%] lg:w-[50%] bg-[#0a0a0a] border border-[#3a3434] rounded-lg shadow-md p-10 flex justify-center ml-5">
                    <img className="w-[2.4rem] sm:w-[3.1rem] md:w-[4.1rem]" src={netlify} alt="Netlify" />
                    <div className="flex items-center ml-2">
                      <h3 className="text-[1rem] sm:text-[1.9rem] md:text-4xl">Netlify</h3>
                    </div>
                  </div>
                </div>

                <div className="w-full flex mb-10">
                  <div className="w-[50%] md:w-[50%] lg:w-[50%] bg-[#0a0a0a] border border-[#3a3434] rounded-lg shadow-md p-10 flex justify-center ml-0">
                    <img
                      className="w-[2.4rem] sm:w-[3.1rem] md:w-[4.1rem]"
                      src={github}
                      alt="WordPress"
                    />
                    <div className="flex items-center ml-2">
                      <h3 className="text-[1rem] sm:text-[1.9rem] md:text-4xl">Github</h3>
                    </div>
                  </div>
                  <div className="w-[50%] md:w-[50%] lg:w-[50%] bg-[#0a0a0a] border border-[#3a3434] rounded-lg shadow-md p-10 flex justify-center ml-5">
                    <img
                      className="w-[2.4rem] sm:w-[3.1rem] md:w-[4.1rem]"
                      src={git}
                      alt="WordPress"
                    />
                    <div className="flex items-center ml-2">
                      <h3 className="text-[1.3rem] sm:text-[1.9rem] md:text-4xl">Git</h3>
                    </div>
                  </div>
                </div>

                <div className="w-full flex mb-10">
                  <div className="w-[50%] md:w-[50%] lg:w-[50%] bg-[#0a0a0a] border border-[#3a3434] rounded-lg shadow-md p-10 flex justify-center ml-0">
                    <img
                      className="w-[2.4rem] sm:w-[3.1rem] md:w-[3.3rem]"
                      src={vercel}
                      alt="Vercel"
                    />
                    <div className="flex items-center ml-2">
                      <h3 className="text-[1rem] sm:text-[1.9rem] md:text-4xl">Vercel</h3>
                    </div>
                  </div>
                  <div className="w-[50%] md:w-[50%] lg:w-[50%] bg-[#0a0a0a] border border-[#3a3434] rounded-lg shadow-md p-10 flex justify-center ml-5">
                    <img
                      className="w-[2.4rem] sm:w-[3.1rem] md:w-[3.3rem]"
                      src={supabase}
                      alt="Supabase"
                    />
                    <div className="flex items-center ml-2">
                      <h3 className="text-[1rem] sm:text-[1.9rem] md:text-4xl">Supabase</h3>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
