import { useEffect, useState } from "react";
import classes from "./WebsiteSection.module.css";
import atomclothing from "../../assets/images/websiteimages/atomclothing.png";
import cozyinside from "../../assets/images/websiteimages/cozyinside.png";
import eacsl from "../../assets/images/websiteimages/eacsl.png";
import nabategypt from "../../assets/images/websiteimages/nabategypt.png";
import livinglightly from "../../assets/images/websiteimages/livinglightly.png";
import fablousmeno from "../../assets/images/websiteimages/fablousmeno.png";
import quantstrats from "../../assets/images/websiteimages/quantstrats.png";
import mechanichub from "../../assets/images/websiteimages/mechanichub.png";
import hotelbookers from "../../assets/images/websiteimages/hotelbookers.png";
import freshcart from "../../assets/images/websiteimages/freshcart.png";
import fitcoach from "../../assets/images/websiteimages/fitcoach.png";
import tourify from "../../assets/images/websiteimages/tourify.png";
import wrapgo from "../../assets/images/websiteimages/wrapgo.png";
import techzone from "../../assets/images/websiteimages/techzone.png";

export default function WebsiteSection() {
  const [activeCategory, setActiveCategory] = useState("websites");
  const websites = [
    {
      id: 1,
      name: "EACSL",
      src: eacsl,
      url: "https://splendid-pixie-7510ac.netlify.app",
      description:
        "Tailwind CSS, React.js, Javascript(ES6+), Netlify, Supabase, Hostinger",
    },
    {
      id: 2,
      name: "Nabat Egypt",
      src: nabategypt,
      url: "https://nabategypt.vercel.app/",
      description:
        "Tailwind CSS, React.js, Javascript(ES6+), Vercel, Supabase",
    },
    {
      id: 3,
      name: "Tech Zone",
      src: techzone,
      url: "https://teechzone.dreamhosters.com",
      description: "Tailwind CSS, React.js, Javascript(ES6+), Python, Flask, SQL, Dreamhost",
    },
    {
      id: 4,
      name: "Atom Clothing Ecommerce Website",
      src: atomclothing,
      url: "https://atomclothing.dreamhosters.com",
      description: "Wordpress",
    },
    {
      id: 5,
      name: "Fresh Cart",
      src: freshcart,
      url: "https://freshcart1-flax.vercel.app/",
      description: "Tailwind CSS, React.js, Javascript(ES6+)",
    },
    {
      id: 6,
      name: "Mechanic Hub",
      src: mechanichub,
      description: "Wordpress",
      url: "https://mechanichub.dreamhosters.com",
    },
    {
      id: 7,
      name: "Hotel Bookers",
      src: hotelbookers,
      description: "Wordpress",
      url: "https://hotelbookers.dreamhosters.com",
    },
    {
      id: 8,
      name: "Living Lightly Ecommerce Website",
      src: livinglightly,
      url: "https://livinglight.dreamhosters.com",
      description: "Wordpress",
    },
    {
      id: 9,
      name: "Fablousmeno",
      src: fablousmeno,
      description: "Wordpress",
      url: "https://fabulousmenopause.com/",
    },
    {
      id: 10,
      name: "Quant Strats",
      src: quantstrats,
      description: "Wordpress",
      url: "https://quantstrats.tech/",
    },
  ];
  const uiux = [
    {
      id: 1,
      name: "Fit Coach",
      description: "Figma",
      src: fitcoach,
      url: "/fitcoach",
    },
    {
      id: 2,
      name: "Tourify",
      description: "Figma",
      src: tourify,
      url: "/tourify",
    },
    {
      id: 3,
      name: "Wrap & Go",
      description: "Figma",
      src: wrapgo,
      url: "/wrapandgo",
    },
  ];

  const displayedItems = activeCategory === "websites" ? websites : uiux;

  return (
    <>
      <section className="px-4 sm:px-8 lg:px-16 relative max-w-full">
        <ul className="flex flex-wrap justify-center text-xl sm:text-2xl lg:text-4xl font-medium text-center border-b border-[#3a3434] mb-5">
          <li className="me-2">
            <a
              id="websites"
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveCategory("websites");
              }}
              className={`inline-block p-4 rounded-t-lg ${
                activeCategory === "websites"
                  ? "bg-[#d4a30f] text-black"
                  : "text-white"
              }`}
            >
              Websites
            </a>
          </li>
          <li className="me-2">
            <a
              id="#"
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveCategory("uiux");
              }}
              className={`inline-block p-4 rounded-t-lg ${
                activeCategory === "uiux"
                  ? "bg-[#d4a30f] text-black"
                  : "text-white"
              }`}
            >
              UI/UX
            </a>
          </li>
        </ul>

        <div
          className={`${classes.container} grid grid-cols-1 sm:grid-cols-2 ${
            activeCategory === "websites" ? "lg:grid-cols-2" : "lg:grid-cols-3"
          } gap-6 sm:gap-8 max-w-full`}
        >
          {displayedItems.map((item) => {
            const isUnderMaintenance = item.id === 8 || item.id === 9 || item.id === 10;
            
            return (
              <div
                key={item.id}
                className={`${classes.card} ${
                  activeCategory === "uiux" ? "" : "border border-[#3a3434]"
                } rounded-lg relative mt-5`}
              >
                <div className="relative w-full">
                  <img
                    className="rounded-t-lg w-full h-[28rem] sm:h-[30rem] lg:h-[35rem] object-contain bg-[#0a0a0a]"
                    src={item.src}
                    alt={`${item.name} website image`}
                  />
                  {isUnderMaintenance && (
                    <div className="absolute inset-0 bg-black bg-opacity-75 flex items-center justify-center rounded-t-lg">
                      <div className="text-white text-center">
                        <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-2">
                          Under Maintenance
                        </h3>
                        <p className="text-sm sm:text-base lg:text-lg opacity-80">
                          Coming Soon
                        </p>
                      </div>
                    </div>
                  )}
                </div>
                <div className="p-7 sm:p-7 lg:p-5 flex flex-col justify-between text-center sm:text-left">
                  <div className="flex flex-col">
                    <h5
                      className={`${
                        activeCategory === "uiux" ? "text-center" : "text-left"
                      } text-xl sm:text-xl lg:text-4xl`}
                    >
                      {item.name}
                    </h5>

                    <p
                      className={`${
                        activeCategory === "uiux" ? "text-center" : "text-left"
                      } text-sm sm:text-lg lg:text-xl text-gray-400 font-[raleway] sm:max-w-[55ch] lg:mb-5`}
                    >
                      {item.description}
                    </p>
                  </div>
                  <div
                    className={`mt-4 sm:mt-2 lg:mt-0 flex ${
                      activeCategory === "uiux"
                        ? "justify-center"
                        : "justify-start"
                    }`}
                  >
                    {isUnderMaintenance ? (
                      <div className="relative inline-flex items-center px-8 py-2 sm:px-10 sm:py-3 lg:px-12 lg:py-3 text-lg sm:text-xl text-gray-500 bg-[#ffffff20] rounded-lg cursor-not-allowed">
                        <span className="relative">
                          Under Maintenance
                        </span>
                      </div>
                    ) : (
                      <a
                        target="_blank"
                        href={item.url}
                        className="relative inline-flex items-center px-8 py-2 sm:px-10 sm:py-3 lg:px-12 lg:py-3 overflow-hidden text-lg sm:text-xl text-white bg-[#ffffff33] rounded-lg hover:text-black group hover:bg-gray-50"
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
                        <span className="relative">
                          View&nbsp;
                          {activeCategory === "websites" ? "Website" : "Mockup"}
                        </span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
