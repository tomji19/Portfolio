import { useEffect, useState } from "react";
import classes from "./ErrorPage.module.css";
import errorpage from "../../assets/images/websiteimages/errorpage.jpg";
import { Link } from "react-router-dom";

export default function ErrorPage() {
  return (
    <>
      <section className="h-screen homeContainer">
        <div className={classes.imageOverlay}>
          <img
            className="w-full h-full object-cover"
            src={errorpage}
            alt="Error page illustration"
          />
          <div className={classes.overlay}></div>
        </div>

        <div className={classes.content}>
          <h1 className="text-center text-7xl mb-5">
            Can't find the page you are looking for ?
          </h1>
          <div className="text-center">
            <Link to="/">
              <a
                href="#_"
                className="relative text-2xl inline-flex items-center px-12 py-3 overflow-hidden text-white bg-[#ffffff33] rounded-lg hover:text-black group hover:bg-gray-50"
              >
                <span className="absolute left-0 block w-full h-0 transition-all bg-[#d4a30f] opacity-100 group-hover:h-full top-1/2 group-hover:top-0 duration-900 ease"></span>
                <span className="absolute right-0 flex items-center justify-start w-10 h-10 duration-300 transform translate-x-full group-hover:translate-x-0 ease">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    ></path>
                  </svg>
                </span>
                <span className="relative">Go to homepage</span>
              </a>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
